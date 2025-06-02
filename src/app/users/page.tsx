
import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input'; 
import { Users as UsersIcon, Star, ShieldCheck } from 'lucide-react';
import PointsDisplay from '@/components/gamification/PointsDisplay';

export default async function UsersPage() {
  const users: User[] = [...mockUsers].sort((a, b) => b.points - a.points); 

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-headline text-primary">Topluluk Üyeleri</h1>
        <p className="text-muted-foreground mt-3 text-lg">
          Nexus Hub'ın harika oyuncularıyla tanışın!
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id} className="bg-card hover:shadow-lg transition-shadow duration-200 flex flex-col">
            <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
              <Link href={`/profile/${user.id}`} className="block mb-3">
                <Avatar className="h-24 w-24 border-4 border-primary hover:border-accent transition-colors">
                  <AvatarImage src={user.avatarUrl || `https://placehold.co/100x100.png`} alt={user.username} data-ai-hint="user avatar"/>
                  <AvatarFallback className="text-2xl">{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
              <Link href={`/profile/${user.id}`}>
                <h3 className="font-headline text-xl text-foreground hover:text-primary transition-colors">{user.username}</h3>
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
                <PointsDisplay points={user.points} />
              </div>
              <p className="text-sm text-muted-foreground mt-4 line-clamp-2 h-[2.5em] flex-grow">
                {user.description || 'Açıklama sağlanmamış.'}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Üyeler - Nexus Hub',
  description: 'Nexus Hub topluluk üyelerinin listesine göz atın.',
};
