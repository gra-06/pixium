// src/components/layout/RightSidebar.tsx
'use client'; 

import type { ComponentProps } from 'react';
import React, { useRef, useState, useEffect } from 'react'; // useRef, useState, useEffect import edildi
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import { ChevronRight, Users, Info, Send, Megaphone, Palette, Building, UserCircle, MessageCircleQuestion, ShieldCheck, Star } from 'lucide-react';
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
  const cardRef = useRef<HTMLDivElement>(null);
  const [holographicLayerStyle, setHolographicLayerStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const currentCardRef = cardRef.current;
    if (!currentCardRef) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = currentCardRef.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateXMax = 8; 
      const rotateYMax = 10;

      const rotateX = ((y - centerY) / centerY) * -rotateXMax; 
      const rotateY = ((x - centerX) / centerX) * rotateYMax;

      setHolographicLayerStyle({
        transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
        transition: 'transform 0.05s linear', 
      });
    };

    const handleMouseLeave = () => {
      setHolographicLayerStyle({
        transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: 'transform 0.3s ease-out', 
      });
    };

    currentCardRef.addEventListener('mousemove', handleMouseMove);
    currentCardRef.addEventListener('mouseleave', handleMouseLeave);

    handleMouseLeave();


    return () => {
      currentCardRef.removeEventListener('mousemove', handleMouseMove);
      currentCardRef.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);


  return (
    <aside className={cn("flex flex-col space-y-6", className)} {...props}>
      <div
        className="group relative" 
        style={{ perspective: '1500px' }} 
      >
        <div
          className={cn(
            "absolute -inset-1 rounded-xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600",
            "opacity-60 group-hover:opacity-100 blur-sm group-hover:blur-md transition-all duration-500", 
            "animate-background-pan" 
          )}
        />
        <Card
          ref={cardRef} 
          className={cn(
            "relative bg-slate-900 text-slate-100 border-0 rounded-lg overflow-hidden", 
            "transition-all duration-300 ease-out transform-gpu", 
            "group-hover:rotate-x-[6deg] group-hover:rotate-y-[-6deg] group-hover:scale-[1.03]", 
            "group-hover:shadow-2xl group-hover:shadow-yellow-500/40"
          )}
          style={{ transformStyle: 'preserve-3d' }} 
        >
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-indigo-800/30 to-pink-900/40", 
              "opacity-25 group-hover:opacity-40 transition-opacity duration-300", 
              "animate-background-pan bg-[length:300%_300%] z-0"
            )}
            style={holographicLayerStyle} 
          />
          
          <CardHeader className="p-4 pb-2 relative z-10 border-b border-yellow-500/30 bg-transparent"> 
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-headline text-yellow-300 tracking-wider drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]"> 
                YÖNETİCİ HAMİSİ
              </CardTitle>
              <div className="flex items-center space-x-1.5 text-yellow-200"> 
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-600 drop-shadow-sm" /> 
                <span className="text-md font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">1 850 000 P</span> 
                <ShieldCheck className="h-5 w-5 fill-yellow-400 text-slate-800 drop-shadow-sm" />
              </div>
            </div>
            <CardDescription className="text-xs text-amber-300/90 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]">Sezon Sonu: 14.05</CardDescription> 
          </CardHeader>
          <CardContent className="p-4 pt-3 relative z-10 bg-transparent"> 
            <div className="flex items-start space-x-3">
              <div className="p-0.5 bg-gradient-to-br from-yellow-500 via-amber-400 to-orange-600 rounded-md shadow-md group-hover:scale-105 transition-transform duration-300">
                <Image 
                  src="https://placehold.co/64x64/1E293B/FFD700.png?text=CB&font=roboto" 
                  alt="Cerberus Logosu" 
                  width={60} 
                  height={60} 
                  className="rounded-[5px] border border-slate-700 group-hover:border-amber-400 transition-colors duration-300" 
                  data-ai-hint="epic admin emblem gold metallic" 
                />
              </div>
              <div className="flex-1">
                <h4 className="font-headline text-3xl text-yellow-50 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)] group-hover:text-yellow-100 transition-colors">Cerberus Prime</h4>
                <p className="text-sm text-amber-200/90 -mt-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">Tam Yığın Geliştirme & Güvenlik Uzmanı</p>
              </div>
            </div>
            <div className="mt-4 bg-slate-800/70 p-3 rounded-md border border-slate-600/80 shadow-inner backdrop-blur-sm">
              <h5 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1.5 drop-shadow-[0_1px_0px_rgba(0,0,0,0.3)]">Yetkinlikler</h5>
              <p className="text-sm text-slate-200/95 leading-relaxed break-words">
                <strong className="text-amber-300 font-semibold">C++, Go, Assembler, React, Electron.</strong> Kötü Amaçlı Yazılım Analizi, Web Güvenliği, Özel Yazılım Çözümleri. Her göreve hazır, sonuç odaklı.
              </p>
            </div>
            <div className="mt-4 space-y-1.5 text-sm"> 
              <p><span className="text-slate-400 font-medium">İletişim (Proje):</span> <a href="#" className="text-amber-300 hover:text-yellow-200 hover:underline transition-colors">zelenka.guru/threads/6928567/</a></p>
              <p><span className="text-slate-400 font-medium">Telegram:</span> <a href="https://t.me/cerberuso" target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-yellow-200 hover:underline transition-colors">@cerberuso</a></p>
            </div>
          </CardContent>
        </Card>
      </div>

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
