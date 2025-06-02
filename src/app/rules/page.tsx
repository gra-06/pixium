import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Users, MessageCircle, AlertOctagon, CheckSquare, BookOpen } from 'lucide-react';

export default function RulesPage() {
  const rules = [
    { 
      icon: ShieldAlert, 
      title: "Saygı ve Nezaket", 
      content: "Tüm üyelere saygılı davranın. Kişisel saldırılar, taciz, nefret söylemi veya ayrımcı ifadeler tolere edilmeyecektir. Herkes için pozitif ve hoş bir ortam sağlayın." 
    },
    { 
      icon: MessageCircle, 
      title: "Konu Dışına Çıkmayın", 
      content: "Tartışmaları forum kategorisi ve konusuyla ilgili tutun. Konu dışı gönderiler taşınabilir veya kaldırılabilir. Yeni tartışmalar için yeni konular oluşturun." 
    },
    { 
      icon: AlertOctagon, 
      title: "Yasaklı İçerik", 
      content: "Yasadışı, zararlı, cinsel içerikli veya korsan içerik yayınlamayın. Bu tür içeriklere bağlantılar da dahildir. Belirlenmiş alanlar dışında spam, reklam ve kendi kendine tanıtım genellikle yasaktır." 
    },
    { 
      icon: CheckSquare, 
      title: "Spoiler Politikası", 
      content: "Başkaları için oyunları, filmleri veya dizileri bozabilecek herhangi bir içerik için spoiler etiketleri kullanın. Spoiler'ın ne hakkında olduğunu açıkça belirtin." 
    },
    { 
      icon: Users, 
      title: "Hesap Sorumluluğu", 
      content: "Hesabınızdaki tüm etkinliklerden siz sorumlusunuz. Hesap bilgilerinizi paylaşmayın. Birden fazla hesap oluşturmaya izin verilmez." 
    },
     { 
      icon: BookOpen, 
      title: "Moderasyon ve Uygulama", 
      content: "Moderatörler sağlıklı bir topluluk sürdürmeye yardımcı olmak için buradalar. Talimatlarını izleyin. Moderatörler tarafından alınan kararlara saygı gösterilmelidir. Bir moderasyon eylemiyle ilgili bir sorununuz varsa, bir yöneticiyle özel olarak iletişime geçin. Bu kuralların ihlali uyarılar, içerik kaldırma, geçici askıya alma veya kalıcı yasaklama ile sonuçlanabilir." 
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-headline text-primary">Forum Kuralları & Yönergeleri</h1>
        <p className="text-muted-foreground mt-3 text-lg">
          Nexus Hub'daki tüm üyeler için olumlu bir deneyim sağlamak amacıyla lütfen bunları dikkatlice okuyun.
        </p>
      </header>

      <div className="space-y-6">
        {rules.map((rule, index) => (
          <Card key={index} className="bg-card shadow-lg">
            <CardHeader className="flex flex-row items-center gap-3">
              <rule.icon className="h-8 w-8 text-accent flex-shrink-0" />
              <CardTitle className="font-headline text-2xl text-foreground">{rule.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 leading-relaxed">{rule.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-10 text-center text-muted-foreground">
        Bu kurallar değişebilir. Önemli güncellemeler duyurulacaktır. Nexus Hub'a katılarak bu kurallara uymayı kabul etmiş olursunuz.
      </p>
    </div>
  );
}

export const metadata = {
  title: 'Forum Kuralları - Nexus Hub',
  description: 'Nexus Hub forumları için topluluk yönergeleri ve kuralları.',
};
