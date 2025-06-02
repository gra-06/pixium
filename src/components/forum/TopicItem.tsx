
import Link from 'next/link';
import type { Topic } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, Tag as TagIcon, Pin, Lock, Star } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TopicItemProps {
  topic: Topic;
}

const TopicItem = ({ topic }: TopicItemProps) => {
  const iconColor = topic.isPinned ? 'text-accent' : topic.isLocked ? 'text-destructive' : 'text-primary';
  let StatusIcon = null;
  if (topic.isPinned) StatusIcon = Pin;
  else if (topic.isLocked) StatusIcon = Lock;

  return (
    <Card className={cn(
      "relative group overflow-hidden shadow-md transition-all duration-300 ease-in-out",
      "border-0", // Remove default Card border to let animated div be the border
      topic.isFeatured && "ring-2 ring-offset-2 ring-offset-card ring-yellow-500" // isFeatured uses ring, which is fine
    )}>
      {/* Animated Border Layer - Placed behind CardContent */}
      {!topic.isFeatured && ( // Apply only if not featured, as featured has a ring
        <div
          className={cn(
            "absolute -inset-px rounded-lg", // -inset-px for a 1px border effect. Card itself needs rounded-lg.
            "bg-gradient-to-r from-primary via-accent to-secondary",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "group-hover:animate-background-pan",
            "z-[-1]" // Ensure it's behind the CardContent
          )}
          style={{ backgroundSize: '200% auto' }} // Correct size for the background-pan animation
        />
      )}
      
      <CardContent className={cn(
        "relative bg-card p-2.5 sm:p-3 flex flex-row gap-2.5 sm:gap-3",
        "rounded-lg" // Match Card's rounding. If -inset-px is used, content rounding needs to be slightly less to reveal border.
                     // Let's use rounded-lg on content, and if Card is also rounded-lg, the -inset-px makes the border.
      )}>
        {/* Author Avatar - Left Side */}
        <Link href={`/profile/${topic.author.id}`} className="flex-shrink-0 mt-0.5">
          <Avatar className="h-9 w-9 sm:h-10 sm:w-10 border-2 border-transparent hover:border-primary transition-colors">
            <AvatarImage src={topic.author.avatarUrl || `https://placehold.co/40x40.png`} alt={topic.author.username} data-ai-hint="avatar gaming"/>
            <AvatarFallback>{topic.author.username.substring(0,1).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Link>

        {/* Main Content - Middle */}
        <div className="flex-1 min-w-0 space-y-0.5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <Link href={`/topic/${topic.id}`} className="block min-w-0 group/title">
              <h3 className="font-headline text-sm sm:text-base font-semibold text-foreground group-hover/title:text-primary transition-colors break-words" title={topic.title}>
                {StatusIcon && <StatusIcon className={cn("inline h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 align-middle -mt-0.5", iconColor)} />}
                {topic.title}
              </h3>
            </Link>
            {topic.isFeatured && (
              <Badge variant="outline" className="border-accent text-accent text-xs px-1.5 py-0.5 mt-0.5 sm:mt-0 sm:ml-2 self-start sm:self-center flex-shrink-0">
                <Star className="h-2.5 w-2.5 mr-1" /> Öne Çıkan
              </Badge>
            )}
          </div>

          <div className="text-xs text-muted-foreground">
            <Link href={`/profile/${topic.author.id}`} className="hover:text-accent font-medium text-foreground/90">
              {topic.author.username}
            </Link>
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

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-1">
            {topic.likeCount !== undefined && (
              <div className="flex items-center text-muted-foreground" title="Beğeniler">
                <ThumbsUp className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-0.5 text-primary" /> 
                <span>{topic.likeCount}</span>
              </div>
            )}
            <div className="flex items-center text-muted-foreground" title="Yorumlar">
              <MessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-0.5 text-green-500" />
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
          
          {/* Last Reply Info */}
          {topic.postCount > 0 && topic.lastReplyAuthorUsername && topic.lastReplyAuthorId && topic.lastReplyAuthorAvatarUrl && (
            <div className="mt-1.5 pt-1.5 border-t border-border/20 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link href={`/profile/${topic.lastReplyAuthorId}`} className="flex-shrink-0">
                <Avatar className="h-4 w-4 sm:h-5 sm:w-5">
                  <AvatarImage src={topic.lastReplyAuthorAvatarUrl} alt={topic.lastReplyAuthorUsername} data-ai-hint="avatar gaming"/>
                  <AvatarFallback>{topic.lastReplyAuthorUsername.substring(0,1).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="min-w-0">
                <span className="text-foreground/80">Son cevap</span>
                <Link href={`/profile/${topic.lastReplyAuthorId}`} className="hover:text-accent font-medium text-foreground/90 mx-0.5">
                  @{topic.lastReplyAuthorUsername}
                </Link>
                <span className="text-muted-foreground/80">
                  · {formatDistanceToNow(new Date(topic.lastReplyAt), { addSuffix: true, locale: tr })}
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopicItem;
