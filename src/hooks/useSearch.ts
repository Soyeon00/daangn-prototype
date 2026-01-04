'use client';

import { useState, useCallback, useMemo } from 'react';
import { CategoryName, ItemType } from '@/types';
import { DEFAULT_CATEGORY, DEFAULT_REGION } from '@/constants';
import {
  usedItems,
  jobItems,
  realEstateItems,
  carItems,
  localBizItems,
  communityItems,
  clubItems,
} from '@/data';

type PageType = 'home' | 'results' | 'detail';

export function useSearch() {
  const [page, setPage] = useState<PageType>('home');
  const [selectedItem, setSelectedItem] = useState<ItemType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>(DEFAULT_CATEGORY);
  const [selectedRegion, setSelectedRegion] = useState(DEFAULT_REGION);

  const goToResults = useCallback((category?: CategoryName, region?: string) => {
    if (category) setSelectedCategory(category);
    if (region) setSelectedRegion(region);
    setPage('results');
  }, []);

  const goBack = useCallback(() => {
    if (page === 'detail') {
      setPage('results');
      setSelectedItem(null);
    } else {
      setPage('home');
      setSearchQuery('');
      setSelectedRegion(DEFAULT_REGION);
    }
  }, [page]);

  const openDetail = useCallback((item: ItemType) => {
    setSelectedItem(item);
    setPage('detail');
  }, []);

  const searchWithKeyword = useCallback((keyword: string) => {
    setSearchQuery(keyword);
    setPage('results');
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase();

    const filterByQuery = <T extends { title?: string; name?: string }>(items: T[]) =>
      items.filter((item) => {
        const searchField = item.title || item.name || '';
        return searchField.toLowerCase().includes(query);
      });

    switch (selectedCategory) {
      case '중고거래':
        return filterByQuery(usedItems);
      case '알바/과외':
        return filterByQuery(jobItems);
      case '부동산':
        return filterByQuery(realEstateItems);
      case '중고차':
        return filterByQuery(carItems);
      case '동네업체':
        return filterByQuery(localBizItems);
      case '동네생활':
        return filterByQuery(communityItems);
      case '모임':
        return filterByQuery(clubItems);
      default:
        return [];
    }
  }, [selectedCategory, searchQuery]);

  return {
    page,
    selectedItem,
    searchQuery,
    selectedCategory,
    selectedRegion,
    filteredItems,
    setSearchQuery,
    setSelectedCategory,
    setSelectedRegion,
    goToResults,
    goBack,
    openDetail,
    searchWithKeyword,
  };
}
