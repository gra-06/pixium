
'use client'; // Add this line to make it a Client Component

import LeftSidebar from '@/components/layout/LeftSidebar';
import RightSidebar from '@/components/layout/RightSidebar';
import TopicList from '@/components/forum/TopicList';
import { mockTopics, getFeaturedTopics, mockUsers, getCategories } from '@/lib/placeholder-data'; // Import getCategories
import type { Topic, User, Category } from '@/types'; // Import Category
import { Button } from '@/components/ui/button';
import { ChevronDown, Star, MessageCircle } from 'lucide-react'; // Import Star & MessageCircle
import Link from 'next/link';
// Removed: import SidebarCategoryList from '@/components/layout/SidebarCategoryList'; 
import { useToast } from '@/hooks/use-toast'; // Import useToast
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'; // Import Avatar components
import React from 'react'; // Import React for JSX

async function getFeedTopics(): Promise<Topic[]> {
  // Exclude featured topics from the main feed if they are shown separately
  const allTopics = [...mockTopics].sort((a, b) => new Date(b.lastReplyAt).getTime() - new Date(a.lastReplyAt).getTime());
  return allTopics.filter(topic => !topic.isFeatured);
}

export default function HomePage() {
  const { toast } = useToast(); // Initialize useToast
  const [feedTopics, setFeedTopics] = React.useState<Topic[]>([]);
  const [featuredTopics, setFeaturedTopics] = React.useState<Topic[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]); // ADDED categories state
  const [isLoading, setIsLoading] = React.useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = React.useState(true); // ADDED categories loading state


  React.useEffect(() => {
    async function loadData() { // Renamed to loadData
      setIsLoading(true);
      setIsLoadingCategories(true); // Set category loading true

      const [feed, featured, fetchedCategories] = await Promise.all([
        getFeedTopics(),
        getFeaturedTopics(),
        getCategories() // Fetch categories
      ]);
      setFeedTopics(feed);
      setFeaturedTopics(featured);
      setCategories(fetchedCategories); // Set categories state

      setIsLoading(false);
      setIsLoadingCategories(false); // Set category loading false
    }
    loadData();
  }, []);

  const simulateNewMessage = () => {
    const sender = mockUsers.find(u => u.id === 'user2'); // PixelPrincess
    if (!sender) return;

    toast({
      title: (
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <Avatar className="h-5 w-5">
              <AvatarImage src={sender.avatarUrl || `https://placehold.co/20x20.png`} alt={sender.username} data-ai-hint={sender.dataAiHint || "user avatar"}/>
              <AvatarFallback>{sender.username.substring(0,1).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-semibold text-foreground">{sender.username}</span>
          </div>
          <span className="text-xs text-muted-foreground">şimdi</span>
        </div>
      ),
      description: "Hey! Yeni mesajını gördün mü? Bu sadece bir test bildirimi. Nasıl görünüyor?",
      duration: 5000, // Optional: How long the toast stays
    });
  };

  if (isLoading || isLoadingCategories) { // Check both loading states
    // Optional: Add a loading skeleton here
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-muted-foreground">Konular yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="my-4 p-4 bg-card rounded-lg shadow flex justify-center">
        <Button onClick={simulateNewMessage} variant="outline">
          <MessageCircle className="mr-2 h-4 w-4" />
          Yeni Mesaj Bildirimi Simüle Et
        </Button>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
        <LeftSidebar 
          className="lg:w-[280px] xl:w-[300px] shrink-0 hidden lg:flex" 
          // categoryListSlot={<SidebarCategoryList />} // REMOVED
          categories={categories} // ADDED categories prop
        />
        
        <main className="flex-1 min-w-0 space-y-6">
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
        
        <RightSidebar className="lg:w-[280px] xl:w-[300px] shrink-0 hidden lg:flex" />
      </div>
    </div>
  );
}
