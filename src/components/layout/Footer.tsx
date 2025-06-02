
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8 text-muted-foreground">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} PixiumGame. Tüm hakları saklıdır.
        </p>
        <p className="text-xs mt-1">
          Canlı bir oyuncu topluluğu forumu.
        </p>
        <nav className="mt-4 text-xs">
          <Link href="/privacy-policy" className="hover:text-primary transition-colors mx-2">
            Gizlilik Politikası
          </Link>
          <span className="opacity-50">|</span>
          <Link href="/terms-of-service" className="hover:text-primary transition-colors mx-2">
            Kullanım Koşulları
          </Link>
          {/* Gelecekte eklenebilecek diğer linkler: SSS, İletişim vb. */}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
