'use client'; // Convert to client component

import { useState, useEffect } from 'react';
import PostList from '@/components/forum/PostList';
import ReplyForm from '@/components/forum/ReplyForm';
import { getTopicById, getPostsByTopicId } from '@/lib/placeholder-data';
import type { Topic, Post } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Tag, Lock, Pin, CalendarDays, User } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import Link from 'next/link';

interface TopicPageProps {
  params: { topicId: string };
}

// Note: getTopicById and getPostsByTopicId are async, but since this is now a client component,
// data fetching would typically happen in a useEffect or a Server Component parent.
// For this prototype, we'll assume data is fetched and passed or handled appropriately.
// However, to keep it simple for now and avoid full data fetching rewrite,
// we'll call them and manage state. This isn't ideal for production.

export default function TopicPage({ params }: TopicPageProps) {
  const [topic, setTopic] = useState<Topic | undefined>(undefined);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quotedTextForReply, setQuotedTextForReply] = useState<string>('');

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const topicData = await getTopicById(params.topicId);
        setTopic(topicData);
        if (topicData) {
          const postsData = await getPostsByTopicId(topicData.id);
          setPosts(postsData);
        }
      } catch (error) {
        console.error("Failed to fetch topic data:", error);
        // Handle error appropriately
      }
      setIsLoading(false);
    }
    fetchData();
  }, [params.topicId]);

  const handleQuote = (text: string) => {
    setQuotedTextForReply(text);
    // Scroll to reply form
    document.getElementById('reply-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReplySubmitted = () => {
    setQuotedTextForReply(''); // Clear the quote after submission
    // Potentially re-fetch posts or optimistically update UI
  };

  if (isLoading) {
    return <p className="text-center text-muted-foreground">Yükleniyor...</p>;
  }

  if (!topic) {
    return <p className="text-center text-destructive">Konu bulunamadı.</p>;
  }

  return (
    <div className="space-y-6">
      <header className="p-6 bg-card rounded-lg shadow">
        <div className="flex items-center gap-2 mb-2">
          {topic.isPinned && <Badge variant="outline" className="border-accent text-accent"><Pin className="h-3 w-3 mr-1" /> Sabitlenmiş</Badge>}
          {topic.isLocked && <Badge variant="destructive"><Lock className="h-3 w-3 mr-1" /> Kilitli</Badge>}
        </div>
        <h1 className="text-4xl font-headline text-primary mb-3">{topic.title}</h1>
        <div className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 items-center">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1.5" />
            Yazan: <Link href={`/profile/${topic.author.id}`} className="ml-1 font-medium text-foreground hover:text-accent">{topic.author.username}</Link>
          </div>
          <div className="flex items-center">
            <CalendarDays className="h-4 w-4 mr-1.5" />
            Oluşturulma: {format(new Date(topic.createdAt), "d MMMM yyyy, HH:mm", { locale: tr })}
          </div>
        </div>
        {topic.tags && topic.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {topic.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-muted hover:bg-muted/80">
                <Tag className="h-3 w-3 mr-1"/> {tag}
              </Badge>
            ))}
          </div>
        )}
      </header>
      
      <PostList posts={posts} topicAuthorId={topic.author.id} onQuote={handleQuote} />
      
      {!topic.isLocked && (
        <section id="reply-form-section" aria-labelledby="reply-to-topic">
          <h2 id="reply-to-topic" className="text-2xl font-headline text-foreground mb-4">Cevap Yaz</h2>
          <ReplyForm 
            topicId={topic.id} 
            initialQuotedText={quotedTextForReply}
            onReplySubmitted={handleReplySubmitted} 
          />
        </section>
      )}
      {topic.isLocked && (
         <p className="text-center text-muted-foreground p-4 bg-card rounded-lg shadow flex items-center justify-center">
            <Lock className="h-5 w-5 mr-2"/> Bu konu kilitlidir. Yeni cevap yazılamaz.
        </p>
      )}
    </div>
  );
}

// Metadata generation should ideally be separate if using client components extensively for data fetching.
// For this prototype structure, we keep it, but acknowledge it's more for Server Components.
// export async function generateMetadata({ params }: TopicPageProps) {
//   const topic = await getTopicById(params.topicId);
//   if (!topic) {
//     return { title: 'Konu Bulunamadı' }
//   }
//   return {
//     title: `${topic.title} - Nexus Hub`,
//     description: `${topic.title} hakkındaki tartışmayı görüntüleyin. Başlatan: ${topic.author.username}.`,
//   };
// }
// For Client Components, metadata should be exported from the page or layout directly
// or fetched and set dynamically if absolutely necessary, though static export is preferred.
export const metadata = {
  // This is a static fallback. Dynamic metadata here is more complex with client components.
  title: 'Konu Detayları - Nexus Hub', 
  description: 'Nexus Hub üzerindeki bir konuyu görüntüleyin.',
};