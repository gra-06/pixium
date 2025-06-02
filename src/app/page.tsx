import LeftSidebar from '@/components/layout/LeftSidebar';
import RightSidebar from '@/components/layout/RightSidebar';
import TopicList from '@/components/forum/TopicList';
import { mockTopics } from '@/lib/placeholder-data'; // Assuming mockTopics is fetched here for now
import type { Topic } from '@/types';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

// Simulate fetching topics for the main feed for now
async function getFeedTopics(): Promise<Topic[]> {
  // In a real app, fetch from your backend, perhaps paginated and sorted
  // Sorting by lastReplyAt to mimic "По последнему ответу"
  return [...mockTopics].sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());
}


export default async function HomePage() {
  const feedTopics: Topic[] = await getFeedTopics();

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
      {/* Left Sidebar */}
      <LeftSidebar className="lg:w-[280px] xl:w-[300px] shrink-0 hidden lg:flex" />
      
      {/* Main Content Area */}
      <main className="flex-1 min-w-0 space-y-6">
        <div className="flex justify-between items-center p-4 bg-card rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-foreground">Son Etkinlikler</h2>
          {/* Placeholder for sorting options if needed */}
          <Button variant="outline" size="sm" className="text-sm">
            Son Cevaba Göre <ChevronDown className="h-4 w-4 ml-1.5" />
          </Button>
        </div>
        <TopicList topics={feedTopics} />
        <div className="mt-6 text-center">
           <Button variant="outline" asChild>
            <Link href="/categories">Tüm Kategorilere Göz At</Link>
          </Button>
        </div>
      </main>
      
      {/* Right Sidebar */}
      <RightSidebar className="lg:w-[280px] xl:w-[300px] shrink-0 hidden lg:flex" />
    </div>
  );
}
