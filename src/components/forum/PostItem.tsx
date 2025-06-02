
'use client';

import type { Post } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ThumbsUp, MessageSquareQuote, AlertTriangle, CheckCircle, ShieldCheck, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import BadgeDisplay from '@/components/gamification/BadgeDisplay';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { marked } from 'marked';
import React from 'react';


interface PostItemProps {
  post: Post;
  isOriginalPost?: boolean;
  topicAuthorId: string;
  onQuote: (text: string) => void;
}

const PostItem = ({ post, isOriginalPost = false, topicAuthorId, onQuote }: PostItemProps) => {
  const { toast } = useToast();
  const author = post.author;
  const currentUser = useCurrentUser();

  const handleReport = () => {
    const reportDetails = {
      postId: post.id,
      reportedContentCreatorUsername: post.author.username,
      reportedContentCreatorId: post.author.id,
      reporterUsername: currentUser ? currentUser.username : 'Anonymous',
      reporterUserId: currentUser ? currentUser.id : 'N/A',
      reportTimestamp: new Date().toISOString(),
    };

    console.log("İçerik Raporlama Detayları (Prototip):", reportDetails);

    toast({
      title: "İçerik Bildirildi (Prototip)",
      description: `${author.username} kullanıcısının gönderisi incelenmek üzere bildirildi. Detaylar konsola yazdırıldı.`,
      variant: "default",
    });
  };

  const handleLike = () => {
     toast({
      title: "Gönderi Beğenildi (Mock)",
      description: `${author.username} kullanıcısının gönderisini beğendiniz.`,
    });
  };

  const handleMarkAsSolution = () => {
     toast({
      title: "Çözüm Olarak İşaretlendi (Mock)",
      description: `Bu gönderi artık çözüm olarak işaretlendi.`,
    });
  };

  const handleQuoteClick = () => {
    const quoteText = `> **${post.author.username} yazdı:**\n> ${post.content.replace(/\n/g, '\n> ')}\n\n`;
    onQuote(quoteText);
    const replySection = document.getElementById('reply-form-section');
    if (replySection) {
      replySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModerationAction = (action: string) => {
    toast({
      title: `Moderasyon Eylemi (${action})`,
      description: "Bu özellik prototipte aktif değildir.",
      variant: "default",
    });
  };

  const canManagePost = currentUser && (currentUser.role === 'admin' || currentUser.role === 'moderator' || currentUser.id === post.author.id);
  const canModerateGlobally = currentUser && (currentUser.role === 'admin' || currentUser.role === 'moderator');

  const canMarkAsSolution = currentUser &&
                            !isOriginalPost &&
                            !post.isSolution &&
                            (currentUser.id === topicAuthorId || currentUser.role === 'admin' || currentUser.role === 'moderator');

  const parsedContent = React.useMemo(() => {
    if (typeof window !== 'undefined') {
      marked.setOptions({
        gfm: true,
        breaks: true,
      });
      return marked.parse(post.content || '');
    }
    return post.content || '';
  }, [post.content]);

  const roleText = author.role === 'admin' ? 'Yönetici' : author.role === 'moderator' ? 'Moderatör' : 'Üye';

  return (
    <Card id={`post-${post.id}`} className={`bg-card shadow-md ${post.isSolution ? 'border-2 border-green-500' : ''}`}>
      <CardHeader className="flex flex-row items-start justify-between p-4 border-b">
        <div className="flex items-start gap-3">
          <Link href={`/profile/${author.id}`}>
            <Avatar className="h-12 w-12 border-2 border-primary hover:border-accent transition-colors">
              <AvatarImage src={author.avatarUrl || `https://placehold.co/100x100.png`} alt={author.username} data-ai-hint="avatar profile" />
              <AvatarFallback>{author.username.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <Link href={`/profile/${author.id}`}>
              <h4 className="font-headline text-lg text-foreground hover:text-primary transition-colors">{author.username}</h4>
            </Link>
            {author.rank && (
              <p className="text-xs text-accent mt-0.5 font-semibold flex items-center drop-shadow-[0_0_2px_hsl(var(--accent))]">
                <ShieldCheck className="h-3 w-3 mr-1" />
                {author.rank}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-0.5">
              {roleText}
              {author.id === topicAuthorId && !isOriginalPost && <span className="text-accent font-medium ml-1">(Konu Sahibi)</span>}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <PointsDisplay points={author.points} />
              <BadgeDisplay badges={author.badges} />
            </div>
          </div>
        </div>
        <div className="text-right">
           <p className="text-xs text-muted-foreground">
            {isOriginalPost ? 'Gönderildi ' : 'Cevaplandı '}
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: tr })}
          </p>
          {post.updatedAt && (
            <p className="text-xs text-muted-foreground italic">
              Düzenlendi {formatDistanceToNow(new Date(post.updatedAt), { addSuffix: true, locale: tr })}
            </p>
          )}
        </div>
      </CardHeader>
      <CardContent
        className="p-4 prose prose-sm prose-invert max-w-none text-foreground/90
                   prose-headings:text-foreground prose-p:text-foreground/90 prose-strong:text-foreground/95
                   prose-a:text-accent hover:prose-a:text-accent/80 prose-blockquote:border-accent
                   prose-code:text-foreground prose-code:bg-muted prose-code:p-1 prose-code:rounded-sm
                   prose-pre:bg-muted prose-pre:p-3 prose-pre:rounded-md
                   prose-ul:text-foreground/90 prose-ol:text-foreground/90"
        dangerouslySetInnerHTML={{ __html: typeof parsedContent === 'string' ? parsedContent : ''  }}
      >
      </CardContent>
      <CardFooter className="p-4 border-t flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="ghost" size="sm" onClick={handleLike} className="text-muted-foreground hover:text-accent">
            <ThumbsUp className="h-4 w-4 mr-1.5" /> Beğen ({post.likes})
          </Button>
          <Button variant="ghost" size="sm" onClick={handleQuoteClick} className="text-muted-foreground hover:text-accent">
            <MessageSquareQuote className="h-4 w-4 mr-1.5" /> Alıntıla
          </Button>
          {canMarkAsSolution && (
            <Button variant="outline" size="sm" onClick={handleMarkAsSolution} className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-900/30">
              <CheckCircle className="h-4 w-4 mr-1.5" /> Çözüm Olarak İşaretle
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end sm:justify-start">
          {post.isSolution && (
            <span className="text-sm text-green-500 flex items-center font-semibold order-first sm:order-none">
              <CheckCircle className="h-4 w-4 mr-1" /> Çözüm
            </span>
          )}
          {canManagePost && !isOriginalPost && ( // Original post editing/deletion is usually part of topic management
            <Button variant="ghost" size="sm" onClick={() => handleModerationAction('Gönderi Düzenle')} className="text-muted-foreground hover:text-accent">
              <Edit className="h-4 w-4 mr-1.5" /> Düzenle
            </Button>
          )}
          {canModerateGlobally && !isOriginalPost && ( // Moderators can delete replies
            <Button variant="ghost" size="sm" onClick={() => handleModerationAction('Gönderi Sil')} className="text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4 mr-1.5" /> Sil
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleReport} className="text-muted-foreground hover:text-destructive">
            <AlertTriangle className="h-4 w-4 mr-1.5" /> Bildir
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostItem;
