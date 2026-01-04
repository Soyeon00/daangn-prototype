'use client';

import { UsedItem } from '@/types';

interface UsedItemCardProps {
  item: UsedItem;
  onClick: (item: UsedItem) => void;
}

export function UsedItemCard({ item, onClick }: UsedItemCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="flex gap-3 w-full text-left hover:bg-gray-50 rounded-lg p-2 transition-colors"
    >
      <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
        {item.img}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.title}</p>
        <p className="text-xs text-gray-500">
          {item.location} · {item.time}
        </p>
        <p className="font-bold mt-1">{item.price}원</p>
        <p className="text-xs text-gray-400">
          채팅 {item.chats} · 관심 {item.likes}
        </p>
      </div>
    </button>
  );
}
