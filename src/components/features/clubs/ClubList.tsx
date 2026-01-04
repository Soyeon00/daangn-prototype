'use client';

import { ClubItem } from '@/types';
import { ClubCard } from './ClubCard';
import { TabList } from '@/components/ui';
import { clubCategories } from '@/data';

interface ClubListProps {
  items: ClubItem[];
  onItemClick: (item: ClubItem) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export function ClubList({
  items,
  onItemClick,
  selectedCategory = '전체',
  onCategoryChange,
}: ClubListProps) {
  return (
    <div>
      <div className="px-3 py-2 border-b">
        <TabList
          tabs={clubCategories}
          activeTab={selectedCategory}
          onChange={(tab) => onCategoryChange?.(tab)}
        />
      </div>
      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <ClubCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </div>
  );
}
