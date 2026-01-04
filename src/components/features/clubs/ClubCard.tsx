'use client';

import { ClubItem } from '@/types';

interface ClubCardProps {
  item: ClubItem;
  onClick: (item: ClubItem) => void;
}

export function ClubCard({ item, onClick }: ClubCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="flex gap-3 text-left p-3 border rounded-xl hover:bg-gray-50 transition-colors w-full"
    >
      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
        {item.img}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{item.name}</p>
        <p className="text-xs text-gray-500">
          {item.location} · {item.category}
        </p>
        <p className="text-xs text-gray-600">{item.desc}</p>
        <p className="text-xs text-gray-400">
          👥 {item.members}명 · {item.lastActive}
        </p>
      </div>
    </button>
  );
}
