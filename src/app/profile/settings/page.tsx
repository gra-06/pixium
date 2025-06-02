
'use client'; 

import ProfileSettingsForm from '@/components/profile/ProfileSettingsForm';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'; 
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ProfileSettingsPage() {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const [isLoadingUser, setIsLoadingUser] = React.useState(true);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = 'Profil Ayarları - PixiumGame';
    }
  }, []);

  useEffect(() => {
    if (currentUser !== undefined) {
      setIsLoadingUser(false);
      if (!currentUser) {
        router.push('/login?redirect=/profile/settings');
      }
    }
  }, [currentUser, router]);

  if (isLoadingUser) {
    return (
      <div className="container mx-auto px-4 py-8"> {/* Added container */}
        <div className="flex flex-col justify-center items-center min-h-[300px] text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">Kullanıcı bilgileri yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container mx-auto px-4 py-8"> {/* Added container */}
        <div className="max-w-md mx-auto mt-10 text-center">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center font-headline text-2xl text-destructive">
                <AlertCircle className="mr-2 h-6 w-6" /> Erişim Reddedildi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Profil ayarlarınızı görüntülemek için lütfen giriş yapın.
              </p>
              <Button asChild variant="link" className="text-primary">
                <Link href="/login?redirect=/profile/settings">
                  Giriş Yapmaya Git
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-2xl mx-auto">
        <ProfileSettingsForm currentUser={currentUser} />
      </div>
    </div>
  );
}
