'use client';

import { RealEstateItem } from '@/types';
import { CardImage } from '@/components/ui';

interface RealEstateCardProps {
  item: RealEstateItem;
  onClick: (item: RealEstateItem) => void;
}

export function RealEstateCard({ item, onClick }: RealEstateCardProps) {
  return (
    <button onClick={() => onClick(item)} className="text-left w-full">
      <CardImage emoji={item.img} aspectRatio="video" badge={item.tag} />
      <p className="text-xs text-gray-500 mt-2">{item.type}</p>
      <p className="font-bold text-sm">{item.price}</p>
      <p className="text-xs text-gray-500">
        {item.size} · {item.floor}
      </p>
      <p className="text-xs text-gray-400">{item.location}</p>
    </button>
  );
}
