'use client'; // For using useSearchParams

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import TopicList from '@/components/forum/TopicList';
import { searchTopics } from '@/lib/placeholder-data';
import type { Topic } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon, Loader2 } from 'lucide-react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Topic[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async (currentQuery: string) => {
    if (!currentQuery.trim()) {
      setResults([]);
      setHasSearched(true);
      return;
    }
    setIsLoading(true);
    setHasSearched(true);
    const searchResults = await searchTopics(currentQuery);
    setResults(searchResults);
    setIsLoading(false);
  };
  
  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);


  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline text-primary text-center">Search Results</h1>
        <form onSubmit={handleSearchSubmit} className="mt-6 flex gap-2 items-center p-4 bg-card rounded-lg shadow-md">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for topics, tags..."
            className="flex-grow text-base h-11"
            aria-label="Search query"
          />
          <Button type="submit" disabled={isLoading} className="h-11 bg-accent hover:bg-accent/90 text-accent-foreground">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <SearchIcon className="h-5 w-5" />}
            <span className="ml-2 hidden sm:inline">Search</span>
          </Button>
        </form>
      </header>

      {isLoading && (
        <div className="flex justify-center items-center p-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4 text-lg text-muted-foreground">Searching...</p>
        </div>
      )}

      {!isLoading && hasSearched && (
        <>
          {query && <p className="mb-4 text-muted-foreground">Showing results for: <strong className="text-foreground">{query}</strong></p>}
          {results.length > 0 ? (
            <TopicList topics={results} />
          ) : (
            <p className="text-center text-muted-foreground p-6 bg-card rounded-lg shadow">
              No topics found matching your search criteria. Try a different query.
            </p>
          )}
        </>
      )}
      {!isLoading && !hasSearched && (
         <p className="text-center text-muted-foreground p-6 bg-card rounded-lg shadow">
              Enter a search term above to find topics.
        </p>
      )}
    </div>
  );
}

// Metadata can't be dynamic in client components easily without server-side help or a workaround.
// For now, static or no specific metadata for search results page.
// export const metadata = {
//   title: 'Search - Nexus Hub',
// };

