'use client';

import { REGIONS } from '@/constants';

interface RegionButtonsProps {
  onRegionClick: (region: string) => void;
}

export function RegionButtons({ onRegionClick }: RegionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {REGIONS.map((region) => (
        <button
          key={region}
          onClick={() => onRegionClick(region)}
          className="px-3 py-1.5 rounded-full text-sm border bg-white text-gray-600 hover:border-gray-400 transition-colors"
        >
          {region}
        </button>
      ))}
    </div>
  );
}
