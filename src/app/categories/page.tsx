
import CategoryList from '@/components/forum/CategoryList';
import { getCategories } from '@/lib/placeholder-data';
import type { Category } from '@/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tüm Kategoriler - PixiumGame',
  description: 'PixiumGame forumundaki tüm kategorilere ve alt kategorilere göz atın.',
};

export default async function CategoriesPage() {
  const categories: Category[] = await getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline text-primary">Tüm Kategoriler</h1>
        <p className="text-muted-foreground mt-2">İlgi alanlarınıza göre tartışmalara katılın.</p>
      </header>
      <CategoryList categories={categories} />
    </div>
  );
}
