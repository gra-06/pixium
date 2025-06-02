
import type { Post } from '@/types';
import PostItem from './PostItem';

interface PostListProps {
  posts: Post[];
  topicAuthorId: string;
  topicTitle?: string;
  topicTags?: string[];
  onQuote: (text: string) => void;
}

const PostList = ({ posts, topicAuthorId, topicTitle, topicTags, onQuote }: PostListProps) => {
  if (!posts || posts.length === 0) {
    return <p className="text-muted-foreground p-4 text-center bg-card rounded-lg shadow">Bu konuda henüz gönderi yok.</p>;
  }

  return (
    <div className="relative">
      {/* Main timeline vertical line */}
      {/* The line is positioned 1.25rem (theme(space.5)) from the left, and -translate-x-1/2 centers its width (w-0.5) on that mark. */}
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border/70 -translate-x-1/2"></div>
      
      <div className="space-y-0"> {/* PostItem will handle its own vertical spacing via py-4 and conditional separator */}
        {posts.map((post, index) => (
          <PostItem
            key={post.id}
            post={post}
            isOriginalPost={index === 0}
            topicAuthorId={topicAuthorId}
            topicTitle={index === 0 ? topicTitle : undefined}
            topicTags={index === 0 ? topicTags : undefined}
            onQuote={onQuote}
            isLastPost={index === posts.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;
