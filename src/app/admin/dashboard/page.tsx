
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MessageSquare, MessagesSquare, Trophy, Settings, Lightbulb, UserCog, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { mockUsers, mockTopics, mockPosts, mockContests } from '@/lib/placeholder-data';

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
    { title: 'Toplam Kullanıcı', value: totalUsers, icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
    { title: 'Toplam Konu', value: totalTopics, icon: MessageSquare, color: 'text-green-500', bgColor: 'bg-green-500/10' },
    { title: 'Toplam Gönderi', value: totalPosts, icon: MessagesSquare, color: 'text-purple-500', bgColor: 'bg-purple-500/10' },
    { title: 'Aktif Yarışmalar', value: activeContests, icon: Trophy, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
  ];

  const adminSections = [
    { title: 'Kullanıcı Yönetimi', description: 'Kullanıcıları görüntüleyin ve yönetin.', href: '/admin/users', icon: UserCog, color: 'text-indigo-500' },
    { title: 'AI İstem Önerileri', description: 'Forum için AI tabanlı istemler oluşturun.', href: '/admin/prompt-suggestions', icon: Lightbulb, color: 'text-teal-500' },
    { title: 'Raporlar (Yakında)', description: 'Detaylı platform analizleri ve raporları.', href: '#', icon: BarChart3, color: 'text-pink-500', disabled: true },
    { title: 'Genel Ayarlar (Yakında)', description: 'Platform ayarlarını yapılandırın.', href: '#', icon: Settings, color: 'text-orange-500', disabled: true },
  ];

  return (
    <div className="space-y-8">
      <header className="mb-6">
        <h1 className="text-4xl font-headline text-primary">Admin Kontrol Paneli</h1>
        <p className="text-muted-foreground mt-1">PixiumGame platformuna hoş geldiniz. Buradan genel istatistikleri görebilir ve yönetim araçlarına erişebilirsiniz.</p>
      </header>

      {/* İstatistik Kartları */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Genel Bakış</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card key={stat.title} className={`shadow-lg hover:shadow-xl transition-shadow duration-300 ${stat.bgColor}`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <StatIcon className={`h-6 w-6 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                  {/* <p className="text-xs text-muted-foreground">+20.1% from last month</p> */}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Yönetim Bölümleri */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Yönetim Araçları</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminSections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <Card key={section.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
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
                      {section.disabled ? 'Çok Yakında' : 'Sayfaya Git'}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      
      {/* Gelecekte eklenebilecek diğer bölümler için placeholder */}
      {/* 
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Son Aktiviteler</h2>
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <p className="text-muted-foreground">Burada son kayıt olan kullanıcılar, en son açılan konular vb. listelenebilir.</p>
          </CardContent>
        </Card>
      </section>
      */}
    </div>
  );
}
