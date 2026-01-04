'use client';

import { CarItem } from '@/types';
import { CardImage } from '@/components/ui';

interface CarCardProps {
  item: CarItem;
  onClick: (item: CarItem) => void;
}

export function CarCard({ item, onClick }: CarCardProps) {
  return (
    <button onClick={() => onClick(item)} className="text-left w-full">
      <CardImage emoji={item.img} aspectRatio="video" />
      <p className="font-medium text-sm mt-2">{item.title}</p>
      <p className="font-bold text-orange-500">{item.price}</p>
      <p className="text-xs text-gray-500">
        {item.year} · {item.km}
      </p>
      <p className="text-xs text-gray-400">{item.location}</p>
    </button>
  );
}
