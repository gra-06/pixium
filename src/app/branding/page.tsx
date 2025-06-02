
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Palette } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marka Kimliği - PixiumGame',
  description: 'PixiumGame logo, renk paleti ve marka kullanım yönergeleri.',
};

export default function BrandingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Palette className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Marka Kimliği</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              PixiumGame logosu, renkleri ve marka materyallerimizin doğru kullanımı hakkında bilgiler.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              Marka kitimiz ve kullanım yönergelerimiz yakında bu sayfada yayınlanacaktır. Logo ve diğer görsel materyallerimize buradan ulaşabileceksiniz.
            </p>
             <p className="text-muted-foreground mt-4 text-sm">
              İşbirlikleri ve medya talepleri için lütfen bizimle iletişime geçin.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
