'use client';

import { LocalBizItem } from '@/types';
import { LocalBizCard } from './LocalBizCard';
import { Sidebar, SidebarSection, SidebarItem } from '@/components/ui';
import { bizCategories } from '@/data';

interface LocalBizListProps {
  items: LocalBizItem[];
  onItemClick: (item: LocalBizItem) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export function LocalBizList({
  items,
  onItemClick,
  selectedCategory = '전체',
  onCategoryChange,
}: LocalBizListProps) {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarSection title="업종">
          {bizCategories.map((category) => (
            <SidebarItem
              key={category}
              label={category}
              isActive={selectedCategory === category}
              onClick={() => onCategoryChange?.(category)}
            />
          ))}
        </SidebarSection>
      </Sidebar>

      <div className="flex-1 p-3 space-y-3">
        {items.map((item) => (
          <LocalBizCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </div>
  );
}
