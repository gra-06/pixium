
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
      {/* Main timeline vertical line - aligned to where avatar/icon nodes will be centered */}
      {/* left-6 is 1.5rem. Avatars are 2.5rem wide, so their center is 1.25rem from their edge. */}
      {/* Line starts from the top of the first avatar and extends to the bottom of the list */}
      <div className="absolute left-6 top-4 bottom-0 w-0.5 bg-border/60 -translate-x-1/2"></div>
      
      <div className="space-y-4 sm:space-y-6">
        {posts.map((post, index) => (
          <PostItem
            key={post.id}
            post={post}
            isOriginalPost={index === 0}
            topicAuthorId={topicAuthorId}
            topicTitle={index === 0 ? topicTitle : undefined}
            topicTags={index === 0 ? topicTags : undefined}
            onQuote={onQuote}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;
