import { LocalBizItem } from '@/types';

export const localBizItems: LocalBizItem[] = [
  {
    id: 1,
    name: '행복한 미용실',
    category: '헤어샵',
    location: '역삼동',
    rating: 4.8,
    reviews: 128,
    img: '💇',
    desc: '10년 경력 원장 직접 시술',
  },
  {
    id: 2,
    name: '맛있는 분식집',
    category: '음식점',
    location: '서초동',
    rating: 4.5,
    reviews: 256,
    img: '🍜',
    desc: '떡볶이 맛집',
  },
  {
    id: 3,
    name: '튼튼 헬스장',
    category: '운동시설',
    location: '송도동',
    rating: 4.7,
    reviews: 89,
    img: '💪',
    desc: 'PT 전문 피트니스',
  },
  {
    id: 4,
    name: '행복 동물병원',
    category: '동물병원',
    location: '마곡동',
    rating: 4.6,
    reviews: 312,
    img: '🐾',
    desc: '24시간 응급진료',
  },
];

export const bizCategories = [
  '전체',
  '음식점',
  '카페',
  '헤어샵',
  '운동시설',
  '병원',
] as const;
