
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
      {/* This div creates the main vertical timeline line if PostItems don't draw their own segments.
          Alternatively, each PostItem can draw its own segment of the line.
          For now, PostItem will imply connection via its layout.
          The line is more conceptual here, formed by the alignment of avatars.
      */}
      {/* <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border/70 transform -translate-x-1/2"></div> */}
      
      <div className="space-y-0"> {/* Reduced space between items */}
        {posts.map((post, index) => (
          <div key={post.id} className="relative pl-5"> {/* Padding to align content right of the "timeline node" (avatar) */}
            {/* Vertical line segment above the node (except for the first item) */}
            {index > 0 && (
              <div className="absolute top-0 left-[calc(1.25rem-1px)] h-6 w-0.5 bg-border/70"></div>
            )}
            {/* Vertical line segment below the node (except for the last item) */}
            {/* {index < posts.length - 1 && (
              <div className="absolute bottom-0 left-[calc(1.25rem-1px)] top-10 w-0.5 bg-border/70"></div>
            )} */}

            <PostItem
              post={post}
              isOriginalPost={index === 0}
              topicAuthorId={topicAuthorId}
              topicTitle={index === 0 ? topicTitle : undefined}
              topicTags={index === 0 ? topicTags : undefined}
              onQuote={onQuote}
              isLastPost={index === posts.length - 1}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
