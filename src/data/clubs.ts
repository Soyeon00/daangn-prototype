import { ClubItem } from '@/types';

export const clubItems: ClubItem[] = [
  {
    id: 1,
    name: '역삼 러닝크루',
    category: '운동',
    members: 156,
    location: '역삼동',
    img: '🏃',
    desc: '매주 토요일 아침 러닝',
    lastActive: '오늘',
  },
  {
    id: 2,
    name: '서초 독서모임',
    category: '문화',
    members: 42,
    location: '서초동',
    img: '📚',
    desc: '한 달에 한 권 완독',
    lastActive: '어제',
  },
  {
    id: 3,
    name: '송도 맘스클럽',
    category: '육아',
    members: 89,
    location: '송도동',
    img: '👶',
    desc: '육아 정보 공유',
    lastActive: '오늘',
  },
  {
    id: 4,
    name: '마곡 사진동호회',
    category: '취미',
    members: 234,
    location: '마곡동',
    img: '📷',
    desc: '출사 및 사진 피드백',
    lastActive: '오늘',
  },
];

export const clubCategories = [
  '전체',
  '운동',
  '문화',
  '육아',
  '취미',
  '친목',
] as const;
