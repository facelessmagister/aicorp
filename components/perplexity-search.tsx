'use client';
import { useState } from 'react';
import { ExternalLink, Search, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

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
}

interface PerplexityReferencesProps {
  references: PerplexityReferenceProps[];
}

export function PerplexityStatus({ query, status, searchType, message }: PerplexityStatusProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'searching':
        return <Loader2 className="animate-spin h-4 text-blue-500 w-4" />;
      case 'processing':
        return <Loader2 className="animate-spin h-4 text-yellow-500 w-4" />;
      case 'complete':
        return <CheckCircle className="h-4 text-green-500 w-4" />;
      case 'error':
        return <AlertCircle className="h-4 text-red-500 w-4" />;
      default:
        return <Search className="h-4 text-gray-500 w-4" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'searching':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'processing':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'complete':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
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
    <div 
      className={`border flex gap-2 items-center p-3 rounded-lg ${getStatusColor()}`}
      role="status"
      aria-live="polite"
    >
      {getStatusIcon()}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium">{getStatusText()}</span>
          {searchType && (
            <Badge variant="secondary" className="text-xs">
              {searchType === 'auto-classified' ? 'Auto' : searchType}
            </Badge>
          )}
        </div>
        <div className="mt-1 text-xs text-gray-600 truncate">
          Query: "{query}"
        </div>
        {message && (
          <div className="mt-1 text-xs text-gray-500">{message}</div>
        )}
      </div>
    </div>
  );
}

export function PerplexityReferences({ references }: PerplexityReferencesProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!references || references.length === 0) {
    return null;
  }

  const handleReferenceClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="mt-4">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardTitle className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                References ({references.length})
              </div>
              <Button variant="ghost" size="sm" className="h-auto p-0">
                {isOpen ? 'Hide' : 'Show'}
              </Button>
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {references.map((reference) => (
                <div
                  key={reference.id}
                  className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg transition-colors hover:border-gray-300 hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleReferenceClick(reference.url)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleReferenceClick(reference.url);
                    }
                  }}
                >
                  <ExternalLink 
                    className="flex-shrink-0 h-4 mt-0.5 text-gray-400 w-4" 
                    aria-hidden="true" 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="font-medium hover:text-blue-800 text-blue-600 text-sm">
                        {reference.title}
                      </span>
                      {reference.domain && (
                        <Badge variant="outline" className="text-xs">
                          {reference.domain}
                        </Badge>
                      )}
                    </div>
                    {reference.snippet && (
                      <p className="break-words line-clamp-2 text-gray-600 text-xs">
                        {reference.snippet}
                      </p>
                    )}
                    <p className="mt-1 text-gray-400 text-xs truncate">
                      {reference.url}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-gray-200 border-t mt-3 pt-3">
              <p className="text-center text-gray-500 text-xs">
                Click on any reference to open it in a new tab
              </p>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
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
    <div className="space-y-3">
      {status && <PerplexityStatus {...status} />}
      {references && references.length > 0 && (
        <PerplexityReferences references={references} />
      )}
    </div>
  );
}
