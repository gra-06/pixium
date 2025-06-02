
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Eye, BarChartHorizontalBig, TrendingUp, TrendingDown, Users2, Percent } from 'lucide-react';
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Ziyaretçi Raporları - PixiumGame Admin',
  description: 'PixiumGame platformunun ziyaretçi istatistikleri ve analizleri.',
};

// Mock data for visitor stats - replace with real data fetching in a real app
const getVisitorStats = async () => {
  return {
    totalVisitors: 12345,
    uniqueVisitors: 8765,
    pageViews: 56789,
    avgSessionDuration: '5dk 32sn',
    bounceRate: 45.2, // percentage
    newVisitorRate: 60.5, // percentage
  };
};

export default async function VisitorReportsPage() {
  const stats = await getVisitorStats();

  const reportCards = [
    { title: 'Toplam Ziyaretçi', value: stats.totalVisitors.toLocaleString('tr-TR'), icon: Users, iconColor: 'text-blue-500', bgColor: 'bg-blue-500/10', change: '+12.5% geçen haftadan' },
    { title: 'Benzersiz Ziyaretçi', value: stats.uniqueVisitors.toLocaleString('tr-TR'), icon: Users2, iconColor: 'text-green-500', bgColor: 'bg-green-500/10', change: '+8.2% geçen haftadan' },
    { title: 'Sayfa Görüntüleme', value: stats.pageViews.toLocaleString('tr-TR'), icon: Eye, iconColor: 'text-purple-500', bgColor: 'bg-purple-500/10', change: '+15.1% geçen haftadan' },
    { title: 'Yeni Ziyaretçi Oranı', value: `${stats.newVisitorRate}%`, icon: Percent, iconColor: 'text-teal-500', bgColor: 'bg-teal-500/10', change: 'Hedef: >50%' },
  ];

  return (
    <div className="space-y-8">
      <header className="mb-6">
        <h1 className="text-4xl font-headline text-primary">Ziyaretçi Raporları</h1>
        <p className="text-muted-foreground mt-1">Platformunuzun ziyaretçi trafiğini ve etkileşimlerini analiz edin.</p>
      </header>

      {/* İstatistik Kartları */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Genel Bakış</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {reportCards.map((card) => {
            const CardIcon = card.icon;
            return (
              <Card 
                key={card.title} 
                className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105"
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-semibold text-foreground">{card.title}</CardTitle>
                  <div className={`p-2 rounded-full ${card.bgColor}`}>
                    <CardIcon className={`h-5 w-5 ${card.iconColor}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{card.value}</div>
                  <p className="text-xs text-muted-foreground pt-1">{card.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Grafik Alanı */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">Ziyaretçi Trendleri (Yakında)</h2>
        <Card className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105">
          <CardHeader className="flex flex-row items-center space-x-3 space-y-0 pb-2">
            <div className="p-3 rounded-full bg-muted/50">
              <BarChartHorizontalBig className="h-7 w-7 text-muted-foreground" />
            </div>
            <CardTitle className="text-xl font-semibold text-foreground">Günlük Ziyaretçi Grafiği</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Son 30 günün ziyaretçi sayısı trendleri burada bir grafik ile gösterilecektir.</p>
            <div className="mt-4 h-80 bg-muted/30 rounded-md flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Grafik Alanı (Yakında)</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-green-500"/> En Çok Görüntülenen Sayfalar
            </CardTitle>
            <CardDescription>Platformunuzda en çok ilgi çeken sayfalar.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="h-48 bg-muted/30 rounded-md flex items-center justify-center">
                 <p className="text-sm text-muted-foreground">Veri Alanı (Yakında)</p>
             </div>
          </CardContent>
        </Card>
        <Card className="group shadow-lg transition-all duration-300 transform-gpu group-hover:shadow-xl group-hover:scale-105">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <TrendingDown className="h-6 w-6 mr-2 text-red-500"/> En Yüksek Hemen Çıkma Oranına Sahip Sayfalar
            </CardTitle>
            <CardDescription>Kullanıcıların etkileşime girmeden terk ettiği sayfalar.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="h-48 bg-muted/30 rounded-md flex items-center justify-center">
                 <p className="text-sm text-muted-foreground">Veri Alanı (Yakında)</p>
             </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
