'use client';

import { ArrowLeft, Search } from 'lucide-react';
import { Dropdown } from '@/components/ui';
import { CATEGORIES } from '@/constants';
import { CategoryName } from '@/types';

interface SearchHeaderProps {
  category: CategoryName;
  searchQuery: string;
  region: string;
  onBack: () => void;
  onCategoryChange: (category: CategoryName) => void;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
}

export function SearchHeader({
  category,
  searchQuery,
  region,
  onBack,
  onCategoryChange,
  onSearchChange,
  onSearch,
}: SearchHeaderProps) {
  const categoryNames = CATEGORIES.map((c) => c.name);

  return (
    <header className="sticky top-0 bg-white border-b z-10">
      <div className="flex items-center gap-2 px-3 py-2">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center flex-1 border rounded-full px-3 py-2 bg-gray-50">
          <div className="relative pr-3 border-r">
            <Dropdown
              value={category}
              options={categoryNames}
              onChange={onCategoryChange}
              buttonClassName="text-xs"
            />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            placeholder="검색어 입력"
            className="flex-1 px-2 text-xs outline-none bg-transparent"
          />
          <button
            onClick={onSearch}
            className="bg-gray-800 text-white p-1 rounded-full hover:bg-gray-700 transition-colors"
          >
            <Search size={12} />
          </button>
        </div>
      </div>
      <p className="px-4 py-2 text-xs text-gray-500 border-t">
        {region} {category}
      </p>
    </header>
  );
}
