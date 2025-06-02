
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BellRing, Inbox } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tüm Bildirimler - PixiumGame',
  description: 'PixiumGame platformundaki tüm bildirimlerinizi görüntüleyin.',
};

// This will be a client component eventually to fetch and display user's notifications
// For now, it's a static placeholder.
export default function AllNotificationsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <BellRing className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Tüm Bildirimler</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              Platformdaki tüm bildirimleriniz burada listelenecektir.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <Inbox className="h-20 w-20 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-foreground/90 leading-relaxed">
              Bu sayfa geliştirme aşamasındadır. Yakında tüm bildirim geçmişinizi burada görüntüleyebileceksiniz.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Anasayfadaki çan ikonundan son bildirimlerinize ulaşabilirsiniz.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
