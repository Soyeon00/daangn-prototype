'use client';

import { CommunityItem } from '@/types';

interface CommunityCardProps {
  item: CommunityItem;
  onClick: (item: CommunityItem) => void;
}

export function CommunityCard({ item, onClick }: CommunityCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="flex gap-3 w-full text-left pb-3 border-b hover:bg-gray-50 transition-colors"
    >
      <div className="flex-1 min-w-0">
        <span className="text-xs text-orange-500">{item.category}</span>
        <p className="font-medium text-sm">{item.title}</p>
        <p className="text-xs text-gray-400">
          {item.location} · {item.time}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          💬 {item.comments} · ❤️ {item.likes}
        </p>
      </div>
      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
        {item.img}
      </div>
    </button>
  );
}
