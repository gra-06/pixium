
import Link from 'next/link';
import type { Topic, User } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, Tag as TagIcon, Pin, Lock, Star } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import UserProfilePopup from '@/components/shared/UserProfilePopup';

interface TopicItemProps {
  topic: Topic;
}

const TopicItem = ({ topic }: TopicItemProps) => {
  const iconColor = topic.isPinned ? 'text-accent' : topic.isLocked ? 'text-destructive' : 'text-primary';
  let StatusIcon = null;
  if (topic.isPinned) StatusIcon = Pin;
  else if (topic.isLocked) StatusIcon = Lock;

  const lastReplyAuthorUserObject: User | undefined = topic.lastReplyAuthorId
    ? {
        id: topic.lastReplyAuthorId,
        username: topic.lastReplyAuthorUsername || 'Bilinmeyen Kullanıcı',
        avatarUrl: topic.lastReplyAuthorAvatarUrl,
        coverImageUrl: 'https://placehold.co/288x80.png', 
        dataAiHint: 'user avatar', 
        coverDataAiHint: 'abstract banner', 
        description: 'Kullanıcı açıklaması yüklenemedi.', 
        points: 0, 
        badges: [], 
        role: 'user', 
        rank: 'Üye', 
        createdAt: topic.lastReplyAt || new Date().toISOString(), 
        isVip: false,
      }
    : undefined;

  return (
    <Card className={cn(
      "relative group overflow-hidden shadow-md transition-all duration-300 ease-in-out transform-gpu",
      "group-hover:shadow-xl group-hover:-translate-y-1",
      "border-0", // Removing default border
      topic.isFeatured && "ring-2 ring-offset-2 ring-offset-card ring-yellow-500"
    )}>
      {/* Animated gradient border for non-featured items on hover */}
      {!topic.isFeatured && (
        <div
          className={cn(
            "absolute -inset-px rounded-lg", // Slightly larger to act as border
            "bg-gradient-to-r from-primary via-accent to-secondary",
            "bg-[size:200%_auto]", // For gradient animation
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "group-hover:animate-background-pan", // Keyframes for panning
            "z-[-1]" // Behind the card content
          )}
        />
      )}

      <CardContent className={cn(
        "relative bg-card p-2.5 sm:p-3 flex flex-row gap-2.5 sm:gap-3",
        "rounded-lg" // Ensure content corners are rounded to match potential outer border
      )}>
        <HoverCard openDelay={200} closeDelay={100}>
          <HoverCardTrigger asChild>
            <Link href={`/profile/${topic.author.id}`} className="flex-shrink-0 mt-0.5">
              <Avatar className="h-9 w-9 sm:h-10 sm:w-10 border-2 border-transparent hover:border-primary transition-colors">
                <AvatarImage src={topic.author.avatarUrl || `https://placehold.co/40x40.png`} alt={topic.author.username} data-ai-hint="avatar gaming"/>
                <AvatarFallback>{topic.author.username.substring(0,1).toUpperCase()}</AvatarFallback>
              </Avatar>
            </Link>
          </HoverCardTrigger>
          <HoverCardContent className="w-72" side="top" align="start">
            <UserProfilePopup user={topic.author} />
          </HoverCardContent>
        </HoverCard>

        <div className="flex-1 min-w-0 space-y-0.5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <Link href={`/topic/${topic.id}`} className="block min-w-0 group/title">
              <h3 className="font-headline text-sm sm:text-base font-semibold text-foreground group-hover/title:text-primary transition-colors break-words" title={topic.title}>
                {StatusIcon && <StatusIcon className={cn("inline h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 align-middle -mt-0.5", iconColor)} />}
                {topic.isFeatured && <Star className="inline h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 align-middle -mt-0.5 text-yellow-500" />}
                {topic.title}
              </h3>
            </Link>
            {topic.isFeatured && (
              <Badge variant="outline" className="border-accent text-accent text-xs px-1.5 py-0.5 mt-0.5 sm:mt-0 sm:ml-2 self-start sm:self-center flex-shrink-0 hidden sm:flex">
                <Star className="h-2.5 w-2.5 mr-1" /> Öne Çıkan
              </Badge>
            )}
          </div>

          <div className="text-xs text-muted-foreground">
            <HoverCard openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <Link href={`/profile/${topic.author.id}`} className="hover:text-accent font-medium text-foreground/90">
                  {topic.author.username}
                </Link>
              </HoverCardTrigger>
              <HoverCardContent className="w-72" side="top" align="start">
                <UserProfilePopup user={topic.author} />
              </HoverCardContent>
            </HoverCard>
            <span className="mx-1">·</span>
            <span>{formatDistanceToNow(new Date(topic.createdAt), { addSuffix: true, locale: tr })}</span>
          </div>

          {topic.firstPostSnippet && (
            <Link href={`/topic/${topic.id}`} className="block">
              <p className="text-xs text-foreground/80 line-clamp-1 sm:line-clamp-2 break-words">
                {topic.firstPostSnippet}
              </p>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mt-1.5">
            {topic.likeCount !== undefined && (
              <div className="flex items-center text-muted-foreground" title="Beğeniler">
                <ThumbsUp className="h-3.5 w-3.5 mr-0.5 text-blue-500" />
                <span>{topic.likeCount}</span>
              </div>
            )}
            <div className="flex items-center text-muted-foreground" title="Yorumlar">
              <MessageSquare className="h-3.5 w-3.5 mr-0.5 text-green-500" />
              <span>{topic.postCount}</span>
            </div>
            {topic.tags && topic.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 items-center">
                {topic.tags.slice(0, 2).map(tag => (
                  <Link href={`/search?tag=${encodeURIComponent(tag)}`} key={tag} legacyBehavior>
                    <a className="inline-block">
                      <Badge
                        variant="secondary"
                        className="text-xs px-1.5 py-0.5 bg-muted hover:bg-accent/20 hover:text-accent transition-colors cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`"${tag}" etiketiyle arama yap`}
                      >
                        <TagIcon className="h-2.5 w-2.5 mr-0.5"/> {tag}
                      </Badge>
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {topic.postCount > 0 && topic.lastReplyAuthorUsername && topic.lastReplyAuthorId && lastReplyAuthorUserObject && (
            <div className="mt-2 pt-2 border-t border-border/30 ">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                 <HoverCard openDelay={200} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <Link href={`/profile/${topic.lastReplyAuthorId}`} className="flex-shrink-0">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={topic.lastReplyAuthorAvatarUrl || `https://placehold.co/20x20.png`} alt={topic.lastReplyAuthorUsername} data-ai-hint="avatar gaming"/>
                        <AvatarFallback>{topic.lastReplyAuthorUsername.substring(0,1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Link>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-72" side="top" align="start">
                    <UserProfilePopup user={lastReplyAuthorUserObject} />
                  </HoverCardContent>
                </HoverCard>
                <div className="min-w-0">
                  <span className="text-foreground/80">Son cevap</span>
                   <HoverCard openDelay={200} closeDelay={100}>
                    <HoverCardTrigger asChild>
                      <Link href={`/profile/${topic.lastReplyAuthorId}`} className="hover:text-accent font-medium text-foreground/90 mx-0.5">
                        @{topic.lastReplyAuthorUsername}
                      </Link>
                    </HoverCardTrigger>
                     <HoverCardContent className="w-72" side="top" align="start">
                      <UserProfilePopup user={lastReplyAuthorUserObject} />
                    </HoverCardContent>
                  </HoverCard>
                  <span className="text-muted-foreground/80">
                    · {formatDistanceToNow(new Date(topic.lastReplyAt), { addSuffix: true, locale: tr })}
                  </span>
                </div>
              </div>
              {topic.lastReplySnippet && (
                <p className="mt-1 text-xs text-foreground/70 line-clamp-1 break-words pl-6"> {/* Indent to align with username */}
                  {topic.lastReplySnippet}
                </p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopicItem;
