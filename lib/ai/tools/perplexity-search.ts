import { tool } from 'ai';
import { z } from 'zod';

// Perplexity API types
interface PerplexityMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface PerplexityRequest {
  model: string;
  messages: PerplexityMessage[];
  stream?: boolean;
  search_mode?: 'web' | 'academic' | 'sec';
  search_domain_filter?: string[];
  search_after_date_filter?: string;
  search_before_date_filter?: string;
  last_updated_after_filter?: string;
  last_updated_before_filter?: string;
  search_recency_filter?: 'day' | 'week' | 'month' | 'year';
  web_search_options?: {
    search_context_size?: 'low' | 'medium' | 'high';
  };
  enable_search_classifier?: boolean;
  disable_search?: boolean;
}

interface PerplexityResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    finish_reason: string;
    message: {
      role: string;
      content: string;
    };
    delta?: {
      role?: string;
      content?: string;
    };
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  search_results?: Array<{
    title: string;
    url: string;
    snippet?: string;
    date?: string;
  }>;
}

// Validation function for date format (MM/DD/YYYY)
const validateDateFormat = (date: string): boolean => {
  const dateRegex = /^(0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])\/\d{4}$/;
  return dateRegex.test(date);
};

// Format date to MM/DD/YYYY if needed
const formatDate = (date: string): string => {
  if (validateDateFormat(date)) {
    return date;
  }
  
  // Try to parse and reformat common date formats
  const parsedDate = new Date(date);
  if (!Number.isNaN(parsedDate.getTime())) {
    const month = parsedDate.getMonth() + 1;
    const day = parsedDate.getDate();
    const year = parsedDate.getFullYear();
    return `${month}/${day}/${year}`;
  }
  
  throw new Error(`Invalid date format: ${date}. Please use MM/DD/YYYY format.`);
};

// Extract references from Perplexity API search_results
const extractReferences = (
  searchResults?: Array<{title: string, url: string, snippet?: string, date?: string}>,
  fallbackContent?: string
): Array<{id: string, title: string, url: string, snippet?: string, domain?: string, date?: string}> => {
  const references: Array<{id: string, title: string, url: string, snippet?: string, domain?: string, date?: string}> = [];
  
  // First, try to use the search_results from the API response
  if (searchResults && searchResults.length > 0) {
    searchResults.forEach((result, index) => {
      try {
        const urlObj = new URL(result.url);
        const domain = urlObj.hostname.replace('www.', '');
        
        references.push({
          id: `ref-${index + 1}`,
          title: result.title,
          url: result.url,
          domain: domain,
          snippet: result.snippet,
          date: result.date
        });
      } catch (error) {
        // Skip invalid URLs
        console.warn(`Skipping invalid URL in search results: ${result.url}`);
      }
    });
  }
  
  // Fallback to extracting URLs from content if no search results
  if (references.length === 0 && fallbackContent) {
    const urlRegex = /(https?:\/\/[^\s)]+)/g;
    const urls = fallbackContent.match(urlRegex) || [];
    
    urls.forEach((url, index) => {
      try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.replace('www.', '');
        
        references.push({
          id: `ref-${index + 1}`,
          title: `Reference ${index + 1}`,
          url: url,
          domain: domain,
          snippet: `Source from ${domain}`
        });
      } catch (error) {
        // Skip invalid URLs
        console.warn(`Skipping invalid URL in content: ${url}`);
      }
    });
  }
  
  return references.slice(0, 10); // Limit to 10 references
};

