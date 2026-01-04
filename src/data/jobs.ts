import { JobItem } from '@/types';

export const jobItems: JobItem[] = [
  {
    id: 1,
    title: '카페 주말 알바',
    pay: '시급 12,000원',
    location: '강남구 역삼동',
    time: '방금 전',
    days: '토, 일',
    hours: '10:00~18:00',
    tag: '급구',
    img: '☕',
  },
  {
    id: 2,
    title: '편의점 야간 알바',
    pay: '시급 13,500원',
    location: '서초구 서초동',
    time: '10분 전',
    days: '평일',
    hours: '22:00~07:00',
    tag: '단기',
    img: '🏪',
  },
  {
    id: 3,
    title: '초등학생 수학 과외',
    pay: '시급 30,000원',
    location: '송파구 잠실동',
    time: '1시간 전',
    days: '월, 수, 금',
    hours: '16:00~18:00',
    tag: '과외',
    img: '📚',
  },
  {
    id: 4,
    title: '음식점 홀서빙 구인',
    pay: '시급 11,500원',
    location: '마포구 홍대입구',
    time: '2시간 전',
    days: '주 5일',
    hours: '11:00~15:00',
    tag: '식사제공',
    img: '🍽️',
  },
];

export const jobIndustries = [
  '전체',
  '서빙',
  '판매',
  '사무',
  '과외',
  '배달',
] as const;

export const payTypes = ['시급', '일급', '월급'] as const;
