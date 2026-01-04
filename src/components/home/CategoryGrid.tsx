'use client';

import { CATEGORIES } from '@/constants';
import { CategoryName } from '@/types';

interface CategoryGridProps {
  onCategoryClick: (category: CategoryName) => void;
}

export function CategoryGrid({ onCategoryClick }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-8">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.name}
          onClick={() => onCategoryClick(cat.name)}
          className="flex flex-col items-start p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
        >
          <span className="text-xl mb-1">{cat.icon}</span>
          <span className="text-xs font-medium text-gray-700">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
