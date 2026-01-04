'use client';

import { cn } from '@/lib/utils';

interface TabListProps<T extends string> {
  tabs: readonly T[];
  activeTab: T;
  onChange: (tab: T) => void;
  className?: string;
}

export function TabList<T extends string>({
  tabs,
  activeTab,
  onChange,
  className,
}: TabListProps<T>) {
  return (
    <div className={cn('flex gap-2 overflow-x-auto', className)}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={cn(
            'px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors',
            activeTab === tab
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
