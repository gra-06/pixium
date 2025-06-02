
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getContests } from '@/lib/placeholder-data';
import type { Contest } from '@/types';
import { CalendarDays, Award as AwardIcon, Zap, Palette, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils'; 

// Dummy icon for Trophy if not available in lucide-react or to ensure it's always defined
const TrophyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

const iconMap: { [key: string]: React.ElementType } = {
  Award: AwardIcon,
  Palette: Palette, 
  Zap: Zap,
  default: AwardIcon,
};

function getStatusBadgeVariant(status: Contest['status']): "default" | "secondary" | "destructive" {
  switch (status) {
    case 'active':
      return 'default'; 
    case 'upcoming':
      return 'secondary'; 
    case 'past':
      return 'destructive'; 
    default:
      return 'secondary';
  }
}

function getStatusText(status: Contest['status']): string {
  switch (status) {
    case 'active':
      return 'Aktif';
    case 'upcoming':
      return 'Yakında';
    case 'past':
      return 'Geçmiş';
    default:
      return 'Bilinmiyor';
  }
}

function getStatusIcon(status: Contest['status']): React.ElementType {
  switch (status) {
    case 'active':
      return CheckCircle;
    case 'upcoming':
      return Clock;
    case 'past':
      return AlertTriangle; 
    default:
      return AwardIcon;
  }
}


export default async function ContestsPage() {
  const contests = await getContests();

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4 mx-auto">
          <TrophyIcon className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl font-headline text-primary">İçerik Yarışmaları</h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Yaratıcılığınızı sergileyin, toplulukla etkileşim kurun ve harika ödüller kazanın!
          </p>
        </header>

        {contests.length === 0 && (
          <p className="text-center text-muted-foreground text-lg">Şu anda aktif veya planlanmış bir yarışma bulunmamaktadır. Lütfen daha sonra tekrar kontrol edin!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contests.map((contest) => {
            const ContestIcon = contest.icon && typeof contest.icon !== 'string' ? contest.icon : (contest.icon && typeof contest.icon === 'string' && iconMap[contest.icon]) ? iconMap[contest.icon] : iconMap.default;
            const StatusIcon = getStatusIcon(contest.status);
            const isActive = contest.status === 'active';
            return (
              <Card 
                key={contest.id} 
                className={cn(
                  "group bg-card shadow-lg transition-all duration-300 flex flex-col transform-gpu",
                  "group-hover:scale-105",
                  isActive 
                    ? "ring-2 ring-primary shadow-primary/30 group-hover:shadow-primary/50" 
                    : "group-hover:shadow-xl group-hover:shadow-accent/20"
                )}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                      <ContestIcon className="h-10 w-10 text-accent flex-shrink-0 mr-3" />
                      <Badge variant={getStatusBadgeVariant(contest.status)} className="whitespace-nowrap">
                          <StatusIcon className="h-4 w-4 mr-1.5" />
                          {getStatusText(contest.status)}
                      </Badge>
                  </div>
                  <CardTitle className="font-headline text-2xl text-foreground">{contest.title}</CardTitle>
                  <CardDescription className="text-muted-foreground pt-1 h-20 overflow-hidden">{contest.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="text-sm space-y-2">
                    <div className="flex items-center text-muted-foreground">
                      <CalendarDays className="h-4 w-4 mr-2 text-primary" />
                      <span>{format(new Date(contest.startDate), "d MMMM yyyy", { locale: tr })} - {format(new Date(contest.endDate), "d MMMM yyyy", { locale: tr })}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <AwardIcon className="h-4 w-4 mr-2 text-primary" />
                      <span className="font-bold text-accent">{contest.prize}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  {isActive ? (
                      <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium">
                        <Link href={`/topic/create?contestTitle=${encodeURIComponent(contest.title)}`}>
                          Şimdi Katıl!
                        </Link>
                      </Button>
                    ) : (
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium" disabled>
                        {contest.status === 'upcoming' ? 'Yakında Başlıyor' : 'Yarışma Sona Erdi'}
                      </Button>
                    )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
        <p className="mt-10 text-center text-muted-foreground">
          Yeni yarışmalar için duyurularımızı takip edin!
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'İçerik Yarışmaları - PixiumGame',
  description: 'PixiumGame topluluğunun düzenlediği içerik yarışmalarına katılın ve ödüller kazanın.',
};
