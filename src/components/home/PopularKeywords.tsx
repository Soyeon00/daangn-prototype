'use client';

import { POPULAR_KEYWORDS } from '@/constants';

interface PopularKeywordsProps {
  onKeywordClick: (keyword: string) => void;
}

export function PopularKeywords({ onKeywordClick }: PopularKeywordsProps) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-500 mb-8">
      <span className="text-gray-400">인기 검색어</span>
      {POPULAR_KEYWORDS.map((keyword) => (
        <button
          key={keyword}
          onClick={() => onKeywordClick(keyword)}
          className="hover:text-orange-500 transition-colors"
        >
          {keyword}
        </button>
      ))}
    </div>
  );
}
