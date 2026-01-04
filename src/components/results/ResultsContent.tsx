'use client';

import { CategoryName, ItemType } from '@/types';
import { UsedItemList } from '@/components/features/used-items';
import { JobList } from '@/components/features/jobs';
import { RealEstateList } from '@/components/features/real-estate';
import { CarList } from '@/components/features/cars';
import { LocalBizList } from '@/components/features/local-biz';
import { CommunityList } from '@/components/features/community';
import { ClubList } from '@/components/features/clubs';

interface ResultsContentProps {
  category: CategoryName;
  items: ItemType[];
  onItemClick: (item: ItemType) => void;
}

export function ResultsContent({ category, items, onItemClick }: ResultsContentProps) {
  switch (category) {
    case '중고거래':
      return (
        <UsedItemList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '알바/과외':
      return (
        <JobList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '부동산':
      return (
        <RealEstateList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '중고차':
      return (
        <CarList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '동네업체':
      return (
        <LocalBizList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '동네생활':
      return (
        <CommunityList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    case '모임':
      return (
        <ClubList
          items={items as any}
          onItemClick={onItemClick as any}
        />
      );
    default:
      return null;
  }
}
