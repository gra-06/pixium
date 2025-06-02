
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Megaphone } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reklam Ver - PixiumGame',
  description: 'PixiumGame platformunda markanızı veya ürününüzü tanıtın. Reklam seçeneklerimiz hakkında bilgi alın.',
};

export default function AdvertisePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Megaphone className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Reklam Verin</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              Geniş ve etkileşimli oyuncu kitlemize ulaşmak için PixiumGame'de reklam verin.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              Reklam seçeneklerimiz, sponsorluklar ve işbirlikleri hakkında detaylı bilgi almak için lütfen [reklam@pixiumgame.com](mailto:reklam@pixiumgame.com) (örnek e-posta) adresinden bizimle iletişime geçin.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Markanızı doğru kitleye ulaştırmanıza yardımcı olalım.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
