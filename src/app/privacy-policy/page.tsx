
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası - PixiumGame',
  description: 'PixiumGame forumunun gizlilik politikası ve veri kullanımı hakkında bilgiler.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
              <FileText className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary">Gizlilik Politikası</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm prose-invert max-w-none text-foreground/90 p-6 md:p-8">
            <p className="text-muted-foreground text-center mb-6">Son Güncelleme: [GG/AA/YYYY]</p>
            
            <h2>1. Giriş</h2>
            <p>
              PixiumGame ("biz", "bizim" veya "Platform") olarak gizliliğinize değer veriyoruz. Bu Gizlilik Politikası, Platformumuzu ziyaret ettiğinizde veya hizmetlerimizi kullandığınızda kişisel bilgilerinizi nasıl topladığımızı, kullandığımızı, açıkladığımızı ve koruduğumuzu açıklamaktadır.
            </p>
            <p>
              Lütfen bu gizlilik politikasını dikkatlice okuyun. Bu gizlilik politikasının şartlarını kabul etmiyorsanız, lütfen Platforma erişmeyin.
            </p>

            <h2>2. Topladığımız Bilgiler</h2>
            <p>
              Sizinle etkileşim şeklinize bağlı olarak çeşitli şekillerde sizden bilgi toplayabiliriz. Toplayabileceğimiz bilgiler şunları içerir:
            </p>
            <h3>Kişisel Veriler</h3>
            <p>
              Platforma kaydolduğunuzda, forumlara katıldığınızda veya bizimle iletişime geçtiğinizde bize doğrudan sağladığınız kişisel olarak tanımlanabilir bilgiler (adınız, kullanıcı adınız, e-posta adresiniz, şifreniz (hashlenmiş olarak) ve isteğe bağlı olarak sağladığınız profil bilgileri gibi).
            </p>
            <h3>Türetilmiş Veriler</h3>
            <p>
              Sunucularımız, Platforma eriştiğinizde IP adresiniz, tarayıcı türünüz, işletim sisteminiz, erişim zamanlarınız ve Platforma gelmeden ve Platformdan ayrıldıktan hemen sonra görüntülediğiniz sayfalar gibi bilgileri otomatik olarak toplar.
            </p>
            <h3>Forum Etkinlik Verileri</h3>
            <p>
              Oluşturduğunuz konular, yazdığınız gönderiler, gönderdiğiniz özel mesajlar, aldığınız beğeniler ve diğer forum etkileşimleri.
            </p>

            <h2>3. Bilgilerinizin Kullanımı</h2>
            <p>
              Hakkınızda topladığımız bilgileri doğru, verimli ve kişiselleştirilmiş bir deneyim sağlamak için kullanırız. Özellikle, hakkınızda topladığımız bilgileri aşağıdaki amaçlarla kullanabiliriz:
            </p>
            <ul>
              <li>Hesabınızı oluşturmak ve yönetmek.</li>
              <li>Forum hizmetlerini sunmak ve yönetmek.</li>
              <li>Kullanıcı deneyimini kişiselleştirmek ve iyileştirmek.</li>
              <li>Platformumuzdaki etkinlikler hakkında sizi bilgilendirmek.</li>
              <li>Dolandırıcılığı izlemek ve önlemek, hizmet şartlarımızı uygulamak ve yasal yükümlülüklere uymak.</li>
              <li>İsteklerinize yanıt vermek ve size müşteri desteği sağlamak.</li>
            </ul>

            <h2>4. Bilgilerinizin Açıklanması</h2>
            <p>
              Hakkınızda topladığımız bilgileri belirli durumlarda açıklayabiliriz. Bilgileriniz aşağıdaki şekillerde açıklanabilir:
            </p>
            <h3>Yasa Gereği veya Hakları Korumak İçin</h3>
            <p>
              Yasal süreçlere uymak, hükümet taleplerine yanıt vermek, hizmet şartlarımızı uygulamak, kendi haklarımızı, gizliliğimizi, güvenliğimizi veya mülkiyetimizi ve/veya sizinkini veya başkalarınınkini korumak için bilgilerinizi açıklamanın gerekli olduğuna inanırsak.
            </p>
            <h3>Üçüncü Taraf Hizmet Sağlayıcıları</h3>
            <p>
              Veri barındırma, analiz, e-posta teslimi, müşteri hizmetleri ve pazarlama yardımı gibi hizmetleri bizim adımıza gerçekleştiren üçüncü taraf hizmet sağlayıcılarıyla bilgi paylaşabiliriz.
            </p>

            <h2>5. Çerezler ve Takip Teknolojileri</h2>
            <p>
              Platformu kişiselleştirmek ve deneyiminizi geliştirmek için çerezler, web işaretçileri, izleme pikselleri ve diğer izleme teknolojilerini kullanabiliriz. Platforma eriştiğinizde, kişisel bilgileriniz izleme teknolojisi kullanılarak toplanmaz. Çoğu tarayıcı varsayılan olarak çerezleri kabul edecek şekilde ayarlanmıştır. Çerezleri kaldırabilir veya reddedebilirsiniz, ancak bu tür bir eylemin Platformun kullanılabilirliğini ve işlevselliğini etkileyebileceğini unutmayın.
            </p>

            <h2>6. Veri Güvenliği</h2>
            <p>
              Kişisel bilgilerinizi korumaya yardımcı olmak için idari, teknik ve fiziksel güvenlik önlemleri kullanıyoruz. Bize sağladığınız kişisel bilgileri korumak için makul adımlar atmış olsak da, hiçbir güvenlik önleminin mükemmel veya aşılmaz olmadığını ve hiçbir veri iletim yönteminin herhangi bir müdahaleye veya başka tür bir kötüye kullanıma karşı garanti edilemeyeceğini lütfen unutmayın.
            </p>
            
            <h2>7. Çocukların Gizliliği</h2>
            <p>
              13 yaşın altındaki çocuklardan bilerek kişisel olarak tanımlanabilir bilgi toplamıyoruz veya onlara pazarlama yapmıyoruz. 13 yaşın altındaki bir çocuktan kişisel veri topladığımızı öğrenirsek, bu bilgiyi sistemlerimizden sileceğiz. 13 yaşın altındaki bir çocuktan veri toplamış olabileceğimizi düşünüyorsanız, lütfen bizimle iletişime geçin.
            </p>

            <h2>8. Bu Gizlilik Politikasındaki Değişiklikler</h2>
            <p>
              Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Güncellenmiş sürüm, güncellenmiş bir "Son Güncelleme" tarihi ile belirtilecek ve güncellenmiş sürüm erişilebilir hale geldiğinde geçerli olacaktır. Herhangi bir değişiklikten haberdar olmak için bu Gizlilik Politikasını periyodik olarak gözden geçirmenizi öneririz.
            </p>

            <h2>9. Bize Ulaşın</h2>
            <p>
              Bu Gizlilik Politikası hakkında sorularınız veya yorumlarınız varsa, lütfen bizimle [e-posta adresiniz veya iletişim formunuzun linki] adresinden iletişime geçin.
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
