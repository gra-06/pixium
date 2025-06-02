import UserProfileCard from '@/components/forum/UserProfileCard';
import { getUserById, getTopicsByCategoryId /* mock for user's topics */ } from '@/lib/placeholder-data';
import type { User, Topic } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TopicList from '@/components/forum/TopicList'; // Re-use TopicList for user's topics
import { MessageSquare } from 'lucide-react';

interface UserProfilePageProps {
  params: { userId: string };
}

export default async function UserProfilePage({ params }: UserProfilePageProps) {
  const user: User | undefined = await getUserById(params.userId);

  if (!user) {
    return <p className="text-center text-destructive">Kullanıcı bulunamadı.</p>;
  }

  // Mock: Fetch topics created by this user (using existing functions for simplicity)
  // In a real app, you'd have a getTopicsByUserId function
  const userTopics: Topic[] = (await getTopicsByCategoryId('cat1')).filter(topic => topic.author.id === user.id)
    .concat((await getTopicsByCategoryId('cat2')).filter(topic => topic.author.id === user.id));
    // This is a very rough mock, combine topics from a few categories

  return (
    <div className="container mx-auto px-4 py-8 space-y-8"> {/* Added container here */}
      <UserProfileCard user={user} />
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <MessageSquare className="mr-2 h-6 w-6" /> Kullanıcı Etkinliği (Son Konular)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {userTopics.length > 0 ? (
            <TopicList topics={userTopics.slice(0, 5)} /> // Show recent 5 topics
          ) : (
            <p className="text-muted-foreground">Bu kullanıcı henüz hiç konu oluşturmamış.</p>
          )}
        </CardContent>
      </Card>
      {/* Future sections: Recent Posts, Achievements, etc. */}
    </div>
  );
}

export async function generateMetadata({ params }: UserProfilePageProps) {
  const user = await getUserById(params.userId);
  if (!user) {
    return { title: 'Kullanıcı Bulunamadı - PixiumGame' }
  }
  return {
    title: `${user.username} Profili - PixiumGame`,
    description: `${user.username} kullanıcısının PixiumGame'deki profilini ve etkinliğini görüntüleyin.`,
  };
}
