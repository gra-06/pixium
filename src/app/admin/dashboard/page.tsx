
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MessageSquare, MessagesSquare, Trophy, Settings, Lightbulb, UserCog, BarChart3, LineChart, PieChart, ListChecks, Activity, BarChartHorizontalBig } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { mockUsers, mockTopics, mockPosts, mockContests } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Admin Kontrol Paneli - PixiumGame',
  description: 'PixiumGame platformunun genel yönetimi ve istatistikleri.',
};

// Mock data fetching for stats - in a real app, these would be API calls
const getTotalUsers = async () => mockUsers.length;
const getTotalTopics = async () => mockTopics.length;
const getTotalPosts = async () => mockPosts.length;
const getActiveContests = async () => mockContests.filter(c => c.status === 'active').length;


export default async function AdminDashboardPage() {
  const totalUsers = await getTotalUsers();
  const totalTopics = await getTotalTopics();
  const totalPosts = await getTotalPosts();
  const activeContests = await getActiveContests();

  const stats = [
    { title: 'Toplam Kullanıcı', value: totalUsers, icon: Users, iconColor: 'text-primary', iconBgColor: 'bg-primary/10', description: '+%5.2 geçen aydan' },
    { title: 'Toplam Konu', value: totalTopics, icon: MessageSquare, iconColor: 'text-accent', iconBgColor: 'bg-accent/10', description: '+%3.1 yeni bu hafta' },
    { title: 'Toplam Gönderi', value: totalPosts, icon: MessagesSquare, iconColor: 'text-sky-500', iconBgColor: 'bg-sky-500/10', description: '+%12.5 günlük ortalama' },
    { title: 'Aktif Yarışmalar', value: activeContests, icon: Trophy, iconColor: 'text-amber-500', iconBgColor: 'bg-amber-500/10', description: '2 yeni yarışma yakında' },
  ];

  const adminSections = [
    { title: 'Kullanıcı Yönetimi', description: 'Kullanıcıları görüntüleyin ve yönetin.', href: '/admin/users', icon: UserCog, color: 'text-indigo-500' },
    { title: 'AI İstem Önerileri', description: 'Forum için AI tabanlı istemler oluşturun.', href: '/admin/prompt-suggestions', icon: Lightbulb, color: 'text-teal-500' },
    { title: 'Detaylı Raporlar', description: 'Platform kullanım analizleri ve raporları.', href: '/admin/reports/visitors', icon: BarChart3, color: 'text-pink-500', disabled: false },
    { title: 'Genel Ayarlar (Yakında)', description: 'Platform ayarlarını yapılandırın.', href: '#', icon: Settings, color: 'text-orange-500', disabled: true },
  ];

  const placeholderChartSections = [
    { title: 'Ziyaretçi Raporu', icon: BarChartHorizontalBig, description: 'Haftalık ve aylık ziyaretçi trendleri burada görüntülenecek.' },
    { title: 'Platform Aktivitesi', icon: LineChart, description: 'Yeni konu, gönderi ve kayıt istatistikleri grafiği.' },
    { title: 'Popüler Kategoriler', icon: PieChart, description: 'En çok etkileşim alan kategorilerin dağılımı.' },
    { title: 'Son Aktiviteler', icon: ListChecks, description: 'Platformdaki son önemli olayların bir akışı.' },
  ];

  return (
    <div className="space-y-8">
      <header className="mb-6">
        <h1 className="text-4xl font-headline text-primary">Admin Kontrol Paneli</h1>
        <p className="text-muted-foreground mt-1">PixiumGame platformuna hoş geldiniz. Genel istatistikleri yönetin ve araçlara erişin.</p>
      </header>

      {/* İstatistik Kartları */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Genel Bakış</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card 
                key={stat.title} 
                className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105"
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">{stat.title}</CardTitle>
                  <div className={`p-2.5 rounded-full ${stat.iconBgColor}`}>
                     <StatIcon className={`h-5 w-5 ${stat.iconColor}`} />
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground pt-1">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Grafik/Rapor Yer Tutucuları */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {placeholderChartSections.slice(0, 2).map(section => {
            const SectionIcon = section.icon;
            return (
              <Card 
                key={section.title} 
                className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105"
              >
                <CardHeader className="flex flex-row items-center space-x-3 space-y-0 pb-2">
                   <div className="p-3 rounded-full bg-muted/50">
                    <SectionIcon className="h-7 w-7 text-muted-foreground" />
                   </div>
                  <CardTitle className="text-xl font-semibold text-foreground">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{section.description}</p>
                  <div className="mt-4 h-48 bg-muted/30 rounded-md flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Grafik Alanı (Yakında)</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {placeholderChartSections.slice(2, 4).map(section => {
            const SectionIcon = section.icon;
            return (
              <Card 
                key={section.title} 
                className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105"
              >
                 <CardHeader className="flex flex-row items-center space-x-3 space-y-0 pb-2">
                   <div className="p-3 rounded-full bg-muted/50">
                    <SectionIcon className="h-7 w-7 text-muted-foreground" />
                   </div>
                  <CardTitle className="text-xl font-semibold text-foreground">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{section.description}</p>
                  <div className="mt-4 h-32 bg-muted/30 rounded-md flex items-center justify-center">
                     <p className="text-sm text-muted-foreground">Veri Alanı (Yakında)</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>


      {/* Yönetim Bölümleri */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">Yönetim Araçları</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminSections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <Card 
                key={section.title} 
                className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-3 rounded-full bg-opacity-10 ${section.color.replace('text-', 'bg-')}/10`}>
                       <SectionIcon className={`h-7 w-7 ${section.color}`} />
                    </div>
                    <CardTitle className={`font-headline text-xl ${section.color}`}>{section.title}</CardTitle>
                  </div>
                   <CardDescription className="text-muted-foreground pt-1 text-sm">{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className={`w-full border-${section.color.split('-')[1]}-500 text-${section.color.split('-')[1]}-500 hover:bg-${section.color.split('-')[1]}-500/10 hover:text-${section.color.split('-')[1]}-500`} disabled={section.disabled}>
                    <Link href={section.href}>
                      {section.disabled ? 'Çok Yakında' : section.title === 'Detaylı Raporlar' ? 'Raporlara Git' : 'Sayfaya Git'}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
