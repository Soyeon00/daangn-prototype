import { RealEstateItem } from '@/types';

export const realEstateItems: RealEstateItem[] = [
  {
    id: 1,
    title: '역삼역 도보 5분 원룸',
    type: '월세',
    price: '500/45',
    size: '6평',
    floor: '3층',
    img: '🏠',
    location: '강남구 역삼동',
    tag: '즉시입주',
  },
  {
    id: 2,
    title: '신축 투룸 역세권',
    type: '전세',
    price: '2억 3,000',
    size: '12평',
    floor: '5층',
    img: '🏢',
    location: '서초구 서초동',
    tag: '신축',
  },
  {
    id: 3,
    title: '햇살 좋은 복층 오피스텔',
    type: '월세',
    price: '1000/60',
    size: '10평',
    floor: '8층',
    img: '🌇',
    location: '마포구 상암동',
    tag: '복층',
  },
];

export const transactionTypes = ['전체', '월세', '전세', '매매'] as const;

export const roomTypes = ['전체', '원룸', '투룸', '오피스텔'] as const;
