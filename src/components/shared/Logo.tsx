import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="text-3xl font-headline font-bold text-primary hover:text-accent transition-colors">
      Nexus Hub
    </Link>
  );
};

export default Logo;
