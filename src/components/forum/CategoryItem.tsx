
import Link from 'next/link';
import type { Category } from '@/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import CategoryList from './CategoryList'; // For subcategories
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryItemProps {
  category: Category;
}

const CategoryItem = ({ category }: CategoryItemProps) => {
  const IconComponent = category.icon;

  return (
    <Card className={cn(
      "group border border-border/50 hover:border-accent/70 transition-all duration-300 ease-in-out flex flex-col transform-gpu",
      "group-hover:shadow-xl group-hover:shadow-accent/30 group-hover:scale-105"
      )}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            {IconComponent && <IconComponent className="mr-3 h-7 w-7 text-accent" />}
            {category.name}
          </CardTitle>
          <Button variant="ghost" size="sm" asChild className="text-accent hover:bg-accent/10">
            <Link href={`/category/${category.slug}`}>
              Görüntüle <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
        <CardDescription className="pt-1 text-muted-foreground">{category.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Konular: <span className="font-semibold text-foreground">{category.topicCount}</span></p>
          <p>Gönderiler: <span className="font-semibold text-foreground">{category.postCount}</span></p>
        </div>
        {category.subCategories && category.subCategories.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <h4 className="text-sm font-semibold text-foreground mb-2 font-headline">Alt kategoriler:</h4>
            <CategoryList categories={category.subCategories} isSubList={true} />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CategoryItem;
