import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Puzzle, TrendingUp, Smartphone, Search, ShieldCheck, LayoutGrid, DollarSign, Users as UsersIcon } from 'lucide-react'; // Renamed Users to UsersIcon to avoid conflict

export default function PlatformFeaturesPage() {
  const features = [
    { 
      icon: Puzzle, 
      title: "Özelleştirilebilirlik ve Eklenti Desteği", 
      content: "Platformun, ihtiyaçlarınıza göre özelleştirilebilmesi ve çeşitli eklentilerle işlevselliğinin artırılabilmesi önemlidir." 
    },
    { 
      icon: TrendingUp, 
      title: "Yüksek Performans ve Ölçeklenebilirlik", 
      content: "Kullanıcı sayısı arttıkça veya içerik hacmi büyüdükçe platformun performansını koruyabilmesi ve kolayca ölçeklenebilmesi gerekir." 
    },
    { 
      icon: Smartphone, 
      title: "Tam Mobil Uyumluluk (Duyarlı Tasarım)", 
      content: "Tüm cihazlarda (telefon, tablet, masaüstü) sorunsuz bir kullanıcı deneyimi sunan duyarlı bir tasarıma sahip olmalıdır." 
    },
    { 
      icon: Search, 
      title: "Gelişmiş SEO Yetenekleri", 
      content: "Arama motorlarında üst sıralarda yer almak için SEO dostu URL yapıları, meta etiket yönetimi ve otomatik site haritası gibi özellikler sunmalıdır." 
    },
    { 
      icon: ShieldCheck, 
      title: "Güçlü Güvenlik Önlemleri", 
      content: "SQL enjeksiyonu, XSS koruması gibi yaygın zafiyetlere karşı koruma ve spam/bot engelleme mekanizmalarına sahip olmalıdır." 
    },
     { 
      icon: LayoutGrid, 
      title: "Sezgisel Yönetici Paneli ve Kullanıcı Arayüzü", 
      content: "Hem yöneticilerin hem de kullanıcıların kolayca kullanabileceği, anlaşılır ve modern bir arayüze sahip olmalıdır." 
    },
    { 
      icon: DollarSign, 
      title: "Esnek Maliyet Yapısı", 
      content: "Platformun lisanslama, hosting ve olası eklenti maliyetleri açısından bütçenize uygun ve esnek seçenekler sunması önemlidir." 
    },
    { 
      icon: UsersIcon, 
      title: "Aktif Geliştirici Topluluğu Desteği ve Düzenli Güncellemeler", 
      content: "Platformun arkasında aktif bir geliştirici topluluğunun olması, sorunlarınıza hızlı çözüm bulmanızı sağlar ve düzenli güncellemelerle platform güvende kalır." 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-headline text-primary">Platform Seçimi Özellikleri</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Doğru forum platformunu seçerken göz önünde bulundurmanız gereken temel özellikler.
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
          Bu özellikler, projenizin başarısı için kritik öneme sahiptir. İhtiyaçlarınıza en uygun platformu seçmek için dikkatlice değerlendirin.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Platform Seçimi Özellikleri - PixiumGame',
  description: 'Bir forum veya topluluk platformu seçerken dikkat edilmesi gereken önemli özellikler.',
};
