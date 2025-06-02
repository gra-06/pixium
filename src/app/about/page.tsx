
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Info } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hakkımızda - PixiumGame',
  description: 'PixiumGame\'in misyonu, vizyonu ve topluluğumuz hakkında bilgiler.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <Info className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Hakkımızda</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              PixiumGame topluluğunun arkasındaki hikaye ve hedeflerimiz.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8 text-foreground/90 leading-relaxed">
            <p className="mb-4">
              PixiumGame, oyuncuları bir araya getiren, bilgi paylaşımını teşvik eden ve canlı bir topluluk oluşturmayı amaçlayan bir platformdur. Misyonumuz, her türden oyuncu için samimi, eğlenceli ve bilgilendirici bir ortam sunmaktır.
            </p>
            <p className="mb-4">
              Vizyonumuz, Türkiye'nin en büyük ve en aktif oyun forumlarından biri olmak, oyuncuların seslerini duyurabilecekleri, yeni arkadaşlar edinebilecekleri ve oyun dünyasındaki en son gelişmelerden haberdar olabilecekleri bir merkez haline gelmektir.
            </p>
            <p>
              Bu platform, sizin gibi değerli üyelerimizin katkılarıyla büyümektedir. Fikirlerinizi, deneyimlerinizi ve tutkunuzu paylaşmaktan çekinmeyin!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
