
import CreateTopicForm from '@/components/forum/CreateTopicForm';
import { getCategories } from '@/lib/placeholder-data';
import type { Category } from '@/types';

export default async function CreateTopicPage({
  searchParams,
}: {
  searchParams?: { 
    categoryId?: string;
    contestTitle?: string; 
  };
}) {
  const categories = await getCategories();
  const initialCategoryId = searchParams?.categoryId;
  const initialTitle = searchParams?.contestTitle;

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
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-headline text-primary">Yeni Konu Oluştur</h1>
          <p className="text-muted-foreground mt-2">Düşüncelerinizi paylaşın, soru sorun veya bir tartışma başlatın.</p>
        </header>
        <CreateTopicForm 
          categories={flattenedCategories} 
          initialCategoryId={initialCategoryId}
          initialTitle={initialTitle} 
        />
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Yeni Konu Oluştur - PixiumGame',
  description: 'PixiumGame forumlarında yeni bir tartışma başlatın.',
};
