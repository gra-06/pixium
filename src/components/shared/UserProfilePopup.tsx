
'use client';

import type { User } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface UserProfilePopupProps {
  user: User;
}

const UserProfilePopup = ({ user }: UserProfilePopupProps) => {
  if (!user) return null;

  const [gradientStyle, setGradientStyle] = useState<React.CSSProperties>({});
  const isVip = user.isVip === true;

  const colorPalette = [
    'hsl(var(--primary))',
    'hsl(var(--accent))',
    'hsl(var(--secondary))',
    // 'hsl(var(--destructive))', // Destructive might not fit the "VIP" feel
    'hsl(145 90% 45%)', // Neon Green
    'hsl(190 100% 50%)', // Electric Cyan
    'hsl(45 100% 60%)',  // Bright Yellow
    'hsl(282 100% 41%)', // Purple
    'hsl(328 100% 54%)'  // Magenta
  ];

  useEffect(() => {
    if (isVip) {
      const getRandomColor = () => colorPalette[Math.floor(Math.random() * colorPalette.length)];
      let c1 = getRandomColor();
      let c2 = getRandomColor();
      let c3 = getRandomColor();

      while (c2 === c1) { c2 = getRandomColor(); }
      while (c3 === c1 || c3 === c2) { c3 = getRandomColor(); }

      setGradientStyle({
        backgroundImage: `linear-gradient(120deg, ${c1}, ${c2}, ${c3}, ${c2}, ${c1})`, // Make it loop a bit for smoother pan with 400%
        backgroundSize: '400% auto', 
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVip, user.id]); // user.id ensures it re-runs if a different user's popup is shown

  return (
    <div
      className={cn(
        "w-72", 
        isVip ? "rounded-lg p-0.5 animate-background-pan shadow-[0_0_15px_2px_hsl(var(--accent)/0.5)]" : ""
      )}
      style={isVip ? gradientStyle : {}}
    >
      <div className={cn(
        "flex flex-col bg-card overflow-hidden",
        isVip ? "rounded-[calc(var(--radius)-2px)]" : "rounded-lg border border-border shadow-xl" // Inner card slightly smaller radius for VIP
      )}>
        <div className="relative h-20 w-full">
          <Image
            src={user.coverImageUrl || "https://placehold.co/288x80.png"}
            alt={`${user.username} kullanıcısının kapak fotoğrafı`}
            data-ai-hint={user.coverDataAiHint || (user.coverImageUrl && user.coverImageUrl.includes('placehold.co') ? "abstract banner" : undefined)}
            layout="fill"
            objectFit="cover"
            priority
          />
        </div>
        <div className="relative flex flex-col items-center p-4">
          <div className="-mt-10 z-10">
            <Avatar className="h-16 w-16 border-4 border-card shadow-md">
              <AvatarImage src={user.avatarUrl || `https://placehold.co/64x64.png`} alt={user.username} data-ai-hint={user.dataAiHint || "user avatar"}/>
              <AvatarFallback className="text-xl">{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-card-foreground">{user.username}</h3>
          {user.rank && (
            <p className="text-xs text-accent font-medium flex items-center">
              <ShieldCheck className="h-3.5 w-3.5 mr-1" />
              {user.rank}
            </p>
          )}
          <div className="mt-1">
            <PointsDisplay points={user.points} />
          </div>
          {user.description && (
            <p className="mt-2 text-xs text-muted-foreground text-center line-clamp-2 h-[2.5em]">
              {user.description}
            </p>
          )}
          <Button asChild variant="outline" size="sm" className="mt-4 w-full">
            <Link href={`/profile/${user.id}`}>
              Profili Görüntüle <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePopup;

