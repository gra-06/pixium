
import TopicList from '@/components/forum/TopicList';
import { getTopicsByCategoryId, getCategoryBySlug } from '@/lib/placeholder-data';
import type { Topic, Category } from '@/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

interface CategoryPageProps {
  params: { categoryId: string }; // categoryId here is actually the slug
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category: Category | undefined = await getCategoryBySlug(params.categoryId);
  
  if (!category) {
    return <p className="text-center text-destructive">Kategori bulunamadı.</p>;
  }
  
  const topics: Topic[] = await getTopicsByCategoryId(category.id);

  return (
    <div className="container mx-auto px-4 py-8 space-y-6"> {/* Added container here */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-card rounded-lg shadow">
        <div>
          <h1 className="text-4xl font-headline text-primary">{category.name}</h1>
          <p className="text-muted-foreground mt-1">{category.description}</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={`/topic/create?categoryId=${category.id}`}>
            <PlusCircle className="mr-2 h-5 w-5" /> Yeni Konu Oluştur
          </Link>
        </Button>
      </div>
      <TopicList topics={topics} />
    </div>
  );
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = await getCategoryBySlug(params.categoryId);
  if (!category) {
    return { 
      title: 'Kategori Bulunamadı - PixiumGame',
      description: 'Aradığınız kategori bulunamadı.' 
    };
  }
  return {
    title: `${category.name} - PixiumGame`,
    description: `${category.name} kategorisindeki konulara göz atın. ${category.description || 'PixiumGame oyun forumunda tartışmalara katılın.'}`,
  };
}
