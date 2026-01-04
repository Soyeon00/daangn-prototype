'use client';

import { Header } from '@/components/layout';
import { SearchHeader } from '@/components/layout';
import { SearchBar, PopularKeywords, CategoryGrid, RegionButtons } from '@/components/home';
import { ResultsContent } from '@/components/results';
import { ItemDetail } from '@/components/detail';
import { useSearch } from '@/hooks';

export default function HomePage() {
  const {
    page,
    selectedItem,
    searchQuery,
    selectedCategory,
    selectedRegion,
    filteredItems,
    setSearchQuery,
    setSelectedCategory,
    goToResults,
    goBack,
    openDetail,
    searchWithKeyword,
  } = useSearch();

  // Detail Page
  if (page === 'detail' && selectedItem) {
    return <ItemDetail item={selectedItem} onBack={goBack} />;
  }

  // Results Page
  if (page === 'results') {
    return (
      <div className="min-h-screen bg-white">
        <SearchHeader
          category={selectedCategory}
          searchQuery={searchQuery}
          region={selectedRegion}
          onBack={goBack}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSearch={() => {}}
        />
        <ResultsContent
          category={selectedCategory}
          items={filteredItems}
          onItemClick={openDetail}
        />
      </div>
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <SearchBar
          category={selectedCategory}
          searchQuery={searchQuery}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSearch={() => goToResults()}
        />
        <PopularKeywords onKeywordClick={searchWithKeyword} />
        <CategoryGrid onCategoryClick={(cat) => goToResults(cat)} />
        <RegionButtons onRegionClick={(region) => goToResults('중고거래', region)} />
      </main>
    </div>
  );
}
