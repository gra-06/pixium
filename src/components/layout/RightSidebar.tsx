
// src/components/layout/RightSidebar.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import { ChevronRight, Users, Info, Send, Megaphone, Palette, Building, UserCircle, MessageCircleQuestion, ShieldCheck, Star } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import UserProfilePopup from '@/components/shared/UserProfilePopup';

interface RightSidebarProps extends ComponentProps<'aside'> {}

const otherLinks = [
  { href: "/about", label: "Hakkımızda", icon: Info },
  { href: "/contact", label: "Bize Ulaşın", icon: Send },
  { href: "/advertise", label: "Reklam", icon: Megaphone },
  { href: "/branding", label: "Markalaşma", icon: Palette },
  { href: "/company", label: "Şirket Hakkında", icon: Building },
];

export default function RightSidebar({ className, ...props }: RightSidebarProps) {
  const onlineUsers = mockUsers.slice(0, 3); 

  return (
    <aside className={cn("flex flex-col space-y-6", className)} {...props}>
      {/* Forum Hamisi - Admin Özel Kart Tasarımı */}
      <div className="relative rounded-xl p-1 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 shadow-2xl animate-pulse">
        <Card className="bg-slate-800 text-slate-100 border-0 rounded-lg overflow-hidden relative">
           {/* Subtle animated background pattern */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/50 via-indigo-800/40 to-pink-900/50 opacity-30 animate-background-pan bg-[length:200%_200%]" />
          
          <CardHeader className="p-4 pb-2 relative z-10 border-b border-yellow-500/30">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base font-headline text-yellow-300 tracking-wider">
                YÖNETİCİ HAMİSİ
              </CardTitle>
              <div className="flex items-center space-x-1 text-yellow-300">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-bold">1 850 000 P</span>
                <ShieldCheck className="h-4 w-4 fill-yellow-400 text-slate-800" />
              </div>
            </div>
            <CardDescription className="text-xs text-amber-400/80">Sezon Sonu: 14.05</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-3 relative z-10">
            <div className="flex items-start space-x-3">
              <div className="p-0.5 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-md shadow-lg">
                <Image 
                  src="https://placehold.co/64x64/231A29/FFD700.png?text=CB&font=roboto" // Placeholder similar to NexusHub logo
                  alt="Cerberus Logosu" 
                  width={60} 
                  height={60} 
                  className="rounded-[5px] border-2 border-slate-700" 
                  data-ai-hint="epic admin emblem gold" 
                />
              </div>
              <div className="flex-1">
                <h4 className="font-headline text-2xl text-yellow-200 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">Cerberus Prime</h4>
                <p className="text-xs text-amber-300/90 -mt-0.5">Tam Yığın Geliştirme & Güvenlik Uzmanı</p>
              </div>
            </div>
            <p className="text-xs text-slate-300/90 mt-3 leading-relaxed break-words bg-slate-700/50 p-2.5 rounded-md border border-slate-600/70 shadow-inner">
              <strong className="text-amber-400">Yetkinlikler:</strong> C++, Go, Assembler, React, Electron. Kötü Amaçlı Yazılım Analizi, Web Güvenliği, Özel Yazılım Çözümleri. Her göreve hazır, sonuç odaklı.
            </p>
            <div className="mt-3 space-y-1 text-xs">
              <p><span className="text-slate-400">İletişim (Proje):</span> <a href="#" className="text-amber-400 hover:text-yellow-300 hover:underline">zelenka.guru/threads/6928567/</a></p>
              <p><span className="text-slate-400">Telegram:</span> <a href="https://t.me/cerberuso" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-yellow-300 hover:underline">@cerberuso</a></p>
            </div>
          </CardContent>
        </Card>
      </div>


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
                <HoverCard openDelay={200} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <Link href={`/profile/${user.id}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatarUrl || `https://placehold.co/32x32.png`} alt={user.username} data-ai-hint={user.dataAiHint || "avatar gaming"} />
                        <AvatarFallback>{user.username.substring(0, 1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Link>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-72" side="left" align="start">
                    <UserProfilePopup user={user} />
                  </HoverCardContent>
                </HoverCard>
                <div className="min-w-0">
                  <HoverCard openDelay={200} closeDelay={100}>
                    <HoverCardTrigger asChild>
                      <Link href={`/profile/${user.id}`} className="text-sm font-medium text-foreground hover:text-accent truncate block">{user.username}</Link>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-72" side="left" align="start">
                      <UserProfilePopup user={user} />
                    </HoverCardContent>
                  </HoverCard>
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
