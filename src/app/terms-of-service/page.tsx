
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollText } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları - PixiumGame',
  description: 'PixiumGame forumunun kullanım koşulları ve hizmet şartları.',
};

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <ScrollText className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Kullanım Koşulları</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm prose-invert max-w-none text-foreground/90 p-6 md:p-8">
            <p className="text-muted-foreground text-center mb-6">Son Güncelleme: [GG/AA/YYYY]</p>

            <h2>1. Kabul</h2>
            <p>
              PixiumGame ("Platform", "biz", "bizim") web sitesine ve hizmetlerine erişerek veya bunları kullanarak, bu Kullanım Koşullarını ("Koşullar") okuduğunuzu, anladığınızı ve bunlara bağlı kalmayı kabul ettiğinizi beyan edersiniz. Bu Koşulları kabul etmiyorsanız, Platformu kullanmamalısınız.
            </p>

            <h2>2. Platformun Kullanımı</h2>
            <p>
              Platformu yalnızca yasal amaçlarla ve bu Koşullara uygun olarak kullanmayı kabul edersiniz. Şunları yapmamayı kabul edersiniz:
            </p>
            <ul>
              <li>Herhangi bir yasa dışı faaliyette bulunmak veya başkalarını bu tür faaliyetlere teşvik etmek.</li>
              <li>Başkalarının haklarını ihlal eden, taciz edici, iftira niteliğinde, müstehcen veya başka bir şekilde sakıncalı materyal yayınlamak.</li>
              <li>Virüs, Truva atı veya diğer zararlı veya yıkıcı bileşenler içeren materyal yüklemek.</li>
              <li>Platformun düzgün çalışmasına müdahale etmek veya müdahale etmeye çalışmak.</li>
              <li>Platformun herhangi bir bölümüne yetkisiz erişim sağlamaya çalışmak.</li>
              <li>Platformun güvenlik özelliklerini atlatmaya veya devre dışı bırakmaya çalışmak.</li>
            </ul>

            <h2>3. Kullanıcı İçeriği</h2>
            <p>
              Platforma gönderdiğiniz, yüklediğiniz, yayınladığınız veya başka bir şekilde kullanıma sunduğunuz tüm içerikten ("Kullanıcı İçeriği") yalnızca siz sorumlusunuz. Kullanıcı İçeriğinizin doğru, yasalara uygun olduğunu ve üçüncü tarafların haklarını ihlal etmediğini beyan ve garanti edersiniz.
            </p>
            <p>
              Platforma Kullanıcı İçeriği göndererek, bize bu içeriği Platformu işletmek, tanıtmak ve iyileştirmek amacıyla kullanmak, çoğaltmak, dağıtmak, türev çalışmalarını hazırlamak, sergilemek ve icra etmek için dünya çapında, münhasır olmayan, telifsiz, alt lisanslanabilir ve devredilebilir bir lisans vermiş olursunuz.
            </p>
            <p>
              Uygunsuz, saldırgan veya bu Koşulları ihlal eden Kullanıcı İçeriğini kendi takdirimize bağlı olarak kaldırma veya değiştirme hakkını saklı tutarız.
            </p>

            <h2>4. Fikri Mülkiyet</h2>
            <p>
              Platform ve metin, grafik, logo, ikon, resim, ses klibi, dijital indirme ve yazılım dahil olmak üzere orijinal içeriği, özellikleri ve işlevselliği PixiumGame'e veya lisans verenlerine aittir ve uluslararası telif hakkı, ticari marka, patent, ticari sır ve diğer fikri mülkiyet veya mülkiyet hakları yasalarıyla korunmaktadır.
            </p>

            <h2>5. Sorumluluğun Reddi</h2>
            <p>
              Platform "olduğu gibi" ve "mevcut olduğu gibi" esasına göre sağlanır. Platformun işletiminin kesintisiz veya hatasız olacağına dair açık veya zımni hiçbir beyanda bulunmuyor veya garanti vermiyoruz. Platformu kullanımınızın riskinin size ait olduğunu açıkça kabul edersiniz.
            </p>

            <h2>6. Sorumluluğun Sınırlandırılması</h2>
            <p>
              Yasaların izin verdiği ölçüde, PixiumGame, yöneticileri, çalışanları veya temsilcileri, Platformu kullanımınızdan veya kullanamamanızdan kaynaklanan doğrudan, dolaylı, arızi, özel, sonuçsal veya cezai zararlardan (kar kaybı, veri kaybı veya diğer zararlar dahil ancak bunlarla sınırlı olmamak üzere) sorumlu olmayacaktır.
            </p>

            <h2>7. Değişiklikler</h2>
            <p>
              Bu Koşulları zaman zaman kendi takdirimize bağlı olarak değiştirme veya güncelleme hakkını saklı tutarız. Herhangi bir değişiklikten haberdar olmak için bu Koşulları periyodik olarak gözden geçirmeniz sizin sorumluluğunuzdadır. Koşullardaki herhangi bir revizyondan sonra Platformu kullanmaya devam etmeniz, bu değişiklikleri kabul ettiğiniz anlamına gelir.
            </p>

            <h2>8. Fesih</h2>
            <p>
              Bu Koşulları ihlal etmeniz de dahil olmak üzere herhangi bir nedenle, önceden bildirimde bulunmaksızın veya yükümlülük altına girmeksizin Platforma erişiminizi derhal feshetme veya askıya alma hakkını saklı tutarız.
            </p>

            <h2>9. Uygulanacak Hukuk</h2>
            <p>
              Bu Koşullar, kanunlar ihtilafı hükümlerine bakılmaksızın [Yetkili Ülke/Eyalet] yasalarına göre yönetilecek ve yorumlanacaktır.
            </p>

            <h2>10. Bize Ulaşın</h2>
            <p>
              Bu Kullanım Koşulları hakkında sorularınız varsa, lütfen bizimle [e-posta adresiniz veya iletişim formunuzun linki] adresinden iletişime geçin.
            </p>
            <p className="text-sm text-muted-foreground mt-8">
              Bu belge yalnızca bir şablondur ve özel ihtiyaçlarınıza uyacak şekilde yasal danışmanlık alarak düzenlenmelidir.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
