
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Send } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'İletişim - PixiumGame',
  description: 'PixiumGame ekibiyle iletişime geçin. Soru, öneri ve işbirliği talepleriniz için.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Send className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Bize Ulaşın</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              Soru, öneri, şikayet veya işbirliği talepleriniz için bizimle iletişime geçebilirsiniz.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              İletişim formumuz veya e-posta adresimiz yakında burada yer alacaktır. 
            </p>
             <p className="text-muted-foreground mt-4 text-sm">
              Size en kısa sürede geri dönüş yapacağız.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
