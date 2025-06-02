
import type { User } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import { cn } from '@/lib/utils';

interface UserProfilePopupProps {
  user: User;
}

const UserProfilePopup = ({ user }: UserProfilePopupProps) => {
  if (!user) return null;

  return (
    <div
      className={cn(
        "w-72 rounded-lg p-0.5", // Padding for border thickness
        "bg-gradient-to-r from-primary via-accent to-secondary", // Animated gradient background
        "bg-[length:200%_auto]", // Gradient size for smooth panning
        "animate-background-pan", // Apply the Tailwind animation
        "shadow-[0_0_12px_1px_hsl(var(--accent)/0.5)]" // Neon glow effect
      )}
    >
      <div className="flex flex-col rounded-md bg-card overflow-hidden"> {/* Inner content card */}
        <div className="relative h-20 w-full">
          <Image
            src={user.coverImageUrl || "https://placehold.co/288x80.png"}
            alt={`${user.username} kullanıcısının kapak fotoğrafı`}
            data-ai-hint={user.coverImageUrl ? "user cover" : "abstract banner"}
            layout="fill"
            objectFit="cover"
            priority // Consider adding priority if this image is important for LCP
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
