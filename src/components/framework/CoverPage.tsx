import type { CoverPage as CoverPageType } from '@/types/framework';
import { Shield, Users } from 'lucide-react';

interface CoverPageProps {
  data: CoverPageType;
}

export const CoverPage = ({ data }: CoverPageProps) => {
  return (
    <div className="animate-scale-in text-center py-8">
      {/* Keywords */}
      <div className="flex justify-center gap-4 mb-8">
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
          <Shield className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{data.keyword_left}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
          <Users className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{data.keyword_right}</span>
        </div>
      </div>

      {/* Main Title */}
      <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 mb-6">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground leading-tight mb-6">
          {data.main_title}
        </h1>
        
        <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-6" />
        
        <p className="text-lg md:text-xl text-muted-foreground italic max-w-3xl mx-auto leading-relaxed">
          {data.subtitle}
        </p>
      </div>

      {/* Visual element */}
      <div className="flex justify-center gap-3 mt-8">
        <div className="w-3 h-3 rounded-full bg-primary animate-pulse-gentle" />
        <div className="w-3 h-3 rounded-full bg-accent animate-pulse-gentle" style={{ animationDelay: '0.3s' }} />
        <div className="w-3 h-3 rounded-full bg-success animate-pulse-gentle" style={{ animationDelay: '0.6s' }} />
        <div className="w-3 h-3 rounded-full bg-warning animate-pulse-gentle" style={{ animationDelay: '0.9s' }} />
      </div>
    </div>
  );
};
