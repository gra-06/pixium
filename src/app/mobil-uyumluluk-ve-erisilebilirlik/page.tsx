
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, ArrowUpCircle, Hand, Zap, Accessibility, CheckCircle } from 'lucide-react';

export default function MobileAccessibilityPage() {
  const features = [
    { 
      icon: Smartphone, 
      title: "Tüm Cihazlarda Kusursuz Çalışan Duyarlı Tasarım", 
      content: "Platformumuz, masaüstü bilgisayarlardan tabletlere ve akıllı telefonlara kadar tüm ekran boyutlarında ve cihazlarda sorunsuz bir kullanıcı deneyimi sunar." 
    },
    { 
      icon: ArrowUpCircle, 
      title: "\"Mobil Öncelikli\" (Mobile-First) Tasarım Yaklaşımı", 
      content: "Tasarım sürecimizde öncelikle mobil kullanıcıların ihtiyaçlarını göz önünde bulundurarak, daha sonra masaüstü deneyimini zenginleştiriyoruz. Bu, tüm kullanıcılar için optimize edilmiş bir temel sağlar." 
    },
    { 
      icon: Hand, 
      title: "Dokunmatik Ekranlar İçin Optimize Edilmiş Etkileşim Alanları", 
      content: "Düğmeler, bağlantılar ve diğer etkileşimli öğeler, dokunmatik ekranlarda kolay kullanım için yeterli büyüklükte ve aralıktadır." 
    },
    { 
      icon: Zap, 
      title: "Mobil Cihazlar İçin Hızlı Sayfa Yükleme Süreleri", 
      content: "Optimize edilmiş görseller, verimli kod yapısı ve modern web teknolojileri sayesinde mobil cihazlarda bile sayfalarımız hızla yüklenir." 
    },
    { 
      icon: Accessibility, 
      title: "Web Erişilebilirlik Standartlarına (WCAG) Uyum", 
      content: (
        <ul className="space-y-2 list-inside">
          <li className="flex items-start">
            <CheckCircle className="h-5 w-5 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
            <span>Okunabilir yazı tipleri ve yeterli renk kontrastları ile tüm kullanıcılar için net bir görünüm.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="h-5 w-5 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
            <span>Tam klavye navigasyonu desteği, fareye alternatif olarak platformu kullanmayı mümkün kılar.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="h-5 w-5 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
            <span>Ekran okuyucu yazılımlarla uyumluluk sayesinde görme engelli kullanıcılar için erişilebilir bir deneyim.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="h-5 w-5 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
            <span>Görseller için anlamlı alternatif metin (alt text) desteği.</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="h-5 w-5 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
            <span>Doğru etiketlenmiş form elemanları ile kolay ve anlaşılır veri girişi.</span>
          </li>
        </ul>
      )
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-headline text-primary">Mobil Uyumluluk & Erişilebilirlik</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Herkes için erişilebilir ve tüm cihazlarda mükemmel bir deneyim sunan bir platform.
          </p>
        </header>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <feature.icon className="h-8 w-8 text-accent flex-shrink-0" />
                <CardTitle className="font-headline text-2xl text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {typeof feature.content === 'string' ? (
                  <p className="text-foreground/90 leading-relaxed">{feature.content}</p>
                ) : (
                  <div className="text-foreground/90 leading-relaxed">{feature.content}</div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-10 text-center text-muted-foreground">
          Kullanıcı deneyimini herkes için en üst düzeye çıkarmak önceliğimizdir.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Mobil Uyumluluk ve Erişilebilirlik - PixiumGame',
  description: 'PixiumGame\'in mobil uyumluluk ve web erişilebilirlik özellikleri hakkında bilgi edinin.',
};
