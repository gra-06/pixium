
'use client';

import type { Post } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquareQuote, AlertTriangle, CheckCircle, Edit, Trash2, FolderKanban, Pin, Lock, Heart, Laugh, Flame, Sparkles, Skull } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { marked } from 'marked';
import React, { useState, useRef } from 'react';
import { Badge as ShadBadge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import UserProfilePopup from '@/components/shared/UserProfilePopup';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';


interface PostItemProps {
  post: Post;
  isOriginalPost?: boolean;
  topicAuthorId: string;
  topicTitle?: string;
  topicTags?: string[];
  onQuote: (text: string) => void;
}

const PostItem = ({ post, isOriginalPost = false, topicAuthorId, topicTitle, topicTags, onQuote }: PostItemProps) => {
  const { toast } = useToast();
  const author = post.author;
  const currentUser = useCurrentUser();

  const [isReactionsPopoverOpen, setIsReactionsPopoverOpen] = useState(false);
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPressTriggeredRef = useRef(false);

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

  const formattedDate = format(new Date(post.createdAt), "dd MMM yyyy, HH:mm", { locale: tr });
  
  const contentMarginClass = isOriginalPost ? "ml-12 sm:ml-14" : "ml-[4.5rem] sm:ml-[5.5rem] group-scope:ml-[5.5rem] sm:group-scope:ml-[6.5rem]";


  const handleMouseDownOnLike = () => {
    isLongPressTriggeredRef.current = false; 
    longPressTimerRef.current = setTimeout(() => {
      setIsReactionsPopoverOpen(true);
      isLongPressTriggeredRef.current = true;
    }, 400); 
  };

  const handleMouseUpOrLeaveOnLike = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleLikeButtonClick = () => {
    if (!isLongPressTriggeredRef.current && !isReactionsPopoverOpen) {
      handleLike(); 
    }
  };

  const handleReactionSelect = (reactionName: string) => {
    setIsReactionsPopoverOpen(false);
    toast({ title: `"${reactionName}" tepkisi verildi (Mock)`, description: "Bu gönderiye tepkiniz kaydedildi." });
  };

  const reactions = [
    { name: 'Beğen', icon: ThumbsUp, color: 'hover:text-blue-500' }, // GG, WP
    { name: 'Efsane', icon: Flame, color: 'hover:text-orange-500' }, // Lit, Fire
    { name: 'Komik', icon: Laugh, color: 'hover:text-yellow-500' }, // LOL
    { name: 'Vay!', icon: Sparkles, color: 'hover:text-purple-500' }, // Wow, Pog
    { name: 'Üzücü', icon: Skull, color: 'hover:text-slate-500' },    // F, RIP, Oof
  ];

  return (
    <div className={cn("relative group-scope")}>
      <div className="absolute top-4 left-6 transform -translate-x-1/2 z-10 h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center bg-background">
        {isOriginalPost ? (
          <div className="h-full w-full rounded-full bg-primary/10 flex items-center justify-center ring-1 ring-primary/30">
            <FolderKanban className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          </div>
        ) : (
          <HoverCard openDelay={200} closeDelay={100}>
            <HoverCardTrigger asChild>
              <Link href={`/profile/${author.id}`}>
                <Avatar className="h-full w-full border-2 border-border hover:border-accent transition-colors">
                  <AvatarImage src={author.avatarUrl || `https://placehold.co/44x44.png`} alt={author.username} data-ai-hint={author.dataAiHint || "avatar user"}/>
                  <AvatarFallback className="text-sm">{author.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
            </HoverCardTrigger>
            <HoverCardContent className="w-72" side="top" align="center">
              <UserProfilePopup user={author} />
            </HoverCardContent>
          </HoverCard>
        )}
      </div>

      <div className={cn(
          "bg-card rounded-lg shadow-sm border border-border/50 overflow-hidden",
          contentMarginClass
      )}>
        <div className="p-3 sm:p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <HoverCard openDelay={200} closeDelay={100}>
                <HoverCardTrigger asChild>
                  <Link href={`/profile/${author.id}`} className="font-semibold text-sm sm:text-base text-foreground hover:text-primary transition-colors">
                    {author.username}
                  </Link>
                </HoverCardTrigger>
                <HoverCardContent className="w-72" side="top" align="start">
                   <UserProfilePopup user={author} />
                </HoverCardContent>
              </HoverCard>
              <p className="text-xs text-muted-foreground">
                {isOriginalPost ? "konuyu başlattı" : "bir cevap yazdı"}
              </p>
              {!isOriginalPost && author.rank && (
                  <p className="text-xs text-accent mt-0.5 font-medium flex items-center">
                      <Pin className="h-3 w-3 mr-1" />
                      {author.rank}
                  </p>
              )}
            </div>
            <p className="text-xs text-muted-foreground whitespace-nowrap ml-2 pt-0.5">{formattedDate}</p>
          </div>

          <div
            className="mt-1.5 text-sm text-foreground/90 prose prose-sm dark:prose-invert max-w-none 
                       prose-p:my-1.5 prose-headings:my-2 prose-blockquote:my-1.5 prose-blockquote:pl-3 prose-blockquote:border-l-primary/50
                       prose-a:text-primary hover:prose-a:text-primary/80
                       prose-strong:text-foreground/95 prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded-sm prose-ul:my-1.5 prose-ol:my-1.5"
            dangerouslySetInnerHTML={{ __html: typeof parsedContent === 'string' ? parsedContent : '' }}
          />

          {isOriginalPost && topicTags && topicTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {topicTags.map(tag => (
                <ShadBadge key={tag} variant="secondary" className="text-xs bg-muted/50 hover:bg-muted/80 border-border/70 px-1.5 py-0.5">
                  {tag}
                </ShadBadge>
              ))}
            </div>
          )}
        </div>
        
        {(post.likes > 0 || !post.isSolution || canMarkAsSolution || canManagePost || (currentUser && currentUser.id !== post.author.id)) && (
          <div className="border-t border-border/50 px-3 sm:px-4 py-2 bg-muted/20">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Popover open={isReactionsPopoverOpen} onOpenChange={setIsReactionsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onMouseDown={handleMouseDownOnLike}
                    onMouseUp={handleMouseUpOrLeaveOnLike}
                    onMouseLeave={handleMouseUpOrLeaveOnLike}
                    onTouchStart={handleMouseDownOnLike}
                    onTouchEnd={handleMouseUpOrLeaveOnLike}
                    onClick={handleLikeButtonClick}
                    className="text-muted-foreground hover:text-primary px-1.5 sm:px-2 py-1 h-auto text-xs"
                  >
                    <ThumbsUp className="h-3.5 w-3.5 mr-1" /> Beğen ({post.likes})
                  </Button>
                </PopoverTrigger>
                <PopoverContent side="top" align="start" className="w-auto p-1 bg-background border-border shadow-lg rounded-full">
                  <div className="flex space-x-0.5">
                    {reactions.map((reaction) => {
                      const Icon = reaction.icon;
                      return (
                        <Button
                          key={reaction.name}
                          variant="ghost"
                          size="icon"
                          className={cn(
                            "p-1 h-7 w-7 sm:h-8 sm:w-8 rounded-full text-muted-foreground transition-transform hover:scale-125",
                            reaction.color
                           )}
                          onClick={() => handleReactionSelect(reaction.name)}
                          title={reaction.name}
                        >
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </Button>
                      );
                    })}
                  </div>
                </PopoverContent>
              </Popover>

              {!post.isSolution && (
                <Button variant="ghost" size="sm" onClick={handleQuoteClick} className="text-muted-foreground hover:text-primary px-1.5 sm:px-2 py-1 h-auto text-xs">
                  <MessageSquareQuote className="h-3.5 w-3.5 mr-1" /> Alıntıla
                </Button>
              )}
              {canMarkAsSolution && (
                <Button variant="outline" size="sm" onClick={handleMarkAsSolution} className="text-green-600 border-green-500/70 hover:bg-green-500/10 hover:text-green-700 px-1.5 sm:px-2 py-1 h-auto text-xs">
                  <CheckCircle className="h-3.5 w-3.5 mr-1" /> Çözüm
                </Button>
              )}
              {canManagePost && !isOriginalPost && ( 
                <Button variant="ghost" size="sm" onClick={() => toast({ title: "Düzenle (Mock)"})} className="text-muted-foreground hover:text-primary px-1.5 sm:px-2 py-1 h-auto text-xs">
                  <Edit className="h-3.5 w-3.5 mr-1" /> Düzenle
                </Button>
              )}
              {currentUser && (currentUser.id !== post.author.id || isOriginalPost) && (
                <Button variant="ghost" size="sm" onClick={handleReport} className="text-muted-foreground hover:text-destructive px-1.5 sm:px-2 py-1 h-auto text-xs ml-auto">
                  <AlertTriangle className="h-3.5 w-3.5 mr-1" /> Bildir
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostItem;
