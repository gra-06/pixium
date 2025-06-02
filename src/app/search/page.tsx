
'use client'; 

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import TopicList from '@/components/forum/TopicList';
import { searchTopics, getCategories as fetchMockCategories } from '@/lib/placeholder-data'; // Import getCategories
import type { Topic, Category as CategoryType } from '@/types'; // Import CategoryType
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon, Loader2, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';

// Helper to flatten categories for select dropdown
const flattenCategoriesForSelect = (categories: CategoryType[], depth = 0): { id: string; name: string; depth: number }[] => {
  const flattened: { id: string; name: string; depth: number }[] = [];
  for (const cat of categories) {
    flattened.push({ id: cat.id, name: cat.name, depth });
    if (cat.subCategories) {
      flattened.push(...flattenCategoriesForSelect(cat.subCategories, depth + 1));
    }
  }
  return flattened;
};


export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Topic[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [allCategories, setAllCategories] = useState<{ id: string; name: string; depth: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>(''); // Example tags

  // Fetch categories for the dropdown
  useEffect(() => {
    const loadCategories = async () => {
      const fetchedCategories = await fetchMockCategories();
      setAllCategories(flattenCategoriesForSelect(fetchedCategories));
    };
    loadCategories();
  }, []);


  const performSearch = async (currentQuery: string) => {
    if (!currentQuery.trim() && !selectedCategory && !selectedTag) {
      setResults([]);
      setHasSearched(true);
      setIsLoading(false); // Ensure loading is false if nothing to search
      return;
    }
    setIsLoading(true);
    setHasSearched(true);
    // Mock: In a real app, backend would handle filtering by category and tag along with query
    let searchResults = await searchTopics(currentQuery); 
    
    if (selectedCategory) {
      searchResults = searchResults.filter(topic => topic.categoryId === selectedCategory);
    }
    if (selectedTag) {
      searchResults = searchResults.filter(topic => topic.tags?.includes(selectedTag));
    }

    setResults(searchResults);
    setIsLoading(false);
  };
  
  useEffect(() => {
    // Perform search if initialQuery exists or if filters are applied without a query
    if (initialQuery || selectedCategory || selectedTag) {
      performSearch(initialQuery);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]); // Only re-run on initialQuery change from URL, manual search is via submit


  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  // Mock list of common tags, in a real app these might be dynamically fetched
  const commonTags = ["rehber", "tartışma", "hata", "güncelleme", "öneri", "soru"];


  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline text-primary text-center">Arama Sonuçları</h1>
        <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-col sm:flex-row gap-2 items-center p-4 bg-card rounded-lg shadow-md">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Konu, etiket ara..."
            className="flex-grow text-base h-11"
            aria-label="Arama sorgusu"
          />
          <Button type="submit" disabled={isLoading} className="h-11 bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <SearchIcon className="h-5 w-5" />}
            <span className="ml-2">Ara</span>
          </Button>
        </form>
      </header>

      <Card className="mb-6 p-4 shadow-md">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex items-center text-muted-foreground">
            <Filter className="h-5 w-5 mr-2" />
            <span className="font-medium">Filtreler:</span>
          </div>
          <Select value={selectedCategory} onValueChange={(value) => {setSelectedCategory(value); performSearch(query);}}>
            <SelectTrigger className="w-full sm:w-[200px] bg-input">
              <SelectValue placeholder="Kategoriye Göre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Tüm Kategoriler</SelectItem>
              {allCategories.map(cat => (
                <SelectItem key={cat.id} value={cat.id} style={{ paddingLeft: `${cat.depth * 1.5 + 1}rem` }}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedTag} onValueChange={(value) => {setSelectedTag(value); performSearch(query);}}>
            <SelectTrigger className="w-full sm:w-[180px] bg-input">
              <SelectValue placeholder="Etikete Göre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Tüm Etiketler</SelectItem>
              {commonTags.map(tag => (
                 <SelectItem key={tag} value={tag}>{tag.charAt(0).toUpperCase() + tag.slice(1)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
           <Button variant="ghost" onClick={() => { setQuery(''); setSelectedCategory(''); setSelectedTag(''); setResults([]); setHasSearched(false);}} className="text-sm text-muted-foreground hover:text-primary">
            Filtreleri Temizle
          </Button>
        </div>
      </Card>


      {isLoading && (
        <div className="flex justify-center items-center p-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg text-muted-foreground">Aranıyor...</p>
        </div>
      )}

      {!isLoading && hasSearched && (
        <>
          {(query || selectedCategory || selectedTag) && 
            <p className="mb-4 text-muted-foreground">
              {`Şunun için sonuçlar gösteriliyor: `}
              {query && <strong className="text-foreground">{query}</strong>}
              {query && (selectedCategory || selectedTag) && `, `}
              {selectedCategory && allCategories.find(c => c.id === selectedCategory) && ` Kategori: `}
              {selectedCategory && allCategories.find(c => c.id === selectedCategory) && <strong className="text-foreground">{allCategories.find(c => c.id === selectedCategory)?.name}</strong>}
              {selectedCategory && selectedTag && `, `}
              {selectedTag && ` Etiket: `}
              {selectedTag && <strong className="text-foreground">{selectedTag}</strong>}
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
