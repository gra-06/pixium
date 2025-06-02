
import UserManagementClient from '@/components/admin/UserManagementClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kullanıcı Yönetimi - PixiumGame Admin',
  description: 'PixiumGame kullanıcılarını yönetin.',
};

export default async function UserManagementPage() {
  // In a real app, this page might need to be protected and fetch initial data server-side
  // For now, UserManagementClient will fetch and handle user data client-side.
  return (
    <div className="max-w-7xl mx-auto">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-primary/10 rounded-full">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="font-headline text-3xl text-primary">Kullanıcı Yönetimi</CardTitle>
              <CardDescription className="text-muted-foreground mt-1">
                Platformdaki tüm kullanıcıları görüntüleyin, düzenleyin ve yönetin.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 md:p-6">
          <UserManagementClient />
        </CardContent>
      </Card>
    </div>
  );
}
