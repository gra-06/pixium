import type { Post } from '@/types';
import PostItem from './PostItem';

interface PostListProps {
  posts: Post[];
  topicAuthorId: string;
  onQuote: (text: string) => void; // Callback to handle quoting
}

const PostList = ({ posts, topicAuthorId, onQuote }: PostListProps) => {
  if (!posts || posts.length === 0) {
    return <p className="text-muted-foreground p-4 text-center bg-card rounded-lg shadow">Bu konuda henüz gönderi yok.</p>;
  }

  return (
    <div className="space-y-6">
      {posts.map((post, index) => (
        <PostItem 
          key={post.id} 
          post={post} 
          isOriginalPost={index === 0} 
          topicAuthorId={topicAuthorId}
          onQuote={onQuote} // Pass down the onQuote handler
        />
      ))}
    </div>
  );
};

export default PostList;
