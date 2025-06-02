
'use client';

import type { Post } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquareQuote, AlertTriangle, CheckCircle, Edit, Trash2, FolderKanban, Pin, Lock } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import BadgeDisplay from '@/components/gamification/BadgeDisplay';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { marked } from 'marked';
import React from 'react';
import { Badge as ShadBadge } from '@/components/ui/badge'; // Renamed to avoid conflict with Badge type
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

interface PostItemProps {
  post: Post;
  isOriginalPost?: boolean;
  topicAuthorId: string;
  topicTitle?: string; // Pass topic title for the original post
  topicTags?: string[]; // Pass topic tags for the original post
  onQuote: (text: string) => void;
  isLastPost: boolean;
}

const PostItem = ({ post, isOriginalPost = false, topicAuthorId, topicTitle, topicTags, onQuote, isLastPost }: PostItemProps) => {
  const { toast } = useToast();
  const author = post.author;
  const currentUser = useCurrentUser();

  const handleReport = () => {
    toast({ title: "İçerik Bildirildi (Mock)", description: `${author.username} kullanıcısının gönderisi incelenmek üzere bildirildi.` });
  };

  const handleLike = () => {
    toast({ title: "Gönderi Beğenildi (Mock)", description: `${author.username} kullanıcısının gönderisini beğendiniz.` });
  };

  const handleMarkAsSolution = () => {
    toast({ title: "Çözüm Olarak İşaretlendi (Mock)" });
  };

  const handleQuoteClick = () => {
    const quoteText = `> **${post.author.username} yazdı:**\n> ${post.content.replace(/\n/g, '\n> ')}\n\n`;
    onQuote(quoteText);
    document.getElementById('reply-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const parsedContent = React.useMemo(() => {
    if (typeof window !== 'undefined') {
      marked.setOptions({ gfm: true, breaks: true });
      return marked.parse(post.content || '');
    }
    return post.content || '';
  }, [post.content]);

  const canManagePost = currentUser && (currentUser.role === 'admin' || currentUser.role === 'moderator' || currentUser.id === post.author.id);
  const canMarkAsSolution = currentUser && !isOriginalPost && !post.isSolution && (currentUser.id === topicAuthorId || currentUser.role === 'admin' || currentUser.role === 'moderator');

  const formattedDate = format(new Date(post.createdAt), "dd,MMM yyyy - HH:mm", { locale: tr });

  return (
    <div className="flex space-x-3 sm:space-x-4 relative">
      {/* Timeline vertical line part - handled by PostList for connections */}
      {/* Timeline Node (Avatar/Icon) */}
      <div className="flex-shrink-0 z-10">
        {isOriginalPost ? (
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center ring-2 ring-primary/50">
            <FolderKanban className="h-5 w-5 text-primary" />
          </div>
        ) : (
          <Link href={`/profile/${author.id}`}>
            <Avatar className="h-10 w-10 border-2 border-transparent hover:border-accent transition-colors">
              <AvatarImage src={author.avatarUrl || `https://placehold.co/40x40.png`} alt={author.username} data-ai-hint={author.dataAiHint || "avatar user"} />
              <AvatarFallback>{author.username.substring(0, 1).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>
        )}
      </div>

      {/* Content Part */}
      <div className="flex-1 min-w-0 pb-6"> {/* pb-6 for spacing, adjust as needed */}
        <div className="flex justify-between items-baseline">
          <p className="text-sm">
            {isOriginalPost ? (
              <span className="font-semibold text-lg text-foreground">{topicTitle}</span>
            ) : (
              <>
                <Link href={`/profile/${author.id}`} className="font-semibold text-foreground hover:text-primary transition-colors">
                  {author.username}
                </Link>
                <span className="text-muted-foreground"> bir cevap yazdı</span>
              </>
            )}
          </p>
          <p className="text-xs text-muted-foreground whitespace-nowrap ml-2">{formattedDate}</p>
        </div>

        {isOriginalPost && author && (
          <p className="text-xs text-muted-foreground mb-1.5">
            <Link href={`/profile/${author.id}`} className="hover:text-primary">@{author.username}</Link> tarafından
          </p>
        )}
        {!isOriginalPost && author.rank && (
            <p className="text-xs text-accent mt-0.5 font-medium flex items-center">
                <Pin className="h-3 w-3 mr-1" /> {/* Placeholder, can be rank specific */}
                {author.rank}
            </p>
        )}


        <div
          className="mt-1.5 text-sm text-foreground/90 prose prose-sm dark:prose-invert max-w-none 
                     prose-p:my-1 prose-headings:my-2 prose-blockquote:my-1
                     prose-a:text-primary hover:prose-a:text-primary/80
                     prose-strong:text-foreground/95 prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded-sm"
          dangerouslySetInnerHTML={{ __html: typeof parsedContent === 'string' ? parsedContent : '' }}
        />

        {isOriginalPost && topicTags && topicTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {topicTags.map(tag => (
              <ShadBadge key={tag} variant="secondary" className="text-xs bg-muted/50 hover:bg-muted/80 border-border">
                {tag}
              </ShadBadge>
            ))}
          </div>
        )}

        {/* Action Buttons - simplified for now */}
        <div className="mt-3 flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={handleLike} className="text-muted-foreground hover:text-primary px-2 py-1 h-auto text-xs">
            <ThumbsUp className="h-3.5 w-3.5 mr-1" /> Beğen ({post.likes})
          </Button>
          {!post.isSolution && ( // Only show quote if not a solution already (or some other logic)
            <Button variant="ghost" size="sm" onClick={handleQuoteClick} className="text-muted-foreground hover:text-primary px-2 py-1 h-auto text-xs">
              <MessageSquareQuote className="h-3.5 w-3.5 mr-1" /> Alıntıla
            </Button>
          )}
          {canMarkAsSolution && (
            <Button variant="outline" size="sm" onClick={handleMarkAsSolution} className="text-green-600 border-green-600 hover:bg-green-500/10 hover:text-green-700 px-2 py-1 h-auto text-xs">
              <CheckCircle className="h-3.5 w-3.5 mr-1" /> Çözüm
            </Button>
          )}
          {canManagePost && !isOriginalPost && (
            <Button variant="ghost" size="sm" onClick={() => toast({ title: "Düzenle (Mock)"})} className="text-muted-foreground hover:text-primary px-2 py-1 h-auto text-xs">
              <Edit className="h-3.5 w-3.5 mr-1" /> Düzenle
            </Button>
          )}
          {currentUser && (currentUser.id !== post.author.id || isOriginalPost) && ( // User can report others' posts, or the OP if they are not the author
            <Button variant="ghost" size="sm" onClick={handleReport} className="text-muted-foreground hover:text-destructive px-2 py-1 h-auto text-xs">
              <AlertTriangle className="h-3.5 w-3.5 mr-1" /> Bildir
            </Button>
          )}
        </div>
         {!isLastPost && <Separator className="mt-6 -ml-14 sm:-ml-16" />} {/* Adjust negative margin based on avatar + spacing */}
      </div>
    </div>
  );
};

export default PostItem;
