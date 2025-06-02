import CreateTopicForm from '@/components/forum/CreateTopicForm';
import { getCategories } from '@/lib/placeholder-data';
import type { Category } from '@/types';

export default async function CreateTopicPage({
  searchParams,
}: {
  searchParams?: { categoryId?: string };
}) {
  const categories = await getCategories();
  const initialCategoryId = searchParams?.categoryId;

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
        <h1 className="text-4xl font-headline text-primary">Create a New Topic</h1>
        <p className="text-muted-foreground mt-2">Share your thoughts, ask questions, or start a discussion.</p>
      </header>
      <CreateTopicForm categories={flattenedCategories} initialCategoryId={initialCategoryId} />
    </div>
  );
}

export const metadata = {
  title: 'Create New Topic - Nexus Hub',
  description: 'Start a new discussion in the Nexus Hub forums.',
};
