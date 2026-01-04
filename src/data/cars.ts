import { CarItem } from '@/types';

export const carItems: CarItem[] = [
  {
    id: 1,
    title: '제네시스 G80 2.5T',
    price: '4,290만원',
    year: '2022년',
    km: '15,000km',
    fuel: '가솔린',
    img: '🚗',
    location: '서울 강남구',
    likes: 12,
  },
  {
    id: 2,
    title: '현대 아반떼 CN7',
    price: '1,890만원',
    year: '2021년',
    km: '32,000km',
    fuel: '가솔린',
    img: '🚙',
    location: '경기 성남시',
    likes: 8,
  },
  {
    id: 3,
    title: '기아 EV6 롱레인지',
    price: '4,800만원',
    year: '2023년',
    km: '8,000km',
    fuel: '전기',
    img: '⚡',
    location: '서울 송파구',
    likes: 24,
  },
];

export const carBrands = [
  '전체',
  '현대',
  '기아',
  '제네시스',
  'BMW',
  '벤츠',
] as const;

export const fuelTypes = ['전체', '가솔린', '디젤', '전기'] as const;
