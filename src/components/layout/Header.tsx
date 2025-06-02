
'use client';

import Link from 'next/link';
import { FileText, Users, ChevronDown, LogIn, UserPlus, User as UserIcon, LogOut, Settings, Menu, Search as SearchIconLucide, Shield, Trophy, UserCog, LayoutDashboard, Palette, Bell, MessageSquareText as MessagesIcon } from 'lucide-react'; // Added Bell, MessagesIcon
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCurrentUser, mockLogout } from '@/hooks/useCurrentUser';
import type { NavItem, Notification } from '@/types'; // Added Notification type
import Logo from '@/components/shared/Logo';
import { useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react'; // Added useState, useEffect
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuPortal
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge"; // Added Badge for notification count
import ThemeSwitcher from './ThemeSwitcher';
import NotificationsPanel from '@/components/notifications/NotificationsPanel'; // Added NotificationsPanel
import { getNotifications } from '@/lib/placeholder-data'; // Function to fetch mock notifications


const Header = () => {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const pathname = usePathname();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchNotifications = async () => {
      const fetchedNotifs = await getNotifications(); // Using mock data
      setNotifications(fetchedNotifs);
      setUnreadCount(fetchedNotifs.filter(n => !n.isRead).length);
    };
    if (currentUser) { // Only fetch notifications if user is logged in
        fetchNotifications();
    } else {
        setNotifications([]);
        setUnreadCount(0);
    }
  }, [currentUser]);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount(prev => (prev > 0 ? prev - 1 : 0));
    // In a real app, you'd also make an API call here
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
    // In a real app, you'd also make an API call here
  };

  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    // Re-calculate unread count if a dismissed notification was unread
    const dismissedNotification = notifications.find(n => n.id === id);
    if (dismissedNotification && !dismissedNotification.isRead) {
        setUnreadCount(prev => (prev > 0 ? prev - 1 : 0));
    }
    // In a real app, you'd also make an API call here
  };


  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleLogout = async () => {
    await mockLogout();
    router.push('/');
    router.refresh();
  };

  const baseNavItems: NavItem[] = [
    { href: '/articles', label: 'Makaleler', icon: FileText },
    { href: '/social', label: 'Sosyal Medya', icon: Users },
  ];

  const otherNavItems: NavItem[] = [
    { href: '/rules', label: 'Kurallar', icon: Shield },
    { href: '/users', label: 'Liderlik Tablosu', icon: Trophy },
    { href: '/contests', label: 'Yarışmalar', icon: Trophy },
    { href: '/ranks', label: 'Rütbeler', icon: Shield },
  ];

  const adminSpecificNavItemsForMobileHeader: NavItem[] = [
     { href: '/admin/dashboard', label: 'Admin Paneli', icon: LayoutDashboard, adminRequired: true },
  ];


  const regularNavItemsForDisplay = baseNavItems;
  const dropdownNavItemsForDisplay = otherNavItems;


  const renderNavItems = (isMobile: boolean) => (
    <>
      {dropdownNavItemsForDisplay.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className={`flex items-center space-x-1 text-foreground hover:text-primary transition-colors ${isMobile ? "justify-start w-full" : ""}`}>
              <span>Diğer</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuPortal>
            <DropdownMenuContent className="w-56 bg-popover text-popover-foreground border-border shadow-lg">
              {dropdownNavItemsForDisplay.map(subItem => (
                 <DropdownMenuItem key={subItem.label} asChild>
                  <Link href={subItem.href} className="flex items-center space-x-2 cursor-pointer">
                    {subItem.icon && <subItem.icon className="h-4 w-4" />}
                    <span>{subItem.label}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenuPortal>
        </DropdownMenu>
      )}
      {regularNavItemsForDisplay.map((item) => (
        <Button key={item.label} variant="ghost" asChild className={isMobile ? "justify-start w-full" : ""}>
          <Link href={item.href} className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors">
            {item.icon && <item.icon className="h-4 w-4" />}
            <span>{item.label}</span>
          </Link>
        </Button>
      ))}
    </>
  );


  return (
    <header className="bg-card border-b border-border shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {renderNavItems(false)}
        </nav>

        <div className="flex items-center space-x-2 lg:space-x-3">
          <div className="relative hidden sm:block">
            <SearchIconLucide className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Ara..."
              className="pl-8 pr-2 w-32 sm:w-40 lg:w-56 h-9 bg-input text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim() !== '') {
                  router.push(`/search?q=${encodeURIComponent(e.currentTarget.value.trim())}`);
                }
              }}
            />
          </div>

          <ThemeSwitcher />

          {currentUser && (
            <>
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="relative">
                          <Bell className="h-5 w-5" />
                          {unreadCount > 0 && (
                          <Badge className="absolute -top-1 -right-1 h-4 w-4 min-w-4 p-0 flex items-center justify-center rounded-full bg-destructive text-destructive-foreground text-[10px]">
                              {unreadCount > 9 ? '9+' : unreadCount}
                          </Badge>
                          )}
                          <span className="sr-only">Bildirimler</span>
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80 sm:w-96 p-0 bg-popover border-border shadow-lg">
                      <NotificationsPanel 
                          notifications={notifications} 
                          onMarkAsRead={handleMarkAsRead}
                          onMarkAllAsRead={handleMarkAllAsRead}
                          onDismissNotification={handleDismissNotification}
                      />
                  </DropdownMenuContent>
              </DropdownMenu>
              
              <Button variant="ghost" size="icon" asChild>
                <Link href="/messages" aria-label="Mesajlar">
                  <MessagesIcon className="h-5 w-5" />
                </Link>
              </Button>
            </>
          )}


          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
                  <Avatar className="h-9 w-9 border-2 border-transparent hover:border-primary transition-colors">
                    <AvatarImage src={currentUser.avatarUrl || `https://placehold.co/40x40.png`} alt={currentUser.username} data-ai-hint="profile avatar" />
                    <AvatarFallback>{currentUser.username.substring(0,2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60 bg-popover text-popover-foreground border-border shadow-lg" align="end" forceMount>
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
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                  <Link href="/messages" className="cursor-pointer">
                    <MessagesIcon className="mr-2 h-4 w-4" />
                    <span>Mesajlar</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile/settings" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Ayarlar</span>
                  </Link>
                </DropdownMenuItem>
                {currentUser.role === 'admin' && (
                  <>
                    <DropdownMenuSeparator />
                     <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard" className="cursor-pointer">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          <span>Admin Paneli</span>
                        </Link>
                      </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive-foreground focus:bg-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Çıkış Yap</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="default" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-4">
                <Link href="/login">
                   Giriş Yap
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-9 px-4 text-foreground border-primary hover:bg-primary/10 hover:text-primary">
                <Link href="/signup">
                  Hesap Oluştur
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
              <SheetContent side="right" className="w-[250px] sm:w-[300px] bg-card border-l-border p-4 flex flex-col">
                <div className="relative mb-4 mt-4 sm:hidden">
                  <SearchIconLucide className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Ara..."
                    className="pl-8 pr-2 w-full h-9 bg-input text-sm"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim() !== '') {
                        router.push(`/search?q=${encodeURIComponent(e.currentTarget.value.trim())}`);
                      }
                    }}
                  />
                </div>
                <nav className="flex flex-col space-y-2 flex-grow">
                   {renderNavItems(true)}
                   {currentUser && (
                     <>
                      <DropdownMenuSeparator className="my-1 bg-border"/>
                       <SheetClose asChild>
                         <Button variant="ghost" asChild className="justify-start w-full">
                           <Link href="/messages" className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors">
                             <MessagesIcon className="h-4 w-4" />
                             <span>Mesajlar</span>
                           </Link>
                         </Button>
                       </SheetClose>
                     </>
                   )}
                   {currentUser && currentUser.role === 'admin' && (
                     <>
                        <DropdownMenuSeparator className="my-1 bg-border"/>
                        {adminSpecificNavItemsForMobileHeader.map(item => (
                           <SheetClose key={item.label} asChild>
                             <Button variant="ghost" asChild className="justify-start w-full">
                               <Link href={item.href} className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors">
                                 {item.icon && <item.icon className="h-4 w-4" />}
                                 <span>{item.label}</span>
                               </Link>
                             </Button>
                           </SheetClose>
                        ))}
                     </>
                   )}
                  {!currentUser && (
                    <>
                      <DropdownMenuSeparator className="my-1 bg-border"/>
                       <SheetClose asChild>
                         <Button variant="default" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground justify-start w-full">
                          <Link href="/login" className="flex items-center space-x-2 text-base">
                            <LogIn className="h-5 w-5" /> <span>Giriş Yap</span>
                          </Link>
                        </Button>
                       </SheetClose>
                      <SheetClose asChild>
                        <Button variant="outline" asChild className="justify-start w-full text-foreground border-primary hover:bg-primary/10 hover:text-primary">
                          <Link href="/signup" className="flex items-center space-x-2 text-base">
                            <UserPlus className="h-5 w-5" /> <span>Hesap Oluştur</span>
                          </Link>
                        </Button>
                      </SheetClose>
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
