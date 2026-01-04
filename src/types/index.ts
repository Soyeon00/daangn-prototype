// Base types
export interface BaseItem {
  id: number;
  title?: string;
  name?: string;
  location: string;
  img: string;
}

// Used Items (중고거래)
export interface UsedItem extends BaseItem {
  title: string;
  price: string;
  time: string;
  likes: number;
  chats: number;
}

// Job Items (알바/과외)
export interface JobItem extends BaseItem {
  title: string;
  pay: string;
  time: string;
  days: string;
  hours: string;
  tag: string;
}

// Real Estate Items (부동산)
export interface RealEstateItem extends BaseItem {
  title: string;
  type: '월세' | '전세' | '매매';
  price: string;
  size: string;
  floor: string;
  tag: string;
}

// Car Items (중고차)
export interface CarItem extends BaseItem {
  title: string;
  price: string;
  year: string;
  km: string;
  fuel: string;
  likes: number;
}

// Local Business Items (동네업체)
export interface LocalBizItem extends BaseItem {
  name: string;
  category: string;
  rating: number;
  reviews: number;
  desc: string;
}

// Community Items (동네생활)
export interface CommunityItem extends BaseItem {
  title: string;
  category: string;
  time: string;
  comments: number;
  likes: number;
}

// Club Items (모임)
export interface ClubItem extends BaseItem {
  name: string;
  category: string;
  members: number;
  desc: string;
  lastActive: string;
}

// Category type
export interface Category {
  name: CategoryName;
  icon: string;
}

export type CategoryName =
  | '중고거래'
  | '알바/과외'
  | '부동산'
  | '중고차'
  | '동네업체'
  | '동네생활'
  | '모임';

// Union type for all items
export type ItemType =
  | UsedItem
  | JobItem
  | RealEstateItem
  | CarItem
  | LocalBizItem
  | CommunityItem
  | ClubItem;

// Search params type
export interface SearchParams {
  category: CategoryName;
  query: string;
  region: string;
}

// Filter types
export interface UsedItemFilters {
  subcategory: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy: 'recommended' | 'latest' | 'price_low' | 'price_high';
}

export interface JobFilters {
  industry: string;
  payType: ('시급' | '일급' | '월급')[];
}

export interface RealEstateFilters {
  transactionType: string;
  roomType: string;
}

export interface CarFilters {
  brand: string;
  fuelTypes: string[];
  maxPrice?: number;
}

export interface LocalBizFilters {
  industry: string;
}
