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
    return <p className="text-center text-destructive">Category not found.</p>;
  }
  
  const topics: Topic[] = await getTopicsByCategoryId(category.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-card rounded-lg shadow">
        <div>
          <h1 className="text-4xl font-headline text-primary">{category.name}</h1>
          <p className="text-muted-foreground mt-1">{category.description}</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={`/topic/create?categoryId=${category.id}`}>
            <PlusCircle className="mr-2 h-5 w-5" /> Create New Topic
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
    return { title: 'Category Not Found' }
  }
  return {
    title: `${category.name} - Nexus Hub`,
    description: `Browse topics in the ${category.name} category. ${category.description}`,
  };
}
