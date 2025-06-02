
import Link from 'next/link';
import type { Topic } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, Tag as TagIcon, Pin, Lock, Star, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TopicItemProps {
  topic: Topic;
}

const TopicItem = ({ topic }: TopicItemProps) => {
  const iconColor = topic.isPinned ? 'text-accent' : topic.isLocked ? 'text-destructive' : 'text-primary';

  // Determine which icon to show based on topic status
  let StatusIcon = null;
  if (topic.isPinned) StatusIcon = Pin;
  else if (topic.isLocked) StatusIcon = Lock;

  return (
    <Card className={cn(
      "bg-card shadow-sm hover:shadow-md transition-shadow duration-200 ease-in-out",
      topic.isFeatured && "border-2 border-accent/50 shadow-accent/10"
    )}>
      <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
        {/* Author Avatar - Left Side */}
        <Link href={`/profile/${topic.author.id}`} className="flex-shrink-0 mt-1 sm:mt-0">
          <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-transparent hover:border-primary transition-colors">
            <AvatarImage src={topic.author.avatarUrl || `https://placehold.co/48x48.png`} alt={topic.author.username} data-ai-hint="avatar gaming"/>
            <AvatarFallback>{topic.author.username.substring(0,1).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Link>

        {/* Main Content - Middle */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-1">
            <Link href={`/topic/${topic.id}`} className="block min-w-0 group">
              <h3 className="font-headline text-lg text-foreground group-hover:text-primary transition-colors break-words" title={topic.title}>
                {StatusIcon && <StatusIcon className={cn("inline h-4 w-4 mr-1.5 align-middle -mt-0.5", iconColor)} />}
                {topic.title}
              </h3>
            </Link>
            {topic.isFeatured && (
              <Badge variant="outline" className="border-accent text-accent text-xs px-1.5 py-0.5 mt-1 sm:mt-0 sm:ml-2 self-start sm:self-center flex-shrink-0">
                <Star className="h-3 w-3 mr-1" /> Öne Çıkan
              </Badge>
            )}
          </div>

          <div className="text-xs text-muted-foreground mb-2">
            <Link href={`/profile/${topic.author.id}`} className="hover:text-accent font-medium text-foreground/90">
              {topic.author.username}
            </Link>
            <span className="mx-1">·</span>
            <span>{formatDistanceToNow(new Date(topic.createdAt), { addSuffix: true, locale: tr })}</span>
          </div>

          {topic.firstPostSnippet && (
            <Link href={`/topic/${topic.id}`} className="block">
              <p className="text-sm text-foreground/80 line-clamp-2 mb-2 break-words">
                {topic.firstPostSnippet}
              </p>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm mt-2">
            {topic.likeCount !== undefined && (
              <div className="flex items-center text-muted-foreground" title="Beğeniler">
                <ThumbsUp className="h-4 w-4 mr-1 text-blue-500" />
                <span>{topic.likeCount}</span>
              </div>
            )}
            <div className="flex items-center text-muted-foreground" title="Yorumlar">
              <MessageSquare className="h-4 w-4 mr-1 text-green-500" />
              <span>{topic.postCount}</span>
            </div>
            {topic.tags && topic.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 items-center">
                {topic.tags.slice(0, 3).map(tag => (
                  <Link href={`/search?tag=${encodeURIComponent(tag)}`} key={tag} legacyBehavior>
                    <a className="inline-block">
                      <Badge 
                        variant="secondary" 
                        className="text-xs px-1.5 py-0.5 bg-muted hover:bg-accent/20 hover:text-accent transition-colors cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`"${tag}" etiketiyle arama yap`}
                      >
                        <TagIcon className="h-3 w-3 mr-1"/> {tag}
                      </Badge>
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          {/* Last Reply Info - Moved to bottom of main content */}
          {topic.postCount > 0 && topic.lastReplyAuthorUsername && topic.lastReplyAuthorId && (
            <div className="mt-3 pt-3 border-t border-border/40 flex items-start gap-2 text-xs text-muted-foreground">
              <Link href={`/profile/${topic.lastReplyAuthorId}`} className="flex-shrink-0">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={topic.lastReplyAuthorAvatarUrl || `https://placehold.co/24x24.png`} alt={topic.lastReplyAuthorUsername} data-ai-hint="avatar gaming"/>
                  <AvatarFallback>{topic.lastReplyAuthorUsername.substring(0,1).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="min-w-0">
                <span className="text-foreground/80">Son cevap</span>
                <Link href={`/profile/${topic.lastReplyAuthorId}`} className="hover:text-accent font-medium text-foreground/90 mx-1">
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
