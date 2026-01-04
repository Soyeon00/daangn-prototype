'use client';

import { Search } from 'lucide-react';
import { Button } from '@/components/ui';

interface HeaderProps {
  showAppDownload?: boolean;
}

export function Header({ showAppDownload = true }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between z-10">
      <div className="flex items-center gap-1">
        <span className="text-2xl">🥕</span>
        <span className="text-xl font-bold text-orange-500">당근</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Search size={20} />
        </button>
        {showAppDownload && (
          <Button size="sm">앱 다운로드</Button>
        )}
      </div>
    </header>
  );
}
