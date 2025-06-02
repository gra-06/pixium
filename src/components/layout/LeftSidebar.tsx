// src/components/layout/LeftSidebar.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, MessageSquareText } from 'lucide-react';
import SidebarCategoryList from './SidebarCategoryList';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface LeftSidebarProps extends ComponentProps<'aside'> {}

export default function LeftSidebar({ className, ...props }: LeftSidebarProps) {
  return (
    <aside className={cn("p-4 bg-card rounded-lg shadow-md flex flex-col space-y-4", className)} {...props}>
      <Button className="w-full bg-[hsl(var(--custom-green))] hover:bg-[hsl(var(--custom-green)/0.9)] text-[hsl(var(--custom-green-foreground))] py-3 text-base">
        Login and Discuss
      </Button>
      <Link
        href="/search?q=all" // Example link, adjust as needed
        className="flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/60 rounded-md text-sm text-foreground"
      >
        <span className="flex items-center">
          <MessageSquareText className="h-5 w-5 mr-2 text-accent" />
          All Discussions
        </span>
        <Search className="h-4 w-4 text-muted-foreground" />
      </Link>
      
      <div className="flex-grow overflow-y-auto -mr-2 pr-2"> {/* Negative margin for scrollbar aesthetics */}
         <SidebarCategoryList />
      </div>
    </aside>
  );
}
