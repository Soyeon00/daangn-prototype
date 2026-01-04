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

export function getItemPrice(item: { price?: string; pay?: string }): string {
  return item.price || item.pay || '가격문의';
}
