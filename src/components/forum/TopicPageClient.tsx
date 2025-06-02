
'use client';

import { useState, useEffect, useCallback } from 'react';
import PostList from '@/components/forum/PostList';
import ReplyForm from '@/components/forum/ReplyForm';
import { getTopicById, getPostsByTopicId, getFlattenedCategoriesForMoveDialog } from '@/lib/placeholder-data';
import type { Topic, Post } from '@/types';
import { Badge as ShadBadge } from '@/components/ui/badge'; // Renamed to avoid conflict
import { Tag, Lock, Pin, CalendarDays, User, MoveVertical, Trash2, Edit2, Star, EyeOff, Twitter, Facebook, Share2, FolderKanban, MessageSquareText } from 'lucide-react';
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
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

interface TopicPageClientProps {
  topicId: string; // topicId'yi doğrudan prop olarak alıyoruz
}

export default function TopicPageClient({ topicId }: TopicPageClientProps) {
  const [topic, setTopic] = useState<Topic | undefined>(undefined);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quotedTextForReply, setQuotedTextForReply] = useState<string>('');
  const currentUser = useCurrentUser();
  const { toast } = useToast();

  const [isMoveTopicDialogOpen, setIsMoveTopicDialogOpen] = useState(false);
  const [allCategories, setAllCategories] = useState<{ id: string; name: string; depth: number }[]>([]);
  const [selectedCategoryForMove, setSelectedCategoryForMove] = useState<string>('');
  const [currentUrl, setCurrentUrl] = useState('');

  const fetchData = useCallback(async (currentTopicId: string) => {
    console.log(`[DEBUG TopicPageClient fetchData] Attempting to fetch topic with ID: ${currentTopicId}`);
    setIsLoading(true);
    try {
      const topicData = await getTopicById(currentTopicId);
      console.log(`[DEBUG TopicPageClient fetchData] Topic data received: `, topicData ? JSON.stringify(topicData) : 'undefined');

      if (!topicData) {
        console.error(`[DEBUG TopicPageClient fetchData] getTopicById returned undefined for ID: ${currentTopicId}`);
        toast({
          title: "Veri Yükleme Hatası (İstemci)",
          description: `Konu verisi (ID: ${currentTopicId}) bulunamadı. Lütfen placeholder-data.ts dosyasını kontrol edin.`,
          variant: "destructive",
          duration: 10000,
        });
        setTopic(undefined);
        setPosts([]);
        setIsLoading(false);
        return;
      }
      setTopic(topicData);

      const postsData = await getPostsByTopicId(topicData.id);
      setPosts(postsData);
      
      const fetchedCategories = await getFlattenedCategoriesForMoveDialog();
      setAllCategories(fetchedCategories);

    } catch (error) {
      console.error("Konu verileri çekilirken hata:", error);
      toast({
        title: "Veri Yüklenemedi",
        description: "Konu veya kategori verileri yüklenirken bir hata oluştu.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  }, [toast]); // toast bağımlılığını koruyoruz, fetchData içinde kullanılıyor.

  useEffect(() => {
    console.log(`[DEBUG TopicPageClient useEffect] Running with direct topicId prop: ${topicId}`);

    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }

    // Doğrudan gelen topicId prop'unu kontrol ediyoruz
    if (topicId && typeof topicId === 'string' && topicId.trim() !== '') {
      console.log(`[DEBUG TopicPageClient useEffect] Condition PASSED for direct topicId. Calling fetchData with: ${topicId}`);
      fetchData(topicId);
    } else {
      console.warn(`[DEBUG TopicPageClient useEffect] Condition FAILED for direct topicId. Received: '${topicId}'.`);
      toast({
        title: "Geçersiz Konu Erişimi (Direct Prop)",
        description: "Konu ID'si (direct prop) bulunamadığından içerik yüklenemiyor. Lütfen geçerli bir konu bağlantısı kullanın.",
        variant: "destructive",
      });
      setIsLoading(false);
      setTopic(undefined);
      setPosts([]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, fetchData]); // fetchData'yı da bağımlılıklara ekledik, çünkü useCallback ile tanımlı.

  const handleQuote = (text: string) => {
    setQuotedTextForReply(text);
    document.getElementById('reply-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReplySubmitted = async () => {
    setQuotedTextForReply('');
    if (topic) {
      setIsLoading(true); 
      const postsData = await getPostsByTopicId(topic.id);
      setPosts(postsData);
      setIsLoading(false);
    }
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
    console.log(`Mock: Konu ${topic?.id} kategori ${selectedCategoryForMove}'e taşınıyor`);
    await new Promise(resolve => setTimeout(resolve, 500));
    toast({
      title: "Konu Taşındı (Mock)",
      description: `"${topic?.title}" konusu başarıyla yeni kategoriye taşındı.`,
    });
    setIsMoveTopicDialogOpen(false);
    if (topic) {
        setTopic({...topic, categoryId: selectedCategoryForMove});
    }
  };

  const handleTopicModerationAction = (action: string, currentStatus?: boolean) => {
    let actionText = action;
    if (action === "Kilitle/Aç") actionText = currentStatus ? "Kilidi Aç" : "Kilitle";
    if (action === "Sabitle/Kaldır") actionText = currentStatus ? "Sabitlemeyi Kaldır" : "Sabitle";
    if (action === "Gizle/Göster") actionText = currentStatus ? "Görünür Yap" : "Gizle";
    if (action === "Öne Çıkar/Kaldır") actionText = currentStatus ? "Öne Çıkarmayı Kaldır" : "Öne Çıkar";

    toast({
      title: `Konu Moderasyon Eylemi (${actionText})`,
      description: "Bu özellik prototipte aktif değildir.",
      variant: "default",
    });
  };

  const handleSocialShare = (platform: 'twitter' | 'facebook') => {
    if (!topic) return;
    const encodedTitle = encodeURIComponent(topic.title);
    const encodedUrl = encodeURIComponent(currentUrl);
    let shareUrl = '';

    if (platform === 'twitter') {
      shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  };


  if (isLoading && !topic) { 
    return (
      <div className="space-y-6">
        <div className="p-4 sm:p-6 bg-card rounded-lg shadow-md">
          <Skeleton className="h-8 w-3/4 mb-3" />
          <Skeleton className="h-4 w-1/2 mb-1" />
          <Skeleton className="h-4 w-1/3 mb-3" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex space-x-4 p-4 bg-card rounded-lg shadow-md">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!isLoading && !topic) {
    // Bu blok, fetchData'dan sonra topic hala undefined ise veya ilk kontrolde topicId geçersizse tetiklenir.
    // Toast mesajı zaten useEffect içinde gösteriliyor eğer topicId baştan geçersizse.
    // Eğer fetchData sonrası topic bulunamazsa, oradaki toast daha spesifik olacaktır.
    return <p className="text-center text-destructive py-10">Konu yüklenemedi. Lütfen bağlantıyı kontrol edin veya daha sonra tekrar deneyin.</p>;
  }
  
  if (topic && (!topic.author || typeof topic.author.id === 'undefined')) {
    console.error("[TopicPageClient] Invalid topic data after load: topic.author or topic.author.id is missing.", topic);
    return <p className="text-center text-destructive py-10">Konu verileri eksik veya hatalı. Yazar bilgisi bulunamıyor.</p>;
  }
  
  const canManageTopic = currentUser && (currentUser.role === 'admin' || currentUser.role === 'moderator');

  return (
    <div className="space-y-6">
      <header className="p-4 sm:p-6 bg-card rounded-lg shadow-md">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
            <h1 className="text-2xl sm:text-3xl font-headline text-primary">{topic!.title}</h1>
            {canManageTopic && (
                <div className="flex flex-wrap gap-2 items-center self-start sm:self-center">
                    <AlertDialog open={isMoveTopicDialogOpen} onOpenChange={setIsMoveTopicDialogOpen}>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm" className="text-xs">
                                <MoveVertical className="h-3.5 w-3.5 mr-1.5" /> Taşı
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Konuyu Taşı: "{topic!.title}"</AlertDialogTitle>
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
                                {allCategories.filter(cat => cat.id !== topic!.categoryId).map(cat => (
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
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Düzenle')} className="text-xs">
                        <Edit2 className="h-3.5 w-3.5 mr-1.5" /> Düzenle
                    </Button>
                </div>
            )}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted-foreground items-center mb-3">
            {topic!.isPinned && <ShadBadge variant="outline" className="border-accent text-accent"><Pin className="h-3 w-3 mr-1" /> Sabitlenmiş</ShadBadge>}
            {topic!.isLocked && <ShadBadge variant="destructive"><Lock className="h-3 w-3 mr-1" /> Kilitli</ShadBadge>}
            {topic!.isFeatured && <ShadBadge variant="outline" className="border-yellow-500 text-yellow-500"><Star className="h-3 w-3 mr-1" /> Öne Çıkan</ShadBadge>}
            {topic!.isHidden && <ShadBadge variant="secondary" className="border-gray-500 text-gray-500"><EyeOff className="h-3 w-3 mr-1" /> Gizli</ShadBadge>}
        </div>
        
      </header>

      <PostList
        posts={posts}
        topicAuthorId={topic!.author.id}
        topicTitle={topic!.title} 
        topicTags={topic!.tags}   
        onQuote={handleQuote}
      />

      {!topic!.isLocked && (
        <section id="reply-form-section" aria-labelledby="reply-to-topic" className="mt-8">
          <ReplyForm
            topicId={topic!.id}
            initialQuotedText={quotedTextForReply}
            onReplySubmitted={handleReplySubmitted}
          />
        </section>
      )}
      {topic!.isLocked && (
         <div className="text-center text-muted-foreground p-6 bg-card rounded-lg shadow flex items-center justify-center mt-8">
            <Lock className="h-5 w-5 mr-2"/> Bu konu kilitlidir. Yeni cevap yazılamaz.
        </div>
      )}
    </div>
  );
}
