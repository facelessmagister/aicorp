'use client';

import { Search, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CitationCards } from '@/components/citation-cards';

interface PerplexityStatusProps {
  query: string;
  status: 'searching' | 'processing' | 'complete' | 'error';
  searchType?: 'general' | 'academic' | 'auto-classified';
  message?: string;
}

interface PerplexityReferenceProps {
  id: string;
  title: string;
  url: string;
  snippet?: string;
  domain?: string;
  date?: string;
}

interface PerplexityReferencesProps {
  references: PerplexityReferenceProps[];
}

export function PerplexityStatus({ query, status, searchType, message }: PerplexityStatusProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'searching':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case 'processing':
        return <Loader2 className="h-4 w-4 animate-spin text-yellow-500" />;
      case 'complete':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Search className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'searching':
        return 'border-blue-200 bg-blue-50 text-blue-800';
      case 'processing':
        return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      case 'complete':
        return 'border-green-200 bg-green-50 text-green-800';
      case 'error':
        return 'border-red-200 bg-red-50 text-red-800';
      default:
        return 'border-gray-200 bg-gray-50 text-gray-800';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'searching':
        return 'Searching the web...';
      case 'processing':
        return 'Processing results...';
      case 'complete':
        return 'Search complete';
      case 'error':
        return 'Error occurred';
      default:
        return 'Ready';
    }
  };

  return (
    <Card className={`border ${getStatusColor()}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          {getStatusIcon()}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-sm">{getStatusText()}</span>
              {searchType && (
                <Badge variant="secondary" className="text-xs">
                  {searchType === 'auto-classified' ? 'Auto' : searchType}
                </Badge>
              )}
            </div>
            <div className="mt-1 truncate text-gray-600 text-xs">
              Query: "{query}"
            </div>
            {message && (
              <div className="mt-1 text-gray-500 text-xs">{message}</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function PerplexityReferences({ references }: PerplexityReferencesProps) {
  if (!references || references.length === 0) {
    return null;
  }

  // Convert references to citation format
  const citations = references.map(ref => ({
    id: ref.id,
    title: ref.title,
    url: ref.url,
    snippet: ref.snippet,
    domain: ref.domain,
    date: ref.date
  }));

  return (
    <CitationCards 
      citations={citations} 
      title="Search Results & Citations"
      className="mt-4"
    />
  );
}

// Combined component for easier use
export function PerplexitySearchResult({ 
  status, 
  references 
}: { 
  status?: PerplexityStatusProps;
  references?: PerplexityReferenceProps[];
}) {
  return (
    <div className="space-y-4">
      {status && <PerplexityStatus {...status} />}
      {references && references.length > 0 && (
        <PerplexityReferences references={references} />
      )}
    </div>
  );
}
