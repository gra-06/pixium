
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Lightbulb, BarChart3, ArrowLeftCircle, Settings } from 'lucide-react';
import Logo from '@/components/shared/Logo';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const adminNavItems = [
  { href: '/admin/dashboard', label: 'Kontrol Paneli', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Kullanıcı Yönetimi', icon: Users },
  { href: '/admin/prompt-suggestions', label: 'AI İstem Önerileri', icon: Lightbulb },
  { href: '/admin/reports/visitors', label: 'Ziyaretçi Raporları', icon: BarChart3 },
  // Gelecekte eklenecek diğer admin linkleri:
  // { href: '/admin/content', label: 'İçerik Yönetimi', icon: FileText },
  // { href: '/admin/contests', label: 'Yarışma Yönetimi', icon: Trophy },
  { href: '/admin/settings', label: 'Genel Ayarlar (Yakında)', icon: Settings, disabled: true },
];

const AdminSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground p-4 flex flex-col space-y-4 border-r border-sidebar-border shadow-lg">
      <div className="text-center mb-4">
        <Link href="/admin/dashboard" className="inline-block">
          <Logo />
        </Link>
        <h1 className="text-xl font-headline text-sidebar-primary mt-2">PixiumGame Admin</h1>
      </div>
      
      <Separator className="bg-sidebar-border" />

      <nav className="flex-grow">
        <ul className="space-y-2">
          {adminNavItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.disabled ? '#' : item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors',
                  item.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  pathname === item.href && !item.disabled ? 'bg-sidebar-primary text-sidebar-primary-foreground font-semibold shadow-md' : ''
                )}
                aria-disabled={item.disabled}
                onClick={(e) => item.disabled && e.preventDefault()}
              >
                <item.icon className={cn('h-5 w-5 flex-shrink-0', pathname === item.href && !item.disabled ? 'text-sidebar-primary-foreground' : 'text-sidebar-primary')} />
                <span className="text-sm">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <Separator className="bg-sidebar-border" />

      <div>
        <Link
          href="/"
          className="flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
        >
          <ArrowLeftCircle className="h-5 w-5 text-sidebar-primary" />
          <span>Ana Sayfaya Dön</span>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
