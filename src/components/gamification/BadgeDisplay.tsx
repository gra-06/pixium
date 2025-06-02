import type { Badge as BadgeType } from '@/types';
import { Award, Star, ShieldCheck } from 'lucide-react'; // Example icons
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge as ShadBadge } from '@/components/ui/badge';


interface BadgeDisplayProps {
  badges: BadgeType[];
  large?: boolean;
}

const iconMap: { [key: string]: React.ElementType } = {
  Award: Award,
  Star: Star,
  ShieldCheck: ShieldCheck,
  Handshake: ShieldCheck, // Placeholder mapping
  default: Award,
};

const BadgeDisplay = ({ badges, large = false }: BadgeDisplayProps) => {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <TooltipProvider>
      <div className={`inline-flex items-center gap-1 ${large ? 'mt-2 flex-wrap justify-center' : ''}`}>
        {badges.map(badge => {
          const IconComponent = iconMap[badge.icon] || iconMap.default;
          return (
            <Tooltip key={badge.id}>
              <TooltipTrigger asChild>
                <ShadBadge 
                  variant="secondary" 
                  className={`cursor-default ${large ? 'px-2.5 py-1.5 text-sm' : 'px-1.5 py-0.5 text-xs'} bg-muted hover:bg-muted/80`}
                >
                  <IconComponent className={`${large ? 'h-5 w-5 mr-1.5' : 'h-3 w-3 mr-1'}`} />
                  {large ? badge.name : ''}
                </ShadBadge>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-popover text-popover-foreground">
                <p className="font-semibold">{badge.name}</p>
                <p className="text-xs">{badge.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
};

export default BadgeDisplay;
