import { CommunityItem } from '@/types';

export const communityItems: CommunityItem[] = [
  {
    id: 1,
    title: '역삼역 근처 강아지 찾습니다',
    category: '분실/실종',
    location: '역삼동',
    time: '5분 전',
    comments: 23,
    likes: 45,
    img: '🐕',
  },
  {
    id: 2,
    title: '이 동네 맛집 추천해주세요',
    category: '동네질문',
    location: '서초동',
    time: '15분 전',
    comments: 18,
    likes: 12,
    img: '🍽️',
  },
  {
    id: 3,
    title: '오늘 저녁 하늘 예쁘네요',
    category: '동네소식',
    location: '송도동',
    time: '32분 전',
    comments: 8,
    likes: 67,
    img: '🌅',
  },
  {
    id: 4,
    title: '주말에 배드민턴 치실 분!',
    category: '같이해요',
    location: '마곡동',
    time: '2시간 전',
    comments: 15,
    likes: 34,
    img: '🏸',
  },
];

export const communityCategories = [
  '전체',
  '동네질문',
  '동네소식',
  '분실/실종',
  '같이해요',
] as const;
