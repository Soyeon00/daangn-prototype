'use client';

import { Heart, MessageCircle } from 'lucide-react';
import { DetailHeader } from '@/components/layout';
import { Button } from '@/components/ui';
import { ItemType } from '@/types';
import { getItemDisplayName, getItemPrice } from '@/lib/utils';

interface ItemDetailProps {
  item: ItemType;
  onBack: () => void;
}

export function ItemDetail({ item, onBack }: ItemDetailProps) {
  const displayName = getItemDisplayName(item);
  const price = getItemPrice(item);
  const time = 'time' in item ? item.time : '방금 전';

  return (
    <div className="min-h-screen bg-white pb-24">
      <DetailHeader title={displayName} onBack={onBack} />

      <div className="bg-gray-100 h-56 flex items-center justify-center text-6xl">
        {item.img}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 pb-4 border-b">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            👤
          </div>
          <div className="flex-1">
            <p className="font-medium text-sm">당근이웃</p>
            <p className="text-xs text-gray-500">{item.location}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-orange-500">매너온도</p>
            <p className="text-sm text-orange-500 font-bold">36.5°C</p>
          </div>
        </div>

        <div className="py-4">
          <h1 className="text-lg font-bold">{displayName}</h1>
          <p className="text-xs text-gray-400 mt-1">{time}</p>
          <p className="mt-3 text-sm text-gray-700">
            상태 좋습니다. 직거래 희망해요.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center gap-3">
        <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
          <Heart size={20} className="text-gray-400" />
        </button>
        <p className="flex-1 font-bold text-orange-500">{price}</p>
        <Button className="flex items-center gap-1">
          <MessageCircle size={16} /> 채팅하기
        </Button>
      </div>
    </div>
  );
}
