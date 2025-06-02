import CreateTopicForm from '@/components/forum/CreateTopicForm';
import { getCategories } from '@/lib/placeholder-data';
import type { Category } from '@/types';

export default async function CreateTopicPage({
  searchParams,
}: {
  searchParams?: { 
    categoryId?: string;
    contestTitle?: string; // Added to accept contestTitle from query
  };
}) {
  const categories = await getCategories();
  const initialCategoryId = searchParams?.categoryId;
  const initialTitle = searchParams?.contestTitle;

  // Flatten categories for the select dropdown, including subcategories
  const flattenedCategories: { id: string; name: string; depth: number }[] = [];
  const flatten = (cats: Category[], depth: number) => {
    for (const cat of cats) {
      flattenedCategories.push({ id: cat.id, name: cat.name, depth });
      if (cat.subCategories) {
        flatten(cat.subCategories, depth + 1);
      }
    }
  };
  flatten(categories, 0);

  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline text-primary">Yeni Konu Oluştur</h1>
        <p className="text-muted-foreground mt-2">Düşüncelerinizi paylaşın, soru sorun veya bir tartışma başlatın.</p>
      </header>
      <CreateTopicForm 
        categories={flattenedCategories} 
        initialCategoryId={initialCategoryId}
        initialTitle={initialTitle} // Pass initialTitle to the form
      />
    </div>
  );
}

export const metadata = {
  title: 'Yeni Konu Oluştur - PixiumGame',
  description: 'PixiumGame forumlarında yeni bir tartışma başlatın.',
};
