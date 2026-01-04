'use client';

import { CommunityItem } from '@/types';
import { CommunityCard } from './CommunityCard';
import { TabList } from '@/components/ui';
import { communityCategories } from '@/data';

interface CommunityListProps {
  items: CommunityItem[];
  onItemClick: (item: CommunityItem) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export function CommunityList({
  items,
  onItemClick,
  selectedCategory = '전체',
  onCategoryChange,
}: CommunityListProps) {
  return (
    <div>
      <div className="px-3 py-2 border-b">
        <TabList
          tabs={communityCategories}
          activeTab={selectedCategory}
          onChange={(tab) => onCategoryChange?.(tab)}
        />
      </div>
      <div className="p-3 space-y-3">
        {items.map((item) => (
          <CommunityCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </div>
  );
}
