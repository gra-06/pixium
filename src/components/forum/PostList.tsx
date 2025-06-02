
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
      {/* The line is positioned considering PostItem's pl-12/pl-14 for avatar. Center of a 10-11 wide avatar is 5-5.5. */}
      <div className="absolute left-5 sm:left-[1.375rem] top-4 bottom-0 w-0.5 bg-border/60 -translate-x-1/2"></div>
      
      <div className="space-y-4 sm:space-y-6"> {/* Added space between PostItem cards */}
        {posts.map((post, index) => (
          <PostItem
            key={post.id}
            post={post}
            isOriginalPost={index === 0}
            topicAuthorId={topicAuthorId}
            topicTitle={index === 0 ? topicTitle : undefined} // Topic title is for context, not direct display in OP card
            topicTags={index === 0 ? topicTags : undefined}
            onQuote={onQuote}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;
