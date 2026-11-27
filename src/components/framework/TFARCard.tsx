import type { TFARSection } from '@/types/framework';
import { Brain, Heart, Rocket, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TFARCardProps {
  title: string;
  data: TFARSection;
  variant: 'negative' | 'positive';
}

export const TFARCard = ({ title, data, variant }: TFARCardProps) => {
  const sections = [
    { key: 'thoughts', label: 'Thoughts', icon: Brain, data: data.thoughts },
    { key: 'feelings', label: 'Feelings', icon: Heart, data: data.feelings },
    { key: 'actions', label: 'Actions', icon: Rocket, data: data.actions },
    { key: 'results', label: 'Results', icon: Trophy, data: data.results },
  ];

  const isPositive = variant === 'positive';

  return (
    <div 
      className={cn(
        "rounded-xl p-6 border-2 transition-all duration-300",
        isPositive 
          ? "bg-success/5 border-success/30" 
          : "bg-destructive/5 border-destructive/30"
      )}
    >
      <h3 
        className={cn(
          "text-lg font-semibold mb-5",
          isPositive ? "text-success" : "text-destructive"
        )}
      >
        {title}
      </h3>
      
      <div className="space-y-4">
        {sections.map(({ key, label, icon: Icon, data: sectionData }) => (
          <div key={key} className="flex gap-3">
            <div 
              className={cn(
                "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
                isPositive ? "bg-success/10" : "bg-destructive/10"
              )}
            >
              <Icon 
                className={cn(
                  "h-4 w-4",
                  isPositive ? "text-success" : "text-destructive"
                )} 
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                {label}
              </p>
              <p className="font-[Ubuntu] text-[20pt] leading-tight text-foreground">
                {sectionData.line1}
                <br />
                {sectionData.line2}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
