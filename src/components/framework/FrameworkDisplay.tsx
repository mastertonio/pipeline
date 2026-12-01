import type { FrameworkResponse } from '@/types/framework';
import { Button } from '@/components/ui/button';
import { TFARCard } from './TFARCard';
import { Edit, Zap, Quote } from 'lucide-react';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface FrameworkDisplayProps {
  data: FrameworkResponse;
  onEditInput: () => void;
  onGenerateImpactAreas: () => void;
  onRefine?: (comment: string) => Promise<void>;
}

export const FrameworkDisplay = ({ 
  data, 
  onEditInput, 
  onGenerateImpactAreas,
  onRefine
}: FrameworkDisplayProps) => {
  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
          Your Strategic Framework
        </h1>
        <p className="text-muted-foreground">
          Review your framework analysis below
        </p>
      </div>

      {/* Circumstance Badge */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm tracking-wide">
          <Zap className="h-4 w-4" />
          {data.circumstance}
        </div>
      </div>

      {data.circumstance_description && (
        <p className="text-center text-muted-foreground">{data.circumstance_description}</p>
      )}

      {/* False Belief */}
      <div className="bg-card rounded-xl shadow-card p-6 md:p-8">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          False Belief
        </h3>
        <p className="text-xl md:text-2xl font-display font-semibold text-foreground leading-relaxed">
          "{data.false_belief}"
        </p>
      </div>

      {/* Why Statement */}
      <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6 md:p-8 border border-primary/20">
        <div className="flex gap-4">
          <Quote className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
          <div className="w-full">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              Our Why
            </h3>
            <p className="font-[Ubuntu] text-[32pt] leading-tight text-foreground">
              {data.why_statement}
            </p>
          </div>
        </div>
      </div>

      {/* TFAR Sections */}
      <div className="grid md:grid-cols-2 gap-6">
        <TFARCard 
          title="Before (Negative TFAR)" 
          data={data.negative_tfar} 
          variant="negative" 
        />
        <TFARCard 
          title="After (Positive TFAR)" 
          data={data.positive_tfar} 
          variant="positive" 
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <Button 
          onClick={onEditInput}
          variant="outline"
          size="lg"
          className="px-6"
        >
          <Edit className="mr-2 h-4 w-4" />
          Edit Input
        </Button>
        <Button 
          onClick={onGenerateImpactAreas}
          size="lg"
          className="gradient-accent text-accent-foreground px-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Zap className="mr-2 h-4 w-4" />
          Generate 4 Impact Areas
        </Button>
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}
    </div>
  );
};
