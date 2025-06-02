
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Building } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Şirket Bilgileri - PixiumGame',
  description: 'PixiumGame\'i geliştiren ekip ve şirketimiz hakkında daha fazla bilgi.',
};

export default function CompanyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Building className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Şirketimiz</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              PixiumGame platformunun arkasındaki vizyon ve ekip.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8 text-foreground/90 leading-relaxed">
            <p className="mb-4">
              PixiumGame, [Şirket Adınız/Grup Adınız] tarafından oyuncu topluluklarını bir araya getirmek ve oyun kültürünü zenginleştirmek amacıyla kurulmuştur. 
            </p>
            <p className="mb-4">
              Tutkulu oyunculardan oluşan ekibimiz, kullanıcı dostu, eğlenceli ve yenilikçi bir platform sunmak için sürekli çalışmaktadır.
            </p>
             <p className="text-muted-foreground mt-4 text-sm text-center">
              Daha fazla bilgi veya kariyer fırsatları için bizimle iletişime geçebilirsiniz.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
