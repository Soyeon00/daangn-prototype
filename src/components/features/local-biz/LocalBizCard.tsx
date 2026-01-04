'use client';

import { LocalBizItem } from '@/types';

interface LocalBizCardProps {
  item: LocalBizItem;
  onClick: (item: LocalBizItem) => void;
}

export function LocalBizCard({ item, onClick }: LocalBizCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="flex gap-3 w-full text-left p-3 border rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
        {item.img}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">
          {item.name}{' '}
          <span className="text-xs text-gray-400">{item.category}</span>
        </p>
        <p className="text-xs text-gray-500">{item.location}</p>
        <p className="text-xs text-gray-600">{item.desc}</p>
        <p className="text-xs text-orange-500">
          ⭐ {item.rating} · 후기 {item.reviews}
        </p>
      </div>
    </button>
  );
}
