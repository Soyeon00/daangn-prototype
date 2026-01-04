'use client';

import { Search, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '@/constants';
import { CategoryName } from '@/types';

interface SearchBarProps {
  category: CategoryName;
  searchQuery: string;
  onCategoryChange: (category: CategoryName) => void;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
}

export function SearchBar({
  category,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSearch,
}: SearchBarProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="flex items-center border rounded-full px-4 py-3 shadow-sm mb-3">
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-1 pr-4 border-r text-sm font-medium"
        >
          {category} <ChevronDown size={14} />
        </button>
        {showDropdown && (
          <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg py-1 z-10 w-28">
            {CATEGORIES.map((c) => (
              <button
                key={c.name}
                onClick={() => {
                  onCategoryChange(c.name);
                  setShowDropdown(false);
                }}
                className="w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50"
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        placeholder="검색어를 입력해주세요"
        className="flex-1 px-4 outline-none text-sm"
      />
      <button
        onClick={onSearch}
        className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
      >
        <Search size={16} />
      </button>
    </div>
  );
}
