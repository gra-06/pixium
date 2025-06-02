
import type { Metadata } from 'next';
import { getTopicById } from '@/lib/placeholder-data';
import TopicPageClient from '@/components/forum/TopicPageClient';

interface TopicPageProps {
  params: { topicId: string };
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = await getTopicById(params.topicId);
  if (!topic) {
    return {
      title: 'Konu Bulunamadı - PixiumGame',
      description: 'Aradığınız konu bulunamadı veya kaldırılmış olabilir.',
    };
  }
  return {
    title: `${topic.title} - PixiumGame`,
    description: `${topic.title} konusunu okuyun. Yazan: ${topic.author.username}. PixiumGame forumunda tartışmaya katılın.`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  // Server Component, TopicPageClient'ı render eder.
  // Gerekirse burada TopicPageClient'a ek props'lar da geçilebilir.
  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container here */}
      <TopicPageClient params={params} />
    </div>
  );
}
