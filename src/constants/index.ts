import { Category, CategoryName } from '@/types';

export const CATEGORIES: Category[] = [
  { name: '중고거래', icon: '🥕' },
  { name: '알바/과외', icon: '🔍' },
  { name: '부동산', icon: '🏠' },
  { name: '중고차', icon: '🚗' },
  { name: '동네업체', icon: '🏪' },
  { name: '동네생활', icon: '📋' },
  { name: '모임', icon: '👥' },
] as const;

export const POPULAR_KEYWORDS = [
  '에어컨',
  '에어컨청소',
  '노트북',
  '원룸',
  '현대 중고차',
  '이사집 알바',
  '근처 맛집',
  '동네친구',
  '배드민턴 모임',
  '자전거',
] as const;

export const REGIONS = [
  '송도동',
  '역삼동',
  '물금읍',
  '봉담읍',
  '서초동',
  '옥정동',
  '신림동',
  '불당동',
  '향남읍',
  '청담동',
] as const;

export const DEFAULT_CATEGORY: CategoryName = '중고거래';
export const DEFAULT_REGION = '서울';
