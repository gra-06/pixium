
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Users, MessageCircle, AlertOctagon, CheckSquare, BookOpen, EyeOff, CopyPlus, Drama, Handshake, Scale, Sparkles as PositiveIcon } from 'lucide-react'; 

export default function RulesPage() {
  const rules = [
    { 
      icon: ShieldAlert, 
      title: "Saygı ve Nezaket", 
      content: "Tüm üyelere, moderatörlere ve yöneticilere karşı her zaman saygılı ve nazik bir dil kullanılmalıdır. Kişisel saldırılar, hakaretler, küfürlü veya argo dil, aşağılayıcı yorumlar, tehditler ve her türlü taciz (cinsel taciz dahil) kesinlikle yasaktır. Herkes için pozitif ve hoş bir ortam sağlamak hepimizin sorumluluğundadır." 
    },
    { 
      icon: MessageCircle, 
      title: "Konu Dışına Çıkmayın (Off-Topic) ve Flood Yapmayın", 
      content: "Mesajlar, ilgili kategori ve konu başlığı altında yazılmalıdır. Bir konunun amacından sapan, alakasız mesajlar göndermekten veya aynı mesajı/konuyu tekrar tekrar açarak \"flood\" yapmaktan kaçınılmalıdır. Konu dışı mesajlar taşınabilir veya kaldırılabilir. Yeni tartışmalar için uygun kategoride yeni konular oluşturun." 
    },
    { 
      icon: AlertOctagon, 
      title: "Yasaklı İçerik ve Spam", 
      content: "Yasadışı, zararlı, cinsel içerikli (reşit olmayanları içeren veya rıza dışı materyaller kesinlikle yasaktır), şiddeti öven veya teşvik eden, nefret söylemi (ırkçılık, cinsiyetçilik, homofobi vb.) içeren ve telif hakkıyla korunan materyallerin (oyunlar, filmler, müzikler vb.) izinsiz paylaşımı kesinlikle yasaktır. Bu tür içeriklere bağlantılar da dahildir. Belirlenmiş alanlar dışında spam, reklam (kendi sitenizin/ürününüzün sürekli tanıtımı dahil) ve bot kullanımı yasaktır." 
    },
    { 
      icon: CheckSquare, 
      title: "Spoiler Politikası", 
      content: "Yeni çıkan veya popüler oyunlar, filmler, diziler veya kitaplar hakkında önemli olay örgülerini (spoiler) içeren mesajlar yazılırken, bu durum başlıkta veya mesajın başında açıkça belirtilmeli ve spoiler içeren kısım gizleme etiketleri (spoiler tags) içine alınmalıdır. Spoiler'ın ne hakkında olduğunu (örn: Oyun Adı - Son Görev) açıkça belirtin." 
    },
    { 
      icon: Users, 
      title: "Hesap Sorumluluğu ve Güvenliği", 
      content: "Hesabınızdaki tüm etkinliklerden siz sorumlusunuz. Hesap bilgilerinizi (şifrenizi) kimseyle paylaşmayın. Başkalarının hesaplarını kullanmaya çalışmak veya kendi hesabınızı başkasına kullandırmak yasaktır." 
    },
    {
      icon: CopyPlus,
      title: "Çoklu Hesap Kullanımı (Multi-Accounting)",
      content: "Genellikle, bir kullanıcının birden fazla forum hesabı oluşturması ve kullanması yasaktır. Bu, oylama sistemlerini manipüle etmeyi, yasaklardan kaçmayı veya yanıltıcı davranışlarda bulunmayı engellemek içindir. İstisnai durumlar için yönetimle iletişime geçilebilir."
    },
    {
      icon: EyeOff,
      title: "Gizlilik İhlalleri",
      content: "Başka kullanıcıların kişisel bilgilerini (gerçek isim, adres, telefon numarası, özel fotoğraflar, IP adresi vb.) onların açık rızası olmadan forumda paylaşmak kesinlikle yasaktır. Bu tür paylaşımlar ciddi yaptırımlarla sonuçlanacaktır."
    },
    {
      icon: Drama,
      title: "Trolleme ve Toksik Davranışlar",
      content: "Kasten kışkırtıcı, rahatsız edici, tartışmaları sabote etmeye yönelik (trolleme) veya genel olarak olumsuz ve yıkıcı (toksik) davranışlar sergilemek yasaktır. Yapıcı eleştirilerle kişisel saldırılar arasında net bir ayrım vardır."
    },
    {
      icon: BookOpen,
      title: "Kategoriye Özel Kurallar",
      content: "Bazı forum bölümleri (örneğin, \"Teknik Destek\", \"Turnuva Kayıtları\", \"Alım-Satım\") kendi özel işleyişlerine veya amaçlarına yönelik ek kurallar veya farklılaştırılmış yönergeler içerebilir. Lütfen bu bölümlere gönderi yapmadan önce ilgili kategori başlığındaki sabitlenmiş kuralları okuyun."
    },
    {
      icon: Handshake, 
      title: "Olumlu Davranışların Teşviki",
      content: "Forumumuz sadece yasaklardan ibaret değildir. Yapıcı eleştirilerde bulunmak, yeni üyelere yardımcı olmak, bilgi ve deneyimleri cömertçe paylaşmak, farklı görüşlere saygı duymak ve genel olarak pozitif bir atmosfer oluşturmak teşvik edilir. Unutmayın, bu topluluğu değerli kılan sizlersiniz!"
    },
    { 
      icon: Scale, 
      title: "Moderasyon ve Yaptırımlar", 
      content: "Moderatörler sağlıklı bir topluluk sürdürmeye yardımcı olmak için buradalar. Talimatlarını izleyin ve moderasyon kararlarına saygı gösterin. Bir moderasyon eylemiyle ilgili bir sorununuz varsa, özel mesaj yoluyla bir yöneticiyle iletişime geçin. Bu kuralların ihlali, ihlalin ciddiyetine ve tekrarına bağlı olarak uyarı, mesaj silme/düzenleme, belirli özelliklere erişimin kısıtlanması, geçici veya kalıcı olarak forumdan uzaklaştırma (banlama) gibi yaptırımlarla sonuçlanabilir." 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center bg-primary/10 p-4 rounded-full mb-6 mx-auto shadow-lg">
              <ShieldAlert className="h-16 w-16 text-primary"/>
          </div>
          <h1 className="text-5xl font-headline text-primary">Forum Kuralları & Yönergeleri</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            PixiumGame'deki tüm üyeler için olumlu, güvenli ve keyifli bir deneyim sağlamak amacıyla lütfen bu kuralları dikkatlice okuyun.
          </p>
        </header>

        <div className="space-y-6">
          {rules.map((rule, index) => (
            <Card key={index} className="bg-card shadow-lg border-border hover:border-accent/50 transition-colors duration-200">
              <CardHeader className="flex flex-row items-center gap-4 p-4 sm:p-6">
                <rule.icon className="h-10 w-10 sm:h-12 sm:w-12 text-accent flex-shrink-0" />
                <CardTitle className="font-headline text-2xl sm:text-3xl text-foreground">{rule.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <p className="text-foreground/90 leading-relaxed text-sm sm:text-base">{rule.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-12 text-center text-muted-foreground text-base">
          Bu kurallar zaman zaman güncellenebilir. Önemli değişiklikler forum üzerinden duyurulacaktır. PixiumGame'e katılarak bu kurallara uymayı kabul etmiş olursunuz.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Forum Kuralları - PixiumGame',
  description: 'PixiumGame forumları için topluluk yönergeleri, davranış kuralları ve etik ilkeler.',
};
