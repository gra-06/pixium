
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllRankSets } from '@/lib/placeholder-data';
import type { RankSet, RankInfo } from '@/types';
import { ListChecks, Star as StarIcon } from 'lucide-react'; 

export default async function RanksPage() {
  const rankSets = await getAllRankSets();

  const getRankIcon = (rankName: string, rankSetIcon?: React.ElementType) => {
    if (rankName.toLowerCase().includes('elite') || rankName.toLowerCase().includes('fatihi') || rankName.toLowerCase().includes('lord') || rankName.toLowerCase().includes('imparator')) {
      return <StarIcon className="h-5 w-5 mr-2 text-yellow-400 flex-shrink-0" />;
    }
    if (rankSetIcon) {
      const SetIcon = rankSetIcon;
      return <SetIcon className="h-5 w-5 mr-2 text-accent flex-shrink-0" />;
    }
    return <ListChecks className="h-5 w-5 mr-2 text-muted-foreground flex-shrink-0" />;
  };

  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center bg-primary/10 p-4 rounded-full mb-6 mx-auto shadow-lg">
          <StarIcon className="h-16 w-16 text-primary animate-pulse" />
          </div>
          <h1 className="text-5xl font-headline text-primary tracking-tight">Forum Rütbeleri ve Seviyeleri</h1>
          <p className="text-muted-foreground mt-4 text-xl leading-relaxed">
            Topluluğumuza katkıda bulundukça kazanılabilecek çeşitli temalardaki rütbelerle tanışın. Her bir rütbe, forumdaki deneyiminizi ve uzmanlığınızı yansıtır!
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rankSets.map((set) => {
            const SetIcon = set.icon;
            return (
              <Card key={set.id} className="bg-card shadow-xl hover:shadow-accent/30 transition-shadow duration-300 ease-in-out flex flex-col">
                <CardHeader className="pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    {SetIcon && <SetIcon className="h-10 w-10 text-accent flex-shrink-0" />}
                    <CardTitle className="font-headline text-3xl text-primary">{set.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 flex-grow">
                  <ul className="space-y-4">
                    {set.ranks.map((rank: RankInfo) => (
                      <li key={rank.name} className="p-4 bg-muted/30 rounded-lg shadow-sm hover:bg-muted/70 transition-colors duration-200">
                        <div className="flex items-center">
                          {getRankIcon(rank.name, SetIcon)}
                          <div className="flex-1">
                            <h4 className="font-bold text-lg text-accent drop-shadow-[0_0_3px_hsl(var(--accent))] hover:drop-shadow-[0_0_5px_hsl(var(--accent))] transition-all">
                              {rank.name}
                            </h4>
                            {rank.description && (
                              <p className="text-muted-foreground text-sm mt-1">{rank.description}</p>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="mt-16 text-center text-muted-foreground text-lg">
          Forumda aktif olun, içerik üretin, başkalarına yardım edin ve bu destansı rütbeleri kazanın!
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Forum Rütbeleri - PixiumGame',
  description: 'PixiumGame forumunda kazanabileceğiniz tüm rütbe setlerini ve seviyelerini keşfedin.',
};
