'use client';

import type { Post, User as UserType } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ThumbsUp, MessageSquareQuote, AlertTriangle, CheckCircle, Award, UserCircle } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import BadgeDisplay from '@/components/gamification/BadgeDisplay';

interface PostItemProps {
  post: Post;
  isOriginalPost?: boolean;
  topicAuthorId: string;
}

const PostItem = ({ post, isOriginalPost = false, topicAuthorId }: PostItemProps) => {
  const { toast } = useToast();
  const author = post.author;

  const handleReport = () => {
    toast({
      title: "Content Reported (Mock)",
      description: `Post by ${author.username} has been reported for review.`,
      variant: "default",
    });
  };

  const handleLike = () => {
     toast({
      title: "Post Liked (Mock)",
      description: `You liked ${author.username}'s post.`,
    });
  };
  
  const handleMarkAsSolution = () => {
     toast({
      title: "Marked as Solution (Mock)",
      description: `This post is now marked as the solution.`,
    });
  };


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
            <p className="text-xs text-muted-foreground">
              {author.role === 'admin' ? 'Administrator' : author.role === 'moderator' ? 'Moderator' : 'Member'}
              {author.id === topicAuthorId && !isOriginalPost && <span className="ml-1 text-accent">(Topic Author)</span>}
            </p>
            <div className="mt-1">
              <PointsDisplay points={author.points} />
              <BadgeDisplay badges={author.badges} />
            </div>
          </div>
        </div>
        <div className="text-right">
           <p className="text-xs text-muted-foreground">
            {isOriginalPost ? 'Posted ' : 'Replied '} 
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
          {post.updatedAt && (
            <p className="text-xs text-muted-foreground italic">
              Edited {formatDistanceToNow(new Date(post.updatedAt), { addSuffix: true })}
            </p>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 prose prose-sm prose-invert max-w-none text-foreground" dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}>
        {/* Content is set via dangerouslySetInnerHTML, assuming it's sanitized HTML from a rich text editor. 
            For simple text, just use: <p>{post.content}</p> 
            If markdown, use a markdown parser here.
        */}
      </CardContent>
      <CardFooter className="p-4 border-t flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleLike} className="text-muted-foreground hover:text-accent">
            <ThumbsUp className="h-4 w-4 mr-1.5" /> Like ({post.likes})
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
            <MessageSquareQuote className="h-4 w-4 mr-1.5" /> Quote
          </Button>
        </div>
        <div className="flex items-center gap-2">
          {post.isSolution && (
            <span className="text-sm text-green-500 flex items-center font-semibold">
              <CheckCircle className="h-4 w-4 mr-1" /> Solution
            </span>
          )}
          {/* Mock: Only topic author or admin can mark as solution */}
          {/* { (currentUser?.id === topicAuthorId || currentUser?.role === 'admin') && !post.isSolution && !isOriginalPost (
            <Button variant="outline" size="sm" onClick={handleMarkAsSolution} className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">
              <CheckCircle className="h-4 w-4 mr-1.5" /> Mark as Solution
            </Button>
          )} */}
          <Button variant="ghost" size="sm" onClick={handleReport} className="text-muted-foreground hover:text-destructive">
            <AlertTriangle className="h-4 w-4 mr-1.5" /> Report
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostItem;
