
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pazar Yeri - PixiumGame',
  description: 'PixiumGame Pazar Yeri - Alım, satım ve takas işlemleri için topluluk alanı.',
};

export default function MarketPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <ShoppingCart className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Pazar Yeri</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              Oyun içi eşyalarınızı, hesaplarınızı veya hizmetlerinizi alıp satabileceğiniz topluluk pazarımız.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              Pazar Yeri özelliğimiz şu anda geliştirme aşamasındadır. Yakında burada güvenli bir şekilde alım-satım ve takas yapabileceksiniz.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Güncellemeler için bizi takip etmeye devam edin!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
