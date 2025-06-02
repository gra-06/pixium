
'use client'; // Convert to client component

import { useState, useEffect } from 'react';
import PostList from '@/components/forum/PostList';
import ReplyForm from '@/components/forum/ReplyForm';
import { getTopicById, getPostsByTopicId, getFlattenedCategoriesForMoveDialog } from '@/lib/placeholder-data';
import type { Topic, Post, Category } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Tag, Lock, Pin, CalendarDays, User, MoveVertical } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import Link from 'next/link';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';


interface TopicPageProps {
  params: { topicId: string };
}

export default function TopicPage({ params }: TopicPageProps) {
  const [topic, setTopic] = useState<Topic | undefined>(undefined);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quotedTextForReply, setQuotedTextForReply] = useState<string>('');
  const currentUser = useCurrentUser();
  const { toast } = useToast();

  const [isMoveTopicDialogOpen, setIsMoveTopicDialogOpen] = useState(false);
  const [allCategories, setAllCategories] = useState<{ id: string; name: string; depth: number }[]>([]);
  const [selectedCategoryForMove, setSelectedCategoryForMove] = useState<string>('');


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
        const fetchedCategories = await getFlattenedCategoriesForMoveDialog();
        setAllCategories(fetchedCategories);

      } catch (error) {
        console.error("Failed to fetch topic data:", error);
        toast({
          title: "Veri Yüklenemedi",
          description: "Konu veya kategori verileri yüklenirken bir hata oluştu.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }
    fetchData();
  }, [params.topicId, toast]);

  const handleQuote = (text: string) => {
    setQuotedTextForReply(text);
    document.getElementById('reply-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReplySubmitted = () => {
    setQuotedTextForReply(''); 
    // Potentially re-fetch posts or optimistically update UI
    // For mock, we can assume posts list updates if a real API call was made.
    // To see immediate effect on mock:
    // const newPost = { id: `post${Math.random()}`, topicId: topic!.id, author: currentUser!, content: "Yeni cevap (mock)", createdAt: new Date().toISOString(), likes:0 };
    // setPosts(prev => [...prev, newPost]);
  };

  const handleMoveTopic = async () => {
    if (!selectedCategoryForMove || selectedCategoryForMove === topic?.categoryId) {
      toast({
        title: "Kategori Seçilmedi veya Aynı Kategori",
        description: "Lütfen farklı bir kategori seçin.",
        variant: "destructive",
      });
      return;
    }
    // Mock API call
    console.log(`Mock: Moving topic ${topic?.id} to category ${selectedCategoryForMove}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    toast({
      title: "Konu Taşındı (Mock)",
      description: `"${topic?.title}" konusu başarıyla yeni kategoriye taşındı.`,
    });
    setIsMoveTopicDialogOpen(false);
    // In a real app, you might want to redirect or update the topic's categoryId state
    if (topic) {
        setTopic({...topic, categoryId: selectedCategoryForMove});
    }
  };

  if (isLoading) {
    return <p className="text-center text-muted-foreground">Yükleniyor...</p>;
  }

  if (!topic) {
    return <p className="text-center text-destructive">Konu bulunamadı.</p>;
  }

  const canManageTopic = currentUser && (currentUser.role === 'admin' || currentUser.role === 'moderator');

  return (
    <div className="space-y-6">
      <header className="p-6 bg-card rounded-lg shadow">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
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
            </div>
            {canManageTopic && (
                 <AlertDialog open={isMoveTopicDialogOpen} onOpenChange={setIsMoveTopicDialogOpen}>
                    <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                            <MoveVertical className="h-4 w-4 mr-2" />
                            Konu Taşı
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Konuyu Taşı: "{topic.title}"</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bu konu için yeni bir kategori seçin.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <Select
                            value={selectedCategoryForMove}
                            onValueChange={setSelectedCategoryForMove}
                        >
                            <SelectTrigger className="w-full mt-2">
                                <SelectValue placeholder="Kategori Seçin" />
                            </SelectTrigger>
                            <SelectContent>
                            {allCategories.filter(cat => cat.id !== topic.categoryId).map(cat => (
                                <SelectItem key={cat.id} value={cat.id} style={{ paddingLeft: `${cat.depth * 1.5 + 1}rem` }}>
                                {cat.name}
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <AlertDialogFooter className="mt-4">
                        <AlertDialogCancel>İptal</AlertDialogCancel>
                        <AlertDialogAction onClick={handleMoveTopic} disabled={!selectedCategoryForMove}>
                            Taşı
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </div>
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

// For Client Components, metadata should be exported from the page or layout directly
// or fetched and set dynamically if absolutely necessary, though static export is preferred.
// The metadata export that was causing the error has been removed.
// Dynamic metadata for client components (if needed for SEO) would typically be handled 
// by having a parent Server Component generate it, or by using a library 
// that updates document.title etc. on the client side after data fetching.
// For this prototype, removing the static export is the direct fix for the error.
    