'use client';

import { RealEstateItem } from '@/types';
import { RealEstateCard } from './RealEstateCard';
import { Sidebar, SidebarSection, SidebarItem } from '@/components/ui';
import { transactionTypes, roomTypes } from '@/data';

interface RealEstateListProps {
  items: RealEstateItem[];
  onItemClick: (item: RealEstateItem) => void;
  selectedTransactionType?: string;
  selectedRoomType?: string;
  onTransactionTypeChange?: (type: string) => void;
  onRoomTypeChange?: (type: string) => void;
}

export function RealEstateList({
  items,
  onItemClick,
  selectedTransactionType = '전체',
  selectedRoomType = '전체',
  onTransactionTypeChange,
  onRoomTypeChange,
}: RealEstateListProps) {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarSection title="거래유형">
          {transactionTypes.map((type) => (
            <SidebarItem
              key={type}
              label={type}
              isActive={selectedTransactionType === type}
              onClick={() => onTransactionTypeChange?.(type)}
            />
          ))}
        </SidebarSection>
        <SidebarSection title="방종류" className="mt-4">
          {roomTypes.map((type) => (
            <SidebarItem
              key={type}
              label={type}
              isActive={selectedRoomType === type}
              onClick={() => onRoomTypeChange?.(type)}
            />
          ))}
        </SidebarSection>
      </Sidebar>

      <div className="flex-1 p-3">
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <RealEstateCard key={item.id} item={item} onClick={onItemClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
