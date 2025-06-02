// src/components/layout/SidebarCategoryList.tsx

import type { Category } from '@/types';
import Link from 'next/link';
// Removed: import { getCategories } from '@/lib/placeholder-data'; // To fetch categories

interface SidebarCategoryListProps {
  categories: Category[];
  // currentLevel?: number; // This seems unused in the provided code for SidebarCategoryList
}

const CategoryItemDisplay = ({ category, level }: { category: Category; level: number }) => {
  const IconComponent = category.icon;
  const hasSubcategories = category.subCategories && category.subCategories.length > 0;

  return (
    <li style={{ paddingLeft: `${level * 16}px` }} className="my-0.5">
      <Link
        href={`/category/${category.slug}`}
        className="flex items-center py-1.5 px-3 rounded-md hover:bg-muted/50 text-sm transition-colors group"
      >
        {IconComponent && (
          <IconComponent className="mr-2.5 h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-accent" />
        )}
        {!IconComponent && <div className="w-4 mr-2.5 flex-shrink-0"></div>}
        <span className="flex-grow truncate group-hover:text-accent">{category.name}</span>
        {/* You could add a small chevron or count for subcategories if desired */}
      </Link>
      {hasSubcategories && (
        <ul className="mt-0.5">
          {category.subCategories?.map(subCat => (
            <CategoryItemDisplay key={subCat.id} category={subCat} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default function SidebarCategoryList({ categories }: SidebarCategoryListProps) {
  // const categories: Category[] = await getCategories(); // REMOVED

  if (!categories || categories.length === 0) {
    return <p className="px-3 text-sm text-muted-foreground">Kategori bulunamadı.</p>;
  }

  const mainCategories = categories.filter(c => 
    ['Genel Tartışma', 'Teknik Destek', 'Rehberler & Çözümler'].includes(c.name)
  );

  const gameCategories = categories.filter(c => 
    ['Popüler Oyunlar ve Seriler', 'Retro Oyunlar', 'E-Spor Köşesi', 'Oyun Türleri', 'Oyun Platformları'].includes(c.name)
  );
  
  const otherCategories = categories.filter(c => 
    !mainCategories.some(mc => mc.id === c.id) && 
    !gameCategories.some(gc => gc.id === c.id) &&
    ['Klan & Takım Alımı'].includes(c.name) // Ensure only specific 'other' categories are included
  );


  const renderCategoryGroup = (title: string, cats: Category[]) => {
    if (cats.length === 0) return null;
    return (
      <div className="mb-3">
        <h4 className="px-3 mb-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{title}</h4>
        <ul className="space-y-0.5">
          {cats.map((category) => (
            <CategoryItemDisplay key={category.id} category={category} level={0} />
          ))}
        </ul>
      </div>
    );
  };
  
  return (
    <nav className="flex-grow overflow-y-auto">
      {renderCategoryGroup('Ana Kategoriler', mainCategories)}
      {renderCategoryGroup('Oyun Kategorileri', gameCategories)}
      {renderCategoryGroup('Diğer Kategoriler', otherCategories)}
    </nav>
  );
}
