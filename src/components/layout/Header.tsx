'use client';

import Link from 'next/link';
import { Home, LogIn, UserPlus, User, Shield, Search, LogOut, Settings, Users, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCurrentUser, mockLogout } from '@/hooks/useCurrentUser';
import type { NavItem } from '@/types';
import Logo from '@/components/shared/Logo';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


const Header = () => {
  const currentUser = useCurrentUser();
  const router = useRouter();

  const handleLogout = async () => {
    await mockLogout();
    router.push('/');
    router.refresh(); // to re-trigger useCurrentUser or similar state updates
  };

  const navItems: NavItem[] = [
    { href: '/', label: 'Anasayfa', icon: Home },
    { href: '/rules', label: 'Kurallar', icon: Shield },
    { href: '/users', label: 'Üyeler', icon: Users },
  ];

  const adminNavItems: NavItem[] = [
     { href: '/admin/prompt-suggestions', label: 'AI İstemleri', icon: Settings, adminRequired: true },
  ];

  const allNavItems = currentUser?.role === 'admin' ? [...navItems, ...adminNavItems] : navItems;

  return (
    <header className="bg-card border-b border-border shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
          {allNavItems.map((item) => (
            <Button key={item.label} variant="ghost" asChild>
              <Link href={item.href} className="flex items-center space-x-1 text-foreground hover:text-accent">
                {item.icon && <item.icon className="h-4 w-4" />}
                <span>{item.label}</span>
              </Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center space-x-2 lg:space-x-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Konu ara..." className="pl-8 w-40 lg:w-64 h-9 bg-input" 
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim() !== '') {
                  router.push(`/search?q=${encodeURIComponent(e.currentTarget.value.trim())}`);
                }
              }}
            />
          </div>

          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={currentUser.avatarUrl || `https://placehold.co/40x40.png`} alt={currentUser.username} data-ai-hint="profile avatar" />
                    <AvatarFallback>{currentUser.username.substring(0,2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none font-headline">{currentUser.username}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser.role === 'admin' ? 'Yönetici' : currentUser.role === 'moderator' ? 'Moderatör' : 'Üye'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/profile/${currentUser.id}`} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive-foreground focus:bg-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Çıkış Yap</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login" className="text-foreground hover:text-accent">
                  <LogIn className="h-4 w-4 mr-1" /> Giriş Yap
                </Link>
              </Button>
              <Button variant="default" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/signup">
                  <UserPlus className="h-4 w-4 mr-1" /> Kayıt Ol
                </Link>
              </Button>
            </div>
          )}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menüyü Aç</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[250px] sm:w-[300px]">
                <nav className="flex flex-col space-y-4 mt-6">
                   <div className="relative mb-4">
                      <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input type="search" placeholder="Konu ara..." className="pl-8 w-full h-9 bg-input" 
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.currentTarget.value.trim() !== '') {
                            router.push(`/search?q=${encodeURIComponent(e.currentTarget.value.trim())}`);
                            // Potentially close sheet after search
                          }
                        }}
                      />
                    </div>
                  {allNavItems.map((item) => (
                    <Button key={item.label} variant="ghost" asChild className="justify-start">
                      <Link href={item.href} className="flex items-center space-x-2 text-foreground hover:text-accent text-base">
                        {item.icon && <item.icon className="h-5 w-5" />}
                        <span>{item.label}</span>
                      </Link>
                    </Button>
                  ))}
                  <DropdownMenuSeparator />
                   {!currentUser && (
                    <>
                       <Button variant="ghost" asChild className="justify-start">
                        <Link href="/login" className="flex items-center space-x-2 text-foreground hover:text-accent text-base">
                          <LogIn className="h-5 w-5" /> Giriş Yap
                        </Link>
                      </Button>
                      <Button variant="default" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground justify-start">
                        <Link href="/signup" className="flex items-center space-x-2 text-base">
                          <UserPlus className="h-5 w-5" /> Kayıt Ol
                        </Link>
                      </Button>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
