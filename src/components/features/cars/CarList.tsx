'use client';

import { CarItem } from '@/types';
import { CarCard } from './CarCard';
import { Sidebar, SidebarSection, SidebarItem, SidebarCheckbox } from '@/components/ui';
import { carBrands, fuelTypes } from '@/data';

interface CarListProps {
  items: CarItem[];
  onItemClick: (item: CarItem) => void;
  selectedBrand?: string;
  onBrandChange?: (brand: string) => void;
}

export function CarList({
  items,
  onItemClick,
  selectedBrand = '전체',
  onBrandChange,
}: CarListProps) {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarSection title="브랜드">
          {carBrands.map((brand) => (
            <SidebarItem
              key={brand}
              label={brand}
              isActive={selectedBrand === brand}
              onClick={() => onBrandChange?.(brand)}
            />
          ))}
        </SidebarSection>
        <SidebarSection title="연료" className="mt-4">
          {fuelTypes.map((fuel) => (
            <SidebarCheckbox key={fuel} label={fuel} />
          ))}
        </SidebarSection>
        <SidebarSection title="가격" className="mt-4">
          <input type="range" className="w-full" />
        </SidebarSection>
      </Sidebar>

      <div className="flex-1 p-3">
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <CarCard key={item.id} item={item} onClick={onItemClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