// Helper function to delay execution
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const perplexitySearch = tool({
  description: `Perform comprehensive web searches using Perplexity AI. This tool can:
  - Conduct general web searches for current information
  - Perform academic searches focusing on scholarly sources and research papers
  - Filter results by specific domains or exclude unwanted domains
  - Apply date filters for publication dates or last updated dates
  - Control search context size for cost optimization
  - Provide citations and references for all results
  
  The tool automatically determines the best search approach based on your query, but you can specify preferences for academic vs general search, domain filtering, date ranges, and more.`,
  
  inputSchema: z.object({
    query: z.string().describe('The search query or question to research'),
    
    searchType: z.enum(['web', 'academic', 'sec', 'auto']).optional().default('auto')
      .describe('Type of search: "web" for general web search, "academic" for scholarly sources, "sec" for SEC filings, "auto" to let AI decide'),
    
    domains: z.array(z.string()).optional()
      .describe('Specific domains to include (allowlist) or exclude (prefix with "-" for denylist). Max 20 domains. Examples: ["wikipedia.org", "github.com"] or ["-reddit.com", "-pinterest.com"]'),
    
    publishedAfter: z.string().optional()
      .describe('Only include content published after this date (MM/DD/YYYY format, e.g., "3/1/2025")'),
    
    publishedBefore: z.string().optional()
      .describe('Only include content published before this date (MM/DD/YYYY format, e.g., "3/5/2025")'),
    
    updatedAfter: z.string().optional()
      .describe('Only include content last updated after this date (MM/DD/YYYY format)'),
    
    updatedBefore: z.string().optional()
      .describe('Only include content last updated before this date (MM/DD/YYYY format)'),
    
    recency: z.enum(['day', 'week', 'month', 'year']).optional()
      .describe('Filter by recency relative to current date. Cannot be combined with other date filters.'),
    
    contextSize: z.enum(['low', 'medium', 'high']).optional().default('medium')
      .describe('Search context size: "low" for cost efficiency, "medium" for balanced results, "high" for comprehensive research'),
    
    disableSearch: z.boolean().optional().default(false)
      .describe('Disable web search entirely and use only training data (useful for creative tasks or offline-like responses)'),
    
    maxRetries: z.number().int().min(0).max(5).optional().default(3)
      .describe('Maximum number of retry attempts for failed requests'),
    
    retryDelay: z.number().int().min(100).max(10000).optional().default(1000)
      .describe('Delay between retry attempts in milliseconds (min 100ms, max 10000ms)'),
  }),

  execute: async ({
    query,
    searchType = 'auto',
    domains,
    publishedAfter,
    publishedBefore,
    updatedAfter,
    updatedBefore,
    recency,
    contextSize = 'medium',
    disableSearch = false,
    maxRetries = 3,
    retryDelay = 1000
  }) => {
    const executeWithRetry = async (attempt = 0): Promise<any> => {
      try {
        const apiKey = process.env.PERPLEXITY_API_KEY;
        if (!apiKey) {
          throw new Error('PERPLEXITY_API_KEY environment variable is not set');
        }

        // Validate date formats if provided
        const dateFilters: any = {};
        if (publishedAfter) {
          dateFilters.search_after_date_filter = formatDate(publishedAfter);
        }
        if (publishedBefore) {
          dateFilters.search_before_date_filter = formatDate(publishedBefore);
        }
        if (updatedAfter) {
          dateFilters.last_updated_after_filter = formatDate(updatedAfter);
        }
        if (updatedBefore) {
          dateFilters.last_updated_before_filter = formatDate(updatedBefore);
        }
        if (recency) {
          // Recency filter cannot be combined with other date filters
          if (publishedAfter || publishedBefore || updatedAfter || updatedBefore) {
            throw new Error('Recency filter cannot be combined with other date filters');
          }
          dateFilters.search_recency_filter = recency;
        }

        // Validate domain filter
        if (domains && domains.length > 20) {
          throw new Error('Maximum 20 domains allowed in domain filter');
        }

        // Determine search mode - map to valid Perplexity search modes
        let searchMode: 'web' | 'academic' | 'sec' | undefined;
        let enableSearchClassifier = false;
        
        if (searchType === 'academic') {
          searchMode = 'academic';
        } else if (searchType === 'web') {
          searchMode = 'web';
        } else if (searchType === 'sec') {
          searchMode = 'sec';
        } else if (searchType === 'auto') {
          // Let the AI classifier decide
          enableSearchClassifier = true;
        }

        // Build the request payload
        const requestPayload: PerplexityRequest = {
          model: 'sonar-pro',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful research assistant. Provide comprehensive, accurate information with proper citations and references. When presenting information, include the sources and make it clear where each piece of information comes from.'
            },
            {
              role: 'user',
              content: query
            }
          ],
          stream: false,
          web_search_options: {
            search_context_size: contextSize
          },
          ...dateFilters
        };

        // Add search mode if specified
        if (searchMode) {
          requestPayload.search_mode = searchMode;
        }

        // Add search classifier if auto mode
        if (enableSearchClassifier) {
          requestPayload.enable_search_classifier = true;
        }

        // Add domain filter if provided
        if (domains && domains.length > 0) {
          requestPayload.search_domain_filter = domains;
        }

        // Add disable search flag
        if (disableSearch) {
          requestPayload.disable_search = true;
        }

        console.log('Sending request to Perplexity API:', {
          model: requestPayload.model,
          search_mode: requestPayload.search_mode,
          enable_search_classifier: requestPayload.enable_search_classifier,
          has_domain_filter: (domains ?? []).length > 0,
          has_date_filters: Object.keys(dateFilters).length > 0,
          disable_search: disableSearch
        });

        // Make the API request
        const response = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(requestPayload)
        });

        if (!response.ok) {
          const errorText = await response.text();
          const error = new Error(`Perplexity API error (${response.status}): ${errorText}`) as any;
          error.status = response.status;
          error.responseText = errorText;
          
          // If it's a 400 error about search_mode, try with default mode
          if (response.status === 400 && errorText.includes('search_mode')) {
            console.warn('Invalid search_mode, retrying with default settings');
            // Clear the search mode and let the API decide
            delete requestPayload.search_mode;
            requestPayload.enable_search_classifier = true;
            return executeWithRetry(attempt + 1);
          }
          
          throw error;
        }

        const data: PerplexityResponse = await response.json();
        
        if (!data.choices || data.choices.length === 0) {
          throw new Error('No response received from Perplexity API');
        }

        const result = data.choices[0].message.content;
        
        // Extract references from the response
        const references = extractReferences(data.search_results, result);
        
        return {
          success: true,
          query,
          searchType: searchMode || 'auto-classified',
          result,
          references,
          metadata: {
            model: data.model,
            tokensUsed: data.usage?.total_tokens || 0,
            contextSize,
            filtersApplied: {
              domains: domains?.length || 0,
              dateFilters: Object.keys(dateFilters).length,
              searchDisabled: disableSearch
            }
          },
          timestamp: new Date().toISOString()
        };
      } catch (error: any) {
        console.error(`Perplexity search attempt ${attempt + 1} failed:`, error);
        
        // Check if we should retry
        const isRetryable = 
          attempt < maxRetries && (
            // Network errors
            error.name === 'TypeError' || 
            // Rate limiting (429) or server errors (5xx)
            error.status === 429 || 
            (error.status >= 500 && error.status < 600) ||
            // Specific transient errors
            (error.message && (
              error.message.includes('ETIMEDOUT') ||
              error.message.includes('ECONNRESET') ||
              error.message.includes('ENOTFOUND') ||
              error.message.includes('ECONNREFUSED')
            ))
          );
        
        if (isRetryable) {
          const delayMs = retryDelay * Math.pow(2, attempt); // Exponential backoff
          console.log(`Retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})...`);
          await delay(delayMs);
          return executeWithRetry(attempt + 1);
        }
        
        // If we've exhausted retries or it's a non-retryable error, throw
        throw new Error(`Failed after ${attempt + 1} attempts: ${error.message || 'Unknown error'}`);
      }
    };

    return executeWithRetry();
  },
});

// Add TypeScript module augmentation to ensure the tool is properly typed
declare module 'ai' {
  interface ToolMap {
    perplexitySearch: typeof perplexitySearch;
  }
}
