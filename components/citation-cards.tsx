'use client';

import { useState } from 'react';
import { ExternalLink, Calendar, Globe, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Citation {
  id: string;
  title: string;
  url: string;
  snippet?: string;
  domain?: string;
  date?: string;
}

interface CitationCardsProps {
  citations: Citation[];
  title?: string;
  className?: string;
}

export function CitationCards({ citations, title = "Sources & Citations", className }: CitationCardsProps) {
  const [selectedCitation, setSelectedCitation] = useState<string | null>(null);

  if (!citations || citations.length === 0) {
    return null;
  }

  const handleCitationClick = (url: string, citationId: string) => {
    setSelectedCitation(citationId);
    window.open(url, '_blank', 'noopener,noreferrer');
    // Reset selection after a brief moment
    setTimeout(() => setSelectedCitation(null), 200);
  };

  return (
    <div className={`space-y-4 ${className || ''}`}>
      <div className="flex items-center gap-2">
        <Globe className="h-5 w-5 text-blue-600" />
        <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
        <Badge variant="secondary" className="text-xs">
          {citations.length}
        </Badge>
      </div>
      
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {citations.map((citation) => (
          <Card
            key={citation.id}
            className={`group cursor-pointer border transition-all duration-200 hover:border-blue-300 hover:shadow-md ${
              selectedCitation === citation.id 
                ? 'border-blue-500 bg-blue-50 shadow-md' 
                : 'border-gray-200 bg-white hover:bg-gray-50'
            }`}
            onClick={() => handleCitationClick(citation.url, citation.id)}
          >
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Header with domain and external link icon */}
                <div className="flex items-start justify-between gap-2">
                  {citation.domain && (
                    <Badge 
                      variant="outline" 
                      className="flex items-center gap-1 text-xs"
                    >
                      <Globe className="h-3 w-3" />
                      {citation.domain}
                    </Badge>
                  )}
                  <div className="flex items-center gap-1">
                    <ExternalLink className="h-4 w-4 text-gray-400 transition-colors group-hover:text-blue-600" />
                    <ChevronRight className="h-4 w-4 text-gray-400 transition-all group-hover:translate-x-0.5 group-hover:text-blue-600" />
                  </div>
                </div>

                {/* Title */}
                <h4 className="line-clamp-2 font-medium text-gray-900 text-sm leading-tight group-hover:text-blue-900">
                  {citation.title}
                </h4>

                {/* Snippet */}
                {citation.snippet && (
                  <p className="line-clamp-3 text-gray-600 text-xs leading-relaxed">
                    {citation.snippet}
                  </p>
                )}

                {/* Footer with date and URL */}
                <div className="space-y-2">
                  {citation.date && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      <span className="text-gray-500 text-xs">{citation.date}</span>
                    </div>
                  )}
                  <div className="truncate text-gray-400 text-xs">
                    {citation.url}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer message */}
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
        <p className="text-center text-gray-600 text-sm">
          💡 Click any citation card to open the source webpage in a new tab
        </p>
      </div>
    </div>
  );
}

// Individual citation card component for more granular control
export function CitationCard({ citation, isSelected, onClick }: {
  citation: Citation;
  isSelected?: boolean;
  onClick?: () => void;
}) {
  return (
    <Card
      className={`group cursor-pointer border transition-all duration-200 hover:border-blue-300 hover:shadow-md ${
        isSelected 
          ? 'border-blue-500 bg-blue-50 shadow-md' 
          : 'border-gray-200 bg-white hover:bg-gray-50'
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            {citation.domain && (
              <Badge variant="outline" className="flex items-center gap-1 text-xs">
                <Globe className="h-3 w-3" />
                {citation.domain}
              </Badge>
            )}
            <ExternalLink className="h-4 w-4 text-gray-400 transition-colors group-hover:text-blue-600" />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h4 className="line-clamp-2 font-medium text-gray-900 text-sm group-hover:text-blue-900">
              {citation.title}
            </h4>
            {citation.snippet && (
              <p className="line-clamp-2 text-gray-600 text-xs">
                {citation.snippet}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="space-y-1">
            {citation.date && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-gray-400" />
                <span className="text-gray-500 text-xs">{citation.date}</span>
              </div>
            )}
            <div className="truncate text-gray-400 text-xs">
              {citation.url}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
