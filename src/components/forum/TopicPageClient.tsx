
'use client';

import { useState, useEffect } from 'react';
import PostList from '@/components/forum/PostList';
import ReplyForm from '@/components/forum/ReplyForm';
import { getTopicById, getPostsByTopicId, getFlattenedCategoriesForMoveDialog } from '@/lib/placeholder-data';
import type { Topic, Post } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Tag, Lock, Pin, CalendarDays, User, MoveVertical, Trash2, Edit2, Star, EyeOff, Twitter, Facebook, Share2 } from 'lucide-react'; // Added Twitter, Facebook, Share2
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
import { Separator } from '@/components/ui/separator'; // Added Separator

interface TopicPageClientProps {
  params: { topicId: string };
}

export default function TopicPageClient({ params }: TopicPageClientProps) {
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

  useEffect(() => {
    setCurrentUrl(window.location.href);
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
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                {topic.isPinned && <Badge variant="outline" className="border-accent text-accent"><Pin className="h-3 w-3 mr-1" /> Sabitlenmiş</Badge>}
                {topic.isLocked && <Badge variant="destructive"><Lock className="h-3 w-3 mr-1" /> Kilitli</Badge>}
                {topic.isFeatured && <Badge variant="outline" className="border-yellow-500 text-yellow-500"><Star className="h-3 w-3 mr-1" /> Öne Çıkan</Badge>}
                {topic.isHidden && <Badge variant="secondary" className="border-gray-500 text-gray-500"><EyeOff className="h-3 w-3 mr-1" /> Gizli</Badge>}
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
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-2 sm:mt-0 self-start sm:self-center">
                    <AlertDialog open={isMoveTopicDialogOpen} onOpenChange={setIsMoveTopicDialogOpen}>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                                <MoveVertical className="h-4 w-4 mr-2" /> Konu Taşı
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
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Düzenle')}>
                        <Edit2 className="h-4 w-4 mr-2" /> Düzenle
                    </Button>
                </div>
            )}
        </div>

        <Separator className="my-4" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Paylaş:</span>
                <Button variant="outline" size="icon" onClick={() => handleSocialShare('twitter')} aria-label="Twitter'da paylaş">
                    <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleSocialShare('facebook')} aria-label="Facebook'ta paylaş">
                    <Facebook className="h-4 w-4" />
                </Button>
                {/* Add more share buttons if needed */}
            </div>

            {canManageTopic && (
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Kilitle/Aç', topic.isLocked)}>
                        <Lock className="h-4 w-4 mr-2" /> {topic.isLocked ? 'Kilidi Aç' : 'Kilitle'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Sabitle/Kaldır', topic.isPinned)}>
                        <Pin className="h-4 w-4 mr-2" /> {topic.isPinned ? 'Sabitlemeyi Kaldır' : 'Sabitle'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Öne Çıkar/Kaldır', topic.isFeatured)}>
                        <Star className="h-4 w-4 mr-2" /> {topic.isFeatured ? 'Öne Çıkarmayı Kaldır' : 'Öne Çıkar'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleTopicModerationAction('Gizle/Göster', topic.isHidden)}>
                        <EyeOff className="h-4 w-4 mr-2" /> {topic.isHidden ? 'Görünür Yap' : 'Gizle'}
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleTopicModerationAction('Konuyu Sil')}>
                        <Trash2 className="h-4 w-4 mr-2" /> Konuyu Sil
                    </Button>
                </div>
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
