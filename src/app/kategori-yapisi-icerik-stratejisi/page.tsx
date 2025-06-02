
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shapes, Gamepad2, Flame, MessagesSquare, LayoutList } from 'lucide-react';

export default function KategoriYapisiIcerikStratejisiPage() {
  const kategoriMimarisiFeatures = [
    {
      icon: Shapes,
      title: "Oyun Türlerine Göre Dinamik Kategori Oluşturma",
      content: "Strateji, RPG, FPS, spor gibi farklı oyun türlerine göre otomatik veya manuel olarak kategoriler oluşturularak, kullanıcıların ilgi alanlarına göre kolayca içerik bulması sağlanır."
    },
    {
      icon: Gamepad2,
      title: "Oyun Platformlarına Göre Dinamik Kategori Oluşturma",
      content: "PC, PlayStation, Xbox, Nintendo Switch, Mobil gibi farklı oyun platformları için özel kategori alanları oluşturularak, platforma özel tartışmaların ve yardımlaşmanın merkezi haline getirilir."
    },
    {
      icon: Flame,
      title: "Popüler Oyunlar ve Seriler İçin Özel Kategori Alanları",
      content: "Geniş oyuncu kitlesine sahip popüler oyunlar (örneğin, League of Legends, Valorant, GTA Serisi) veya oyun serileri için adanmış özel forum bölümleri oluşturularak, bu oyunların topluluklarının derinlemesine tartışmalar yapması sağlanır."
    },
    {
      icon: MessagesSquare,
      title: "Genel Tartışma ve Sohbet Alanları",
      content: "Oyun dünyası dışındaki genel konular, toplulukla ilgili duyurular veya serbest sohbetler için özel alanlar oluşturularak, kullanıcıların sadece oyun değil, genel konularda da etkileşimde bulunması teşvik edilir."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
          <LayoutList className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl font-headline text-primary">Forumun Kalbi: Kategori Yapısı ve İçerik Stratejisi</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Oyun odaklı bir topluluk için etkili bir kategori mimarisi ve içerik düzenlemesi nasıl olmalı?
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-3xl font-headline text-accent mb-6 text-center">Kategori Mimarisi Özellikleri</h2>
          <div className="space-y-6">
            {kategoriMimarisiFeatures.map((feature, index) => (
              <Card key={index} className="bg-card shadow-lg">
                <CardHeader className="flex flex-row items-center gap-3">
                  <feature.icon className="h-8 w-8 text-primary flex-shrink-0" />
                  <CardTitle className="font-headline text-2xl text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/90 leading-relaxed">{feature.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <p className="mt-10 text-center text-muted-foreground">
          Doğru kategori yapısı, kullanıcıların aradıklarını kolayca bulmalarını ve forumda aktif kalmalarını sağlar.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Kategori Yapısı ve İçerik Stratejisi - PixiumGame',
  description: 'PixiumGame için oyun odaklı forum kategori mimarisi ve içerik stratejisi özellikleri.',
};
