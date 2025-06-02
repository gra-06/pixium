
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Garantörlük Hizmetleri - PixiumGame',
  description: 'PixiumGame Pazar Yeri\'nde güvenli alışverişler için garantörlük hizmetleri.',
};

export default function GuaranteePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Garantörlük Hizmetleri</CardTitle>
            <CardDescription className="text-muted-foreground mt-2 text-lg">
              Pazar yerimizdeki alım-satım işlemlerinizde güvenliği sağlamak için sunduğumuz aracılık hizmeti.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center p-6 md:p-8">
            <p className="text-foreground/90 leading-relaxed">
              Garantörlük hizmetimiz, Pazar Yeri aktif olduğunda devreye girecektir. Bu sayede dolandırıcılık riskini en aza indirerek güvenle ticaret yapabileceksiniz.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Detaylar yakında duyurulacaktır.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
