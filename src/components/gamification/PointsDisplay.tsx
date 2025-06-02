import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PointsDisplayProps {
  points: number;
  large?: boolean;
}

const PointsDisplay = ({ points, large = false }: PointsDisplayProps) => {
  return (
    <Badge 
      variant="outline" 
      className={`inline-flex items-center gap-1 border-accent text-accent ${large ? 'px-3 py-1.5 text-base' : 'px-2 py-1 text-xs'}`}
    >
      <Star className={large ? "h-5 w-5" : "h-4 w-4"} />
      <span>{points} Points</span>
    </Badge>
  );
};

export default PointsDisplay;
