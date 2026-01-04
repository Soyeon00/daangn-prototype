import { UsedItem } from '@/types';

export const usedItems: UsedItem[] = [
  {
    id: 1,
    title: '아이폰 14 프로 256GB',
    price: '850,000',
    location: '서초동',
    time: '3분 전',
    img: '📱',
    likes: 12,
    chats: 3,
  },
  {
    id: 2,
    title: '다이슨 에어랩 컴플리트',
    price: '320,000',
    location: '역삼동',
    time: '15분 전',
    img: '💇',
    likes: 5,
    chats: 1,
  },
  {
    id: 3,
    title: 'LG 그램 17인치',
    price: '980,000',
    location: '송도동',
    time: '32분 전',
    img: '💻',
    likes: 8,
    chats: 2,
  },
  {
    id: 4,
    title: '캠핑 의자 2개 세트',
    price: '45,000',
    location: '마곡동',
    time: '1시간 전',
    img: '🪑',
    likes: 3,
    chats: 0,
  },
  {
    id: 5,
    title: '닌텐도 스위치 OLED',
    price: '280,000',
    location: '신림동',
    time: '2시간 전',
    img: '🎮',
    likes: 21,
    chats: 5,
  },
];

export const usedItemSubcategories = [
  '전체',
  '디지털기기',
  '가구/인테리어',
  '유아동',
  '생활용품',
  '스포츠/레저',
] as const;

export const usedItemSortOptions = [
  { value: 'recommended', label: '추천순' },
  { value: 'latest', label: '최신순' },
  { value: 'price_low', label: '낮은가격순' },
  { value: 'price_high', label: '높은가격순' },
] as const;
