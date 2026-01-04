import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: string | number): string {
  if (typeof price === 'number') {
    return price.toLocaleString('ko-KR');
  }
  return price;
}

export function getItemDisplayName(item: { title?: string; name?: string }): string {
  return item.title || item.name || '';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getItemPrice(item: any): string {
  if (item.price) return item.price;
  if (item.pay) return item.pay;
  return '가격문의';
}
