'use client';

import { JobItem } from '@/types';
import { Badge } from '@/components/ui';

interface JobCardProps {
  item: JobItem;
  onClick: (item: JobItem) => void;
}

export function JobCard({ item, onClick }: JobCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="w-full text-left p-3 border rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-2 mb-1">
        <Badge>{item.tag}</Badge>
        <span className="text-xs text-gray-400">{item.time}</span>
      </div>
      <p className="font-medium text-sm">{item.title}</p>
      <p className="text-xs text-gray-500">{item.location}</p>
      <p className="font-bold text-orange-500 mt-1">{item.pay}</p>
      <p className="text-xs text-gray-400">
        {item.days} · {item.hours}
      </p>
    </button>
  );
}
