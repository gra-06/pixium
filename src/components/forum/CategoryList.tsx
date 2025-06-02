import type { Category } from '@/types';
import CategoryItem from './CategoryItem';

interface CategoryListProps {
  categories: Category[];
  isSubList?: boolean;
}

const CategoryList = ({ categories, isSubList = false }: CategoryListProps) => {
  if (!categories || categories.length === 0) {
    return <p className="text-muted-foreground">No categories available.</p>;
  }

  const gridClasses = isSubList 
    ? "grid grid-cols-1 gap-4" 
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <div className={gridClasses}>
      {categories.map((category) => (
        <CategoryItem key={category.id} category={category} />
      ))}
    </div>
  );
};

export default CategoryList;
