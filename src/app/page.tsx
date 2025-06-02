
import LeftSidebar from '@/components/layout/LeftSidebar';
import RightSidebar from '@/components/layout/RightSidebar';
import TopicList from '@/components/forum/TopicList';
import { mockTopics, getFeaturedTopics } from '@/lib/placeholder-data'; // Import getFeaturedTopics
import type { Topic } from '@/types';
import { Button } from '@/components/ui/button';
import { ChevronDown, Star } from 'lucide-react'; // Import Star
import Link from 'next/link';
import SidebarCategoryList from '@/components/layout/SidebarCategoryList'; 

async function getFeedTopics(): Promise<Topic[]> {
  // Exclude featured topics from the main feed if they are shown separately
  const allTopics = [...mockTopics].sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());
  return allTopics.filter(topic => !topic.isFeatured);
}

export default async function HomePage() {
  const feedTopics: Topic[] = await getFeedTopics();
  const featuredTopics: Topic[] = await getFeaturedTopics();

  return (
    <div className="container mx-auto px-4 py-8"> {/* Moved container here */}
      <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
        {/* Left Sidebar */}
        <LeftSidebar 
          className="lg:w-[280px] xl:w-[300px] shrink-0 hidden lg:flex" 
          categoryListSlot={<SidebarCategoryList />}
        />
        
        {/* Main Content Area */}
        <main className="flex-1 min-w-0 space-y-6">
          {/* Featured Topics Section */}
          {featuredTopics.length > 0 && (
            <section className="mb-8">
              <div className="flex justify-between items-center p-4 bg-card rounded-lg shadow-md mb-4">
                <h2 className="text-xl font-semibold text-foreground flex items-center">
                  <Star className="h-5 w-5 mr-2 text-accent" /> Öne Çıkan Konular
                </h2>
              </div>
              <TopicList topics={featuredTopics} />
            </section>
          )}

          {/* Regular Feed Section */}
          <div className="flex justify-between items-center p-4 bg-card rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-foreground">Son Etkinlikler</h2>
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
    </div>
  );
}

