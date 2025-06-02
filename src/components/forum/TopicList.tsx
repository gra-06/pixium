import type { Topic } from '@/types';
import TopicItem from './TopicItem';

interface TopicListProps {
  topics: Topic[];
}

const TopicList = ({ topics }: TopicListProps) => {
  if (!topics || topics.length === 0) {
    return <p className="text-muted-foreground p-4 text-center bg-card rounded-lg shadow">No topics found in this category yet. Be the first to create one!</p>;
  }

  return (
    <div className="space-y-4">
      {topics.map((topic) => (
        <TopicItem key={topic.id} topic={topic} />
      ))}
    </div>
  );
};

export default TopicList;
