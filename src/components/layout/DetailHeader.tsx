'use client';

import { ArrowLeft, Heart } from 'lucide-react';

interface DetailHeaderProps {
  title: string;
  onBack: () => void;
  onLike?: () => void;
}

export function DetailHeader({ title, onBack, onLike }: DetailHeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b px-4 py-3 flex items-center gap-3 z-10">
      <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full">
        <ArrowLeft size={22} />
      </button>
      <span className="flex-1 font-medium text-sm truncate">{title}</span>
      <button onClick={onLike} className="p-1 hover:bg-gray-100 rounded-full">
        <Heart size={20} className="text-gray-400" />
      </button>
    </header>
  );
}
