
import type { User } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, Gamepad2, ExternalLink, ShieldCheck, Twitch, MessageSquare as DiscordIcon } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import BadgeDisplay from '@/components/gamification/BadgeDisplay';
import Image from 'next/image';

interface UserProfileCardProps {
  user: User;
}

const UserProfileCard = ({ user }: UserProfileCardProps) => {
  const roleText = user.role === 'admin' ? 'Yönetici' : user.role === 'moderator' ? 'Moderatör' : 'Değerli Üye';

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'steam':
        return <Gamepad2 className="h-4 w-4" />;
      case 'psn':
        return <Gamepad2 className="h-4 w-4" />; // Placeholder, consider a PS icon if available
      case 'xbox':
        return <Gamepad2 className="h-4 w-4" />; // Placeholder, consider an Xbox icon
      case 'nintendo':
        return <Gamepad2 className="h-4 w-4" />; // Placeholder
      case 'twitch':
        return <Twitch className="h-4 w-4" />;
      case 'discord':
        return <DiscordIcon className="h-4 w-4" />;
      default:
        return <Gamepad2 className="h-4 w-4" />;
    }
  };

  return (
    <Card className="overflow-hidden shadow-xl">
      <div className="bg-gradient-to-r from-primary via-purple-500 to-accent h-32 md:h-40 relative">
         <Image 
            src={user.coverImageUrl || "https://placehold.co/1200x300.png"} 
            alt={`${user.username} profil kapağı`}
            data-ai-hint={user.coverImageUrl ? "user cover" : "abstract gaming"}
            className="w-full h-full object-cover opacity-70"
            layout="fill"
            objectFit="cover"
            priority={true}
          />
      </div>
      <CardHeader className="flex flex-col items-center text-center -mt-20 md:-mt-24 relative z-10">
        <Avatar className="h-32 w-32 md:h-40 md:w-40 border-4 border-background shadow-lg bg-card">
          <AvatarImage src={user.avatarUrl || `https://placehold.co/160x160.png`} alt={user.username} data-ai-hint={user.dataAiHint || "user avatar"} />
          <AvatarFallback className="text-4xl">{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <CardTitle className="font-headline text-4xl mt-4 text-primary">{user.username}</CardTitle>
        {user.rank && (
          <div className="mt-2 flex items-center text-lg text-accent font-bold drop-shadow-[0_0_4px_hsl(var(--accent))]">
            <ShieldCheck className="h-5 w-5 mr-2" />
            {user.rank}
          </div>
        )}
        <CardDescription className="text-muted-foreground text-sm mt-1">
          {roleText}
        </CardDescription>
        <div className="mt-3">
          <PointsDisplay points={user.points} large />
        </div>
      </CardHeader>
      <CardContent className="text-center space-y-6 px-4 md:px-8 pb-8">
        {user.description && <p className="text-foreground leading-relaxed">{user.description}</p>}
        
        <div className="text-sm text-muted-foreground flex items-center justify-center">
          <CalendarDays className="h-4 w-4 mr-2" />
          Katılım: {format(new Date(user.createdAt), "d MMMM yyyy", { locale: tr })}
        </div>

        {user.badges && user.badges.length > 0 && (
          <div>
            <h3 className="font-headline text-lg text-foreground mb-2">Başarımlar</h3>
            <BadgeDisplay badges={user.badges} large />
          </div>
        )}

        {user.linkedGameAccounts && user.linkedGameAccounts.length > 0 && (
          <div>
            <h3 className="font-headline text-lg text-foreground mb-3">Bağlı Hesaplar</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {user.linkedGameAccounts.map(account => (
                <a 
                  key={account.platform + account.accountId} 
                  href={account.url || '#'}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-xs hover:bg-accent hover:text-accent-foreground transition-colors"
                  title={`${account.platform} profili: ${account.accountId}`}
                >
                  {getPlatformIcon(account.platform)}
                  <span className="font-semibold">{account.platform}:</span> {account.accountId}
                  {account.url && <ExternalLink className="h-3 w-3 ml-1 opacity-70" />}
                </a>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UserProfileCard;
