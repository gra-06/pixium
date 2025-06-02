
import Link from 'next/link';
import type { Topic } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, Eye, ThumbsUp, Tag as TagIcon, Pin, Lock, Star } from 'lucide-react'; // Renamed Tag to TagIcon
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TopicItemProps {
  topic: Topic;
}

const TopicItem = ({ topic }: TopicItemProps) => {
  const IconComponent = topic.isPinned ? Pin : topic.isLocked ? Lock : MessageSquare;
  const iconColor = topic.isPinned ? 'text-accent' : topic.isLocked ? 'text-destructive' : 'text-primary';

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <Card className={`hover:shadow-md transition-shadow duration-200 ease-in-out bg-card overflow-hidden ${topic.isFeatured ? 'border-2 border-accent/70 shadow-accent/10' : ''}`}>
          <TooltipTrigger asChild>
            <CardContent className="p-4 flex flex-col sm:flex-row items-start justify-between gap-4 cursor-default">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <IconComponent className={`h-7 w-7 ${iconColor} flex-shrink-0 mt-1 sm:mt-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Link href={`/topic/${topic.id}`} className="block min-w-0"> {/* Added min-w-0 */}
                      <h3 className="font-headline text-lg text-foreground hover:text-primary transition-colors truncate" title={topic.title}>
                        {topic.title}
                      </h3>
                    </Link>
                    {topic.isFeatured && (
                      <Badge variant="outline" className="border-accent text-accent text-xs px-1.5 py-0.5 flex-shrink-0"> {/* Added flex-shrink-0 */}
                        <Star className="h-3 w-3 mr-1" /> Öne Çıkan
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center flex-wrap gap-x-2 gap-y-1">
                    <span>Başlatan:</span>
                    <Link href={`/profile/${topic.author.id}`} className="flex items-center gap-1 hover:text-accent">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={topic.author.avatarUrl || 'https://placehold.co/24x24.png'} alt={topic.author.username} data-ai-hint="avatar gaming"/>
                        <AvatarFallback>{topic.author.username.substring(0,1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{topic.author.username}</span>
                    </Link>
                    <span>{formatDistanceToNow(new Date(topic.createdAt), { addSuffix: true, locale: tr })}</span>
                  </div>
                  {topic.tags && topic.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {topic.tags.map(tag => (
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
              </div>

              <div className="
                w-full text-sm text-muted-foreground
                mt-4 pt-4 border-t border-border 
                sm:mt-0 sm:pt-0 sm:border-t-0 
                sm:w-[200px] sm:flex-shrink-0 
                sm:pl-4 sm:border-l sm:border-border 
                flex flex-col space-y-1.5 items-start
              ">
                 <div className="flex items-center gap-1.5" title="Cevaplar">
                  <MessageSquare className="h-4 w-4" />
                  <span>{topic.postCount} Cevap</span>
                </div>
                <div className="flex items-center gap-1.5" title="Görüntülenme">
                  <Eye className="h-4 w-4" />
                  <span>{topic.viewCount} Görüntülenme</span>
                </div>
                <div className="text-xs whitespace-nowrap">
                  <span className="font-medium">Son cevap:</span> {topic.lastReplyAt ? formatDistanceToNow(new Date(topic.lastReplyAt), { addSuffix: true, locale: tr }) : '-'}
                </div>
              </div>
            </CardContent>
          </TooltipTrigger>
          {topic.lastReplySnippet && topic.lastReplyAuthorUsername && topic.postCount > 0 && ( // Changed topic.postCount > 1 to > 0 for snippet
            <TooltipContent side="bottom" align="start" className="bg-popover text-popover-foreground w-80 md:w-96 p-3">
              <p className="text-xs text-muted-foreground mb-1">Son Cevap:</p>
              <p className="text-sm font-semibold text-primary mb-1">{topic.lastReplyAuthorUsername}:</p>
              <p className="text-sm whitespace-normal line-clamp-3">{topic.lastReplySnippet}</p>
            </TooltipContent>
          )}
        </Card>
      </Tooltip>
    </TooltipProvider>
  );
};

export default TopicItem;
