
// src/components/layout/RightSidebar.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import { ChevronRight, Users, Info, Send, Megaphone, Palette, Building, UserCircle, MessageCircleQuestion } from 'lucide-react'; // Added MessageCircleQuestion
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface RightSidebarProps extends ComponentProps<'aside'> {}

const otherLinks = [
  { href: "/about", label: "Hakkımızda", icon: Info },
  { href: "/contact", label: "Bize Ulaşın", icon: Send },
  { href: "/advertise", label: "Reklam", icon: Megaphone },
  { href: "/branding", label: "Markalaşma", icon: Palette },
  { href: "/company", label: "Şirket Hakkında", icon: Building },
];

export default function RightSidebar({ className, ...props }: RightSidebarProps) {
  const onlineUsers = mockUsers.slice(0, 3); // Display first 3 users as online for a cleaner look

  return (
    <aside className={cn("flex flex-col space-y-6", className)} {...props}>
      {/* Forum Hamisi */}
      <Card className="bg-card shadow-md">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-lg font-headline text-primary">Forum Hamisi</CardTitle>
          <CardDescription className="text-xs text-muted-foreground">14.04 - 14.05</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="flex items-center space-x-3">
            <Image src="https://placehold.co/60x60.png" alt="Cerberus Logosu" width={60} height={60} className="rounded-md" data-ai-hint="logo abstract" />
            <div>
              <h4 className="font-headline text-lg text-accent">Cerberus</h4>
              <p className="text-lg font-bold text-accent">1 850 000 P</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed break-words">
            Cerberus - her göreve hazır bir ekip. Geliştirme (Kötü Amaçlı Yazılım/Web/Yazılım/Landing Sayfaları). Teknoloji yığını: C++, Go, Assembler, WEB (React, Electron..) ve daha fazlası.
          </p>
          <div className="mt-4 space-y-1.5 text-xs">
             <p><span className="text-muted-foreground">Konu:</span> <a href="#" className="text-accent hover:underline">https://zelenka.guru/threads/6928567/</a></p>
             <p className="mt-1"><span className="text-muted-foreground">Telegram:</span> <a href="https://t.me/cerberuso" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">https://t.me/cerberuso</a></p>
          </div>
        </CardContent>
      </Card>

      {/* Haftanın Konu Çağrısı */}
      <Card className="bg-card shadow-md">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-lg font-headline text-primary flex items-center">
            <MessageCircleQuestion className="h-5 w-5 mr-2 text-accent" />
            Haftanın Konu Çağrısı
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <p className="text-sm text-foreground mb-2">
            Bu hafta en unutulmaz oyun sonlarınızı ve nedenlerini tartışıyoruz! Hangi oyunun finali sizi en çok etkiledi?
          </p>
          <Button asChild size="sm" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/topic/create?title=En%20Unutulmaz%20Oyun%20Sonları">Tartışmaya Katıl!</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Çevrimiçi Kullanıcılar */}
      <Card className="bg-card shadow-md">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-lg font-headline text-primary flex items-center">
            <Users className="h-5 w-5 mr-2"/>
            2470 Kullanıcı Çevrimiçi
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <ul className="space-y-3">
            {onlineUsers.map((user: User) => (
              <li key={user.id} className="flex items-center space-x-2.5">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatarUrl || `https://placehold.co/32x32.png`} alt={user.username} data-ai-hint={user.dataAiHint || "avatar gaming"} />
                  <AvatarFallback>{user.username.substring(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <Link href={`/profile/${user.id}`} className="text-sm font-medium text-foreground hover:text-accent truncate block">{user.username}</Link>
                  <p className="text-xs text-muted-foreground capitalize">{user.role === 'admin' ? 'Yönetici' : user.role === 'moderator' ? 'Moderatör' : 'Üye'}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button
            asChild
            variant="outline"
            className="w-full mt-4 text-sm bg-input hover:bg-input/80 text-foreground border-border hover:border-accent"
          >
            <Link href="/users">
              Tüm Kullanıcıları Görüntüle <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Diğer Bağlantılar */}
      <Card className="bg-card shadow-md">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-lg font-headline text-primary">Diğer</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <ul className="space-y-1">
            {otherLinks.map(link => {
              const Icon = link.icon || UserCircle;
              return (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center p-2 -mx-2 rounded-md hover:bg-muted/50 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <Icon className="h-4 w-4 mr-2.5 text-muted-foreground group-hover:text-accent" />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}
