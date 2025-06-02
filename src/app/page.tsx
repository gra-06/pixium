import CategoryList from '@/components/forum/CategoryList';
import { getCategories } from '@/lib/placeholder-data';
import type { Category } from '@/types';

export default async function HomePage() {
  const categories: Category[] = await getCategories();

  return (
    <div className="space-y-8">
      <section className="text-center py-8 bg-card rounded-lg shadow-lg">
        <h1 className="text-5xl font-headline font-bold text-primary">Welcome to Nexus Hub</h1>
        <p className="mt-4 text-xl text-muted-foreground">Your ultimate destination for gaming discussions and community.</p>
      </section>
      
      <CategoryList categories={categories} />
    </div>
  );
}
