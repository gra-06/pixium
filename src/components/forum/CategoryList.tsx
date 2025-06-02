import type { Category } from '@/types';
import CategoryItem from './CategoryItem';

interface CategoryListProps {
  categories: Category[];
  isSubList?: boolean; // This prop might be less relevant if CategoryItem itself changes for different contexts
  title?: string;
}

const CategoryList = ({ categories, isSubList = false, title }: CategoryListProps) => {
  if (!categories || categories.length === 0) {
    return <p className="text-muted-foreground">No categories available.</p>;
  }

  // Original grid for dedicated category pages
  const gridClasses = isSubList 
    ? "grid grid-cols-1 gap-4" 
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section aria-labelledby={title ? title.replace(/\s+/g, '-').toLowerCase() : undefined}>
      {title && <h2 id={title.replace(/\s+/g, '-').toLowerCase()} className="text-3xl font-headline text-primary mb-6">{title}</h2>}
      <div className={gridClasses}>
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
};

export default CategoryList;
