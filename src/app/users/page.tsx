
import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card'; 
import { Trophy, ShieldCheck } from 'lucide-react'; 
import PointsDisplay from '@/components/gamification/PointsDisplay';
import { cn } from '@/lib/utils';

export default async function UsersPage() {
  const users: User[] = [...mockUsers].sort((a, b) => b.points - a.points); 

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center bg-primary/10 p-4 rounded-full mb-6 mx-auto shadow-lg">
            <Trophy className="h-16 w-16 text-primary animate-pulse" />
          </div>
          <h1 className="text-5xl font-headline text-primary">Liderlik Tablosu</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Forumumuzun en aktif ve en çok katkıda bulunan üyelerini keşfedin!
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user, index) => (
            <Card 
              key={user.id} 
              className={cn(
                "group bg-card shadow-md hover:shadow-xl transition-all duration-300 flex flex-col transform-gpu",
                "group-hover:scale-105"
              )}
            >
              <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                <div className="mb-3 flex items-center gap-4">
                  <span className="text-3xl font-bold text-accent">#{index + 1}</span>
                  <Link href={`/profile/${user.id}`} className="block">
                    <Avatar className="h-24 w-24 border-4 border-primary group-hover:border-accent transition-colors">
                      <AvatarImage src={user.avatarUrl || `https://placehold.co/100x100.png`} alt={user.username} data-ai-hint={user.dataAiHint || "user avatar"}/>
                      <AvatarFallback className="text-2xl">{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </Link>
                </div>
                <Link href={`/profile/${user.id}`}>
                  <h3 className="font-headline text-xl text-foreground group-hover:text-primary transition-colors">{user.username}</h3>
                </Link>
                
                {user.rank && (
                  <p className="text-sm text-accent mt-1 font-semibold flex items-center drop-shadow-[0_0_3px_hsl(var(--accent))]">
                    <ShieldCheck className="h-4 w-4 mr-1.5" />
                    {user.rank}
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                  {user.role === 'admin' ? 'Yönetici' : user.role === 'moderator' ? 'Moderatör' : 'Üye'}
                </p>
                
                <div className="mt-3">
                  <PointsDisplay points={user.points} large />
                </div>
                <p className="text-sm text-muted-foreground mt-4 line-clamp-2 h-[2.em] flex-grow">
                  {user.description || 'Açıklama sağlanmamış.'}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Liderlik Tablosu - PixiumGame',
  description: 'PixiumGame forumunun liderlik tablosu. En çok puan toplayan üyeleri görün.',
};
