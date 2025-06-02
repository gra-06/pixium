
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
      "bg-card shadow-md hover:shadow-lg hover:shadow-accent/20 hover:border-accent/50 border border-border/30 transition-all duration-300 ease-in-out",
      topic.isFeatured && "border-2 border-accent shadow-accent/25"
    )}>
      <CardContent className="p-3 flex flex-row gap-3"> {/* Reduced padding and gap */}
        {/* Author Avatar - Left Side */}
        <Link href={`/profile/${topic.author.id}`} className="flex-shrink-0 mt-0.5"> {/* Adjusted mt */}
          <Avatar className="h-10 w-10 border-2 border-transparent hover:border-primary transition-colors"> {/* Reduced avatar size */}
            <AvatarImage src={topic.author.avatarUrl || `https://placehold.co/40x40.png`} alt={topic.author.username} data-ai-hint="avatar gaming"/>
            <AvatarFallback>{topic.author.username.substring(0,1).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Link>

        {/* Main Content - Middle */}
        <div className="flex-1 min-w-0 space-y-1"> {/* Reduced space-y */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <Link href={`/topic/${topic.id}`} className="block min-w-0 group">
              <h3 className="font-headline text-md font-semibold text-foreground group-hover:text-primary transition-colors break-words" title={topic.title}> {/* Reduced font size */}
                {StatusIcon && <StatusIcon className={cn("inline h-3.5 w-3.5 mr-1 align-middle -mt-0.5", iconColor)} />} {/* Reduced icon size */}
                {topic.title}
              </h3>
            </Link>
            {topic.isFeatured && (
              <Badge variant="outline" className="border-accent text-accent text-xs px-1.5 py-0.5 mt-0.5 sm:mt-0 sm:ml-2 self-start sm:self-center flex-shrink-0">
                <Star className="h-2.5 w-2.5 mr-1" /> Öne Çıkan {/* Reduced icon size */}
              </Badge>
            )}
          </div>

          <div className="text-xs text-muted-foreground"> {/* Kept text-xs, reduced margin from mb-2 */}
            <Link href={`/profile/${topic.author.id}`} className="hover:text-accent font-medium text-foreground/90">
              {topic.author.username}
            </Link>
            <span className="mx-1">·</span>
            <span>{formatDistanceToNow(new Date(topic.createdAt), { addSuffix: true, locale: tr })}</span>
          </div>

          {topic.firstPostSnippet && (
            <Link href={`/topic/${topic.id}`} className="block">
              <p className="text-xs text-foreground/80 line-clamp-2 break-words"> {/* Reduced font size and mb from mb-1.5*/}
                {topic.firstPostSnippet}
              </p>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mt-1.5"> {/* Reduced gap, text size, and mt */}
            {topic.likeCount !== undefined && (
              <div className="flex items-center text-muted-foreground" title="Beğeniler">
                <ThumbsUp className="h-3.5 w-3.5 mr-0.5 text-blue-500" /> {/* Reduced icon size and mr */}
                <span>{topic.likeCount}</span>
              </div>
            )}
            <div className="flex items-center text-muted-foreground" title="Yorumlar">
              <MessageSquare className="h-3.5 w-3.5 mr-0.5 text-green-500" /> {/* Reduced icon size and mr */}
              <span>{topic.postCount}</span>
            </div>
            {topic.tags && topic.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 items-center">
                {topic.tags.slice(0, 2).map(tag => ( // Show fewer tags for compactness
                  <Link href={`/search?tag=${encodeURIComponent(tag)}`} key={tag} legacyBehavior>
                    <a className="inline-block">
                      <Badge 
                        variant="secondary" 
                        className="text-xs px-1.5 py-0.5 bg-muted hover:bg-accent/20 hover:text-accent transition-colors cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`"${tag}" etiketiyle arama yap`}
                      >
                        <TagIcon className="h-2.5 w-2.5 mr-0.5"/> {tag} {/* Reduced icon size */}
                      </Badge>
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          {/* Last Reply Info */}
          {topic.postCount > 0 && topic.lastReplyAuthorUsername && topic.lastReplyAuthorId && (
            <div className="mt-2 pt-2 border-t border-border/30 flex items-center gap-1.5 text-xs text-muted-foreground"> {/* Reduced mt, pt, gap */}
              <Link href={`/profile/${topic.lastReplyAuthorId}`} className="flex-shrink-0">
                <Avatar className="h-5 w-5"> {/* Reduced avatar size */}
                  <AvatarImage src={topic.lastReplyAuthorAvatarUrl || `https://placehold.co/20x20.png`} alt={topic.lastReplyAuthorUsername} data-ai-hint="avatar gaming"/>
                  <AvatarFallback>{topic.lastReplyAuthorUsername.substring(0,1).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="min-w-0">
                <span className="text-foreground/80">Son cevap</span>
                <Link href={`/profile/${topic.lastReplyAuthorId}`} className="hover:text-accent font-medium text-foreground/90 mx-0.5"> {/* Reduced mx */}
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
