import { mockUsers } from '@/lib/placeholder-data';
import type { User } from '@/types';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input'; // For potential search/filter later
import { Users as UsersIcon, Star, ShieldCheck } from 'lucide-react';
import PointsDisplay from '@/components/gamification/PointsDisplay';

// This is a server component, so client-side filtering won't work directly here without re-fetching or client component.
// For now, it just lists users.

export default async function UsersPage() {
  // In a real app, this would be paginated and filterable.
  const users: User[] = [...mockUsers].sort((a, b) => b.points - a.points); // Sort by points desc

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-headline text-primary">Topluluk Üyeleri</h1>
        <p className="text-muted-foreground mt-3 text-lg">
          Nexus Hub'ın harika oyuncularıyla tanışın!
        </p>
      </header>

      {/* Placeholder for search/filter controls
      <div className="mb-6 p-4 bg-card rounded-lg shadow">
        <Input placeholder="Search members..." />
      </div> 
      */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id} className="bg-card hover:shadow-lg transition-shadow duration-200">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <Link href={`/profile/${user.id}`} className="block mb-3">
                <Avatar className="h-24 w-24 border-4 border-primary hover:border-accent transition-colors">
                  <AvatarImage src={user.avatarUrl || `https://placehold.co/100x100.png`} alt={user.username} data-ai-hint="user avatar"/>
                  <AvatarFallback className="text-2xl">{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              </Link>
              <Link href={`/profile/${user.id}`}>
                <h3 className="font-headline text-xl text-foreground hover:text-primary transition-colors">{user.username}</h3>
              </Link>
              <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                {user.role === 'admin' ? 'Yönetici' : user.role === 'moderator' ? 'Moderatör' : 'Üye'}
              </p>
              {user.rank && (
                <p className="text-xs text-accent mt-0.5 font-medium flex items-center">
                  <ShieldCheck className="h-3 w-3 mr-1" />
                  {user.rank}
                </p>
              )}
              <div className="mt-2">
                <PointsDisplay points={user.points} />
              </div>
              <p className="text-sm text-muted-foreground mt-3 line-clamp-2 h-[2.5em]">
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
