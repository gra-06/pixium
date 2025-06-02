
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sosyal Alan - PixiumGame',
  description: 'PixiumGame topluluğunun sosyal medya hesapları ve etkinlikleri.',
};

export default function SocialPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Users className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Sosyal Alan</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              PixiumGame topluluğuyla çeşitli platformlarda bağlantı kurun ve etkinliklerimizden haberdar olun.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              Bu sayfa yakında Discord sunucumuz, Twitter, Instagram ve diğer sosyal medya hesaplarımızın bağlantılarını içerecektir.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Topluluğumuzla etkileşimde kalmak için bizi takip edin!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
