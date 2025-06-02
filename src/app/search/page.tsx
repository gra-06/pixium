
'use client'; 

import { useSearchParams, useRouter } from 'next/navigation'; // Added useRouter
import { useEffect, useState, useCallback } from 'react';
import TopicList from '@/components/forum/TopicList';
import { searchTopics, getFlattenedCategoriesForMoveDialog as fetchMockCategories } from '@/lib/placeholder-data'; // Renamed to avoid confusion
import type { Topic, Category as CategoryType } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon, Loader2, Filter, UserSearch as UserSearchIcon, SortAsc, SortDesc } from 'lucide-react'; // Added UserSearchIcon, SortAsc, SortDesc
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'; // Added CardHeader, CardTitle for better structure

const ALL_ITEMS_FILTER_VALUE = "_ALL_"; 

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [query, setQuery] = useState('');
  const [authorQuery, setAuthorQuery] = useState('');
  const [sortBy, setSortBy] = useState('alaka_duzeyi');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  
  const [results, setResults] = useState<Topic[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [allCategories, setAllCategories] = useState<{ id: string; name: string; depth: number }[]>([]);

  const commonTags = ["rehber", "tartışma", "hata", "güncelleme", "öneri", "soru", "inceleme", "yardım", "duyuru"];
  const sortOptions = [
    { value: 'alaka_duzeyi', label: 'Alaka Düzeyi' },
    { value: 'tarih_yeni', label: 'En Yeni' },
    { value: 'tarih_eski', label: 'En Eski' },
    { value: 'baslik_az', label: 'Başlık (A-Z)' },
    { value: 'baslik_za', label: 'Başlık (Z-A)' },
    { value: 'cevap_sayisi_cok', label: 'En Çok Cevap Alan' },
    { value: 'cevap_sayisi_az', label: 'En Az Cevap Alan' },
  ];

  const performSearch = useCallback(async (
    currentQuery: string, 
    categoryFilter: string, 
    tagFilter: string,
    authorFilter: string,
    currentSortBy: string
  ) => {
    setIsLoading(true);
    setHasSearched(true);
    
    const effectiveQuery = currentQuery.trim();
    const effectiveCategory = categoryFilter === ALL_ITEMS_FILTER_VALUE ? "" : categoryFilter;
    const effectiveTag = tagFilter === ALL_ITEMS_FILTER_VALUE ? "" : tagFilter;
    const effectiveAuthor = authorFilter.trim();
    const effectiveSortBy = currentSortBy;

    // Update URL without navigation if using Next.js 13+ App Router and client component
    const params = new URLSearchParams();
    if (effectiveQuery) params.set('q', effectiveQuery);
    if (effectiveCategory) params.set('category', effectiveCategory);
    if (effectiveTag) params.set('tag', effectiveTag);
    if (effectiveAuthor) params.set('author', effectiveAuthor);
    if (effectiveSortBy && effectiveSortBy !== 'alaka_duzeyi') params.set('sort', effectiveSortBy);
    
    // Debounce or use a button if this causes too many re-renders or API calls
    // For prototype, direct push is fine.
    // router.push(`/search?${params.toString()}`, { scroll: false }); // This would navigate
    // For just updating URL without re-fetching, window.history.replaceState might be an option,
    // but for prototype, let's keep it simple. URL updates on explicit search actions.

    if (!effectiveQuery && !effectiveCategory && !effectiveTag && !effectiveAuthor) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    const searchResults = await searchTopics(effectiveQuery, effectiveCategory, effectiveTag, effectiveAuthor, effectiveSortBy); 
    setResults(searchResults);
    setIsLoading(false);
  }, [router]); // Removed router from deps if not navigating

  useEffect(() => {
    const loadCategories = async () => {
      const fetchedCategories = await fetchMockCategories();
      setAllCategories(fetchedCategories);
    };
    loadCategories();
  }, []);
  
  useEffect(() => {
    const initialQuery = searchParams.get('q') || '';
    const initialCategory = searchParams.get('category') || '';
    const initialTag = searchParams.get('tag') || '';
    const initialAuthor = searchParams.get('author') || '';
    const initialSort = searchParams.get('sort') || 'alaka_duzeyi';

    setQuery(initialQuery);
    setSelectedCategory(initialCategory);
    setSelectedTag(initialTag);
    setAuthorQuery(initialAuthor);
    setSortBy(initialSort);

    if (initialQuery || initialCategory || initialTag || initialAuthor) {
      performSearch(initialQuery, initialCategory, initialTag, initialAuthor, initialSort);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, performSearch]); // Added performSearch to dependencies

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query, selectedCategory, selectedTag, authorQuery, sortBy);
    updateUrl();
  };
  
  const updateUrl = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCategory && selectedCategory !== ALL_ITEMS_FILTER_VALUE) params.set('category', selectedCategory);
    if (selectedTag && selectedTag !== ALL_ITEMS_FILTER_VALUE) params.set('tag', selectedTag);
    if (authorQuery.trim()) params.set('author', authorQuery.trim());
    if (sortBy && sortBy !== 'alaka_duzeyi') params.set('sort', sortBy);
    router.push(`/search?${params.toString()}`, { scroll: false });
  }

  const handleFilterChange = () => {
     performSearch(query, selectedCategory, selectedTag, authorQuery, sortBy);
     updateUrl();
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    // Delay search slightly to allow other filters to be set by user if needed
    // For prototype, instant search is fine.
    performSearch(query, value, selectedTag, authorQuery, sortBy);
    updateUrl();
  };

  const handleTagChange = (value: string) => {
    setSelectedTag(value);
    performSearch(query, selectedCategory, value, authorQuery, sortBy);
    updateUrl();
  };

  const handleAuthorQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuthorQuery(e.target.value);
  };
  
  const handleAuthorSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query, selectedCategory, selectedTag, authorQuery, sortBy);
    updateUrl();
  };

  const handleSortByChange = (value: string) => {
    setSortBy(value);
    performSearch(query, selectedCategory, selectedTag, authorQuery, value);
    updateUrl();
  };

  const clearFiltersAndSearch = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedTag('');
    setAuthorQuery('');
    setSortBy('alaka_duzeyi');
    performSearch("", "", "", "", 'alaka_duzeyi'); 
    router.push('/search', { scroll: false });
  };


  return (
    <div className="max-w-4xl mx-auto">
      <Card className="mb-6 shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary flex items-center">
            <SearchIcon className="h-7 w-7 mr-3" /> Kapsamlı Arama
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2 items-center">
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Konu, içerik, etiket veya yazar ara..."
              className="flex-grow text-base h-11"
              aria-label="Arama sorgusu"
            />
            <Button type="submit" disabled={isLoading} className="h-11 bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto px-6">
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <SearchIcon className="h-5 w-5" />}
              <span className="ml-2">Ara</span>
            </Button>
          </form>

          <div className="space-y-4">
            <div className="flex items-center text-muted-foreground mb-2">
              <Filter className="h-5 w-5 mr-2" />
              <span className="font-medium text-lg">Filtreleme Seçenekleri:</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
              <div className="space-y-1.5">
                <label htmlFor="category-filter" className="text-sm font-medium text-muted-foreground">Kategoriye Göre</label>
                <Select value={selectedCategory || ALL_ITEMS_FILTER_VALUE} onValueChange={handleCategoryChange} name="category-filter">
                  <SelectTrigger className="w-full bg-input">
                    <SelectValue placeholder="Tüm Kategoriler" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_ITEMS_FILTER_VALUE}>Tüm Kategoriler</SelectItem>
                    {allCategories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id} style={{ paddingLeft: `${cat.depth * 1.5 + 1}rem` }}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tag-filter" className="text-sm font-medium text-muted-foreground">Etikete Göre</label>
                <Select value={selectedTag || ALL_ITEMS_FILTER_VALUE} onValueChange={handleTagChange} name="tag-filter">
                  <SelectTrigger className="w-full bg-input">
                    <SelectValue placeholder="Tüm Etiketler" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_ITEMS_FILTER_VALUE}>Tüm Etiketler</SelectItem>
                    {commonTags.map(tag => (
                      <SelectItem key={tag} value={tag}>{tag.charAt(0).toUpperCase() + tag.slice(1)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <form onSubmit={handleAuthorSearchSubmit} className="space-y-1.5">
                 <label htmlFor="author-filter" className="text-sm font-medium text-muted-foreground">Yazara Göre</label>
                <div className="flex gap-2">
                  <Input
                    id="author-filter"
                    type="search"
                    value={authorQuery}
                    onChange={handleAuthorQueryChange}
                    placeholder="Yazar kullanıcı adı..."
                    className="flex-grow text-sm h-10 bg-input"
                    aria-label="Yazar adı ile filtrele"
                  />
                   <Button type="submit" variant="outline" size="icon" className="h-10 w-10 border-input" aria-label="Yazara göre ara">
                    <UserSearchIcon className="h-5 w-5"/>
                  </Button>
                </div>
              </form>

              <div className="space-y-1.5 md:col-span-2 lg:col-span-1">
                 <label htmlFor="sort-filter" className="text-sm font-medium text-muted-foreground">Sıralama</label>
                <Select value={sortBy} onValueChange={handleSortByChange} name="sort-filter">
                  <SelectTrigger className="w-full bg-input">
                    <SelectValue placeholder="Sıralama ölçütü" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="pt-2">
              <Button variant="ghost" onClick={clearFiltersAndSearch} className="text-sm text-muted-foreground hover:text-primary">
                Tüm Filtreleri Temizle
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>


      {isLoading && (
        <div className="flex justify-center items-center p-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg text-muted-foreground">Aranıyor...</p>
        </div>
      )}

      {!isLoading && hasSearched && (
        <>
          {(query || selectedCategory || selectedTag || authorQuery ) && 
            <p className="mb-4 text-muted-foreground">
              {`Arama sonuçları: `}
              {query && <strong className="text-foreground">"{query}"</strong> sorgusu için`}
              {query && (selectedCategory || selectedTag || authorQuery) && `, `}
              {selectedCategory && allCategories.find(c => c.id === selectedCategory) && ` Kategori: `}
              {selectedCategory && allCategories.find(c => c.id === selectedCategory) && <strong className="text-foreground">{allCategories.find(c => c.id === selectedCategory)?.name}</strong>}
              {(query || selectedCategory) && (selectedTag || authorQuery) && `, `}
              {selectedTag && ` Etiket: `}
              {selectedTag && <strong className="text-foreground">{selectedTag.charAt(0).toUpperCase() + selectedTag.slice(1)}</strong>}
              {(query || selectedCategory || selectedTag) && authorQuery && `, `}
              {authorQuery && ` Yazar: `}
              {authorQuery && <strong className="text-foreground">{authorQuery}</strong>}
              {sortBy !== 'alaka_duzeyi' && `, Sıralama: <strong class="text-foreground">${sortOptions.find(s => s.value === sortBy)?.label || sortBy}</strong>`}
              .
            </p>
          }
          {results.length > 0 ? (
            <TopicList topics={results} />
          ) : (
            <p className="text-center text-muted-foreground p-6 bg-card rounded-lg shadow">
              Arama kriterlerinize uygun konu bulunamadı. Farklı bir sorgu veya filtre deneyin.
            </p>
          )}
        </>
      )}
      {!isLoading && !hasSearched && (
         <p className="text-center text-muted-foreground p-6 bg-card rounded-lg shadow">
              Konu bulmak için yukarıya bir arama terimi girin veya filtreleri kullanın.
        </p>
      )}
    </div>
  );
}
