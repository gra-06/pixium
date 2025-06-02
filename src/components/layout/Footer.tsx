const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-6 text-center text-muted-foreground">
      <div className="container mx-auto px-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Nexus Hub. Tüm hakları saklıdır.
        </p>
        <p className="text-xs mt-1">
          Canlı bir oyuncu topluluğu forumu.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
