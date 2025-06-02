
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Feather, Network, Eye, Layers, BellRing, ChevronsDownUp, Palette, Settings2, Gamepad2 } from 'lucide-react';

export default function UxUiFeaturesPage() {
  const features = [
    { 
      icon: Feather, 
      title: "Basit, Anlaşılır ve Sade Arayüz", 
      content: "Kullanıcıların platformu kolayca anlamalarını ve kullanmalarını sağlayan, gereksiz karmaşıklıktan uzak bir arayüz." 
    },
    { 
      icon: Network, 
      title: "Kolay ve Mantıksal Gezinme Yapısı", 
      content: "Açık kategori hiyerarşisi, anlaşılır menüler ve \"breadcrumb\" (kırıntı) navigasyonu gibi öğelerle kullanıcıların sitede kaybolmadan istediklerine ulaşabilmesi." 
    },
    { 
      icon: Eye, 
      title: "Net Görsel Hiyerarşi", 
      content: "Önemli öğelerin (başlıklar, eylem çağrıları, uyarılar) renk, boyut, kontrast gibi görsel araçlarla vurgulanarak kullanıcı dikkatini doğru yönlendirmesi." 
    },
    { 
      icon: Layers, 
      title: "Tasarım ve İşlev Tutarlılığı", 
      content: "Platformun farklı bölümlerinde benzer tasarım dilinin ve etkileşim kalıplarının kullanılması, öğrenmeyi kolaylaştırır ve kullanıcı deneyimini iyileştirir." 
    },
    { 
      icon: BellRing, 
      title: "Anlık Kullanıcı Geri Bildirimleri", 
      content: "Kullanıcının yaptığı bir eyleme (örneğin, bir düğmeye tıklama, form gönderme) sistemin anında görsel veya metinsel bir tepki vermesi." 
    },
     { 
      icon: ChevronsDownUp, 
      title: "Aşamalı Gösterim (Progressive Disclosure)", 
      content: "Bilgilerin ve seçeneklerin aşamalı olarak sunulması, başlangıçta arayüzü basit tutarak karmaşıklığı azaltır ve kullanıcıyı bunaltmaz." 
    },
    { 
      icon: Palette, 
      title: "Oyun Temalı Görsel Tasarım Seçenekleri (İsteğe bağlı)", 
      content: "Kullanıcılara veya yöneticilere, forumun genel görünümünü oyunların estetiğine uygun temalarla özelleştirme imkanı sunulabilir." 
    },
    { 
      icon: Settings2, 
      title: "Özelleştirilebilir Klan/Takım Sayfaları, Turnuva Fikstürleri (İsteğe bağlı)", 
      content: "Klanlar veya takımlar için özel profil sayfaları, üyelerini sergileyebilecekleri alanlar ve turnuva yönetim araçları (fikstür, sonuç girişi vb.)." 
    },
    {
      icon: Gamepad2,
      title: "Oyun Odaklı Kullanıcı Profili Alanları",
      content: "Kullanıcıların favori oyunlarını, oyun içi başarımlarını (achievement), kullandıkları oyun platformu kimliklerini (Steam ID, PSN ID vb.) profillerinde belirtebilmeleri."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-headline text-primary">Kullanıcı Odaklı Tasarım (UX/UI) Özellikleri</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Mükemmel bir kullanıcı deneyimi için platformumuzda dikkat ettiğimiz temel UX/UI prensipleri ve özellikleri.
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
          Bu özellikler, kullanıcıların platformumuzda keyifli ve verimli bir zaman geçirmelerini sağlamak için tasarlanmıştır.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'UX/UI Özellikleri - PixiumGame',
  description: 'PixiumGame\'in kullanıcı deneyimi ve arayüz tasarımında öne çıkan özellikleri.',
};
