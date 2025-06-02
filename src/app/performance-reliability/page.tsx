
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageDown, DatabaseZap, FileCog, Server, Globe, Database, ChevronsDownUp, ShieldCheck, Wrench, Copy, Bug } from 'lucide-react';

export default function PerformanceReliabilityPage() {
  const features = [
    { 
      icon: ImageDown, 
      title: "Otomatik Görsel Optimizasyonu", 
      content: "Yüklenen görsellerin boyutları otomatik olarak küçültülür, sıkıştırılır ve modern web formatlarına (örn. WebP) dönüştürülerek sayfa yükleme hızları artırılır." 
    },
    { 
      icon: DatabaseZap, 
      title: "Gelişmiş Önbellekleme Mekanizmaları", 
      content: "Hem tarayıcı tarafında hem de sunucu tarafında etkili önbellekleme stratejileri kullanılarak sık erişilen verilerin daha hızlı sunulması sağlanır." 
    },
    { 
      icon: FileCog, 
      title: "CSS ve JavaScript Dosyalarının Optimizasyonu", 
      content: "CSS ve JavaScript dosyaları küçültülür (minification) ve birleştirilerek (concatenation) dosya boyutları azaltılır ve istek sayısı düşürülür." 
    },
    { 
      icon: Server, 
      title: "Yüksek Performanslı Hosting Altyapısı Seçenekleri", 
      content: "Platform, hızlı ve güvenilir sunucularda barındırma seçenekleri sunar, bu da genel site performansını ve yanıt sürelerini iyileştirir." 
    },
    { 
      icon: Globe, 
      title: "İçerik Dağıtım Ağı (CDN) Entegrasyonu", 
      content: "Statik içeriklerin (görseller, scriptler, stil dosyaları) kullanıcılara coğrafi olarak en yakın sunuculardan dağıtılması sayesinde global erişim hızları artırılır." 
    },
    { 
      icon: Database, 
      title: "Veritabanı Optimizasyon Araçları", 
      content: "Veritabanı sorguları optimize edilir, indeksleme doğru şekilde kullanılır ve veritabanı performansı düzenli olarak izlenir." 
    },
    { 
      icon: ChevronsDownUp, 
      title: "Kademeli Yükleme (Lazy Loading) Desteği", 
      content: "Sayfadaki görsellerin ve diğer içeriklerin yalnızca kullanıcı ekranına geldikçe yüklenmesi sağlanarak ilk sayfa açılış hızları önemli ölçüde iyileştirilir." 
    },
    { 
      icon: ShieldCheck, 
      title: "Yüksek Uptime Oranı ve Kesintisiz Hizmet", 
      content: "Platform, %99.9 gibi yüksek bir çalışma süresi (uptime) hedefleyerek kullanıcıların siteye her zaman erişebilmesini amaçlar." 
    },
    { 
      icon: Wrench, 
      title: "Otomatik ve Manuel Sunucu Bakım Araçları", 
      content: "Sunucu sağlığının düzenli olarak izlenmesi, otomatik güncellemeler ve gerektiğinde hızlı müdahale imkanı sunan bakım araçları." 
    },
    { 
      icon: Copy, 
      title: "Yedekli Sistem Altyapısı", 
      content: "Olası donanım arızalarına veya kesintilere karşı kritik sistem bileşenlerinin (sunucular, veritabanları) yedekli olarak çalışması sağlanır." 
    },
    { 
      icon: Bug, 
      title: "Gelişmiş Hata İzleme ve Raporlama Sistemi", 
      content: "Uygulamada oluşan hataların otomatik olarak yakalanıp geliştirici ekibine bildirilmesi, sorunların hızlıca tespit edilip çözülmesini sağlar." 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-headline text-primary">Performans ve Güvenilirlik Özellikleri</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Platformumuzun hızlı, stabil ve her zaman erişilebilir olmasını sağlayan temel teknik özellikler.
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
                <p className="text-foreground/90 leading-relaxed">{feature.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-10 text-center text-muted-foreground">
          Bu özellikler, kullanıcılarınıza kesintisiz ve yüksek performanslı bir deneyim sunmamızı sağlar.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Performans ve Güvenilirlik - PixiumGame',
  description: 'PixiumGame\'in performans ve güvenilirlik odaklı teknik altyapı özelliklerini keşfedin.',
};
