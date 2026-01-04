'use client';

import { UsedItem } from '@/types';
import { UsedItemCard } from './UsedItemCard';
import { Sidebar, SidebarSection, SidebarItem } from '@/components/ui';
import { usedItemSubcategories, usedItemSortOptions } from '@/data';

interface UsedItemListProps {
  items: UsedItem[];
  onItemClick: (item: UsedItem) => void;
  selectedSubcategory?: string;
  onSubcategoryChange?: (subcategory: string) => void;
}

export function UsedItemList({
  items,
  onItemClick,
  selectedSubcategory = '전체',
  onSubcategoryChange,
}: UsedItemListProps) {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarSection title="카테고리">
          {usedItemSubcategories.map((cat) => (
            <SidebarItem
              key={cat}
              label={cat}
              isActive={selectedSubcategory === cat}
              onClick={() => onSubcategoryChange?.(cat)}
            />
          ))}
        </SidebarSection>
        <SidebarSection title="가격" className="mt-4">
          <div className="flex gap-1">
            <input
              placeholder="최소"
              className="w-full border rounded px-1 py-1 text-xs"
            />
            <input
              placeholder="최대"
              className="w-full border rounded px-1 py-1 text-xs"
            />
          </div>
        </SidebarSection>
      </Sidebar>

      <div className="flex-1 p-3">
        <div className="flex gap-2 mb-3">
          {usedItemSortOptions.map((option) => (
            <button
              key={option.value}
              className="px-2 py-1 border rounded-full text-xs hover:bg-gray-50"
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <UsedItemCard key={item.id} item={item} onClick={onItemClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
