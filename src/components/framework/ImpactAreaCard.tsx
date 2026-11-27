import type { ImpactArea } from '@/types/framework';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Quote } from 'lucide-react';

interface ImpactAreaCardProps {
  data: ImpactArea;
}

export const ImpactAreaCard = ({ data }: ImpactAreaCardProps) => {
  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">
          Area {data.area_number} of 4
        </div>
        
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
          {data.title}
        </h2>
        
        <p className="text-lg text-muted-foreground">
          {data.tagline}
        </p>

        {/* Keywords */}
        <div className="flex justify-center gap-3 mt-4">
          <Badge variant="outline" className="border-primary/30 text-primary">
            {data.keyword_left}
          </Badge>
          <Badge variant="outline" className="border-primary/30 text-primary">
            {data.keyword_right}
          </Badge>
        </div>
      </div>

      {/* Main Statement */}
      <div className="bg-card rounded-xl shadow-card p-6 md:p-8 mb-6">
        <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed">
          {data.main_statement}
        </p>
      </div>

      {/* Bullets */}
      <div className="bg-gradient-to-br from-muted/50 to-muted rounded-xl p-6 md:p-8 mb-6">
        <ul className="space-y-4">
          {data.bullets.map((bullet, index) => (
            <li key={index} className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
              <span className="text-foreground leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Testimonial */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 flex gap-4">
        <Quote className="h-8 w-8 text-primary flex-shrink-0" />
        <p className="text-foreground italic text-lg">
          {data.testimonial}
        </p>
      </div>
    </div>
  );
};
