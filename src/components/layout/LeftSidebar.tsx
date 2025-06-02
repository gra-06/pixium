
'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, MessageSquareText, Edit3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import SidebarCategoryList from './SidebarCategoryList'; // Import SidebarCategoryList
import type { Category } from '@/types'; // Import Category type

interface LeftSidebarProps extends ComponentProps<'aside'> {
  // categoryListSlot: React.ReactNode; // REMOVED
  categories: Category[]; // ADDED categories prop
}

export default function LeftSidebar({ className, categories, ...props }: LeftSidebarProps) {
  const currentUser = useCurrentUser();

  const buttonLink = currentUser ? "/topic/create" : "/login";
  const buttonText = currentUser ? "Yeni Konu Oluştur" : "Giriş Yap & Tartış";
  const ButtonIcon = currentUser ? Edit3 : MessageSquareText;

  return (
    <aside className={cn("p-4 bg-card rounded-lg shadow-md flex flex-col space-y-4", className)} {...props}>
      <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 text-base flex items-center justify-center">
        <Link href={buttonLink}>
          <ButtonIcon className="h-5 w-5 mr-2" />
          {buttonText}
        </Link>
      </Button>
      <Link
        href="/search?q=all"
        className="flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/60 rounded-md text-sm text-foreground"
      >
        <span className="flex items-center">
          <MessageSquareText className="h-5 w-5 mr-2 text-accent" />
          Tüm Tartışmalar
        </span>
        <Search className="h-4 w-4 text-muted-foreground" />
      </Link>
      
      <div className="flex-grow overflow-y-auto -mr-2 pr-2"> {/* Negative margin for scrollbar aesthetics */}
         {/* {categoryListSlot} REMOVED */}
         <SidebarCategoryList categories={categories} /> {/* ADDED direct rendering */}
      </div>
    </aside>
  );
}
