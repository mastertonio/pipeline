import { FrictionThoughtsResponse } from '@/types/framework';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface FrictionThoughtsDisplayProps {
  data: FrictionThoughtsResponse;
  onRefine?: (comment: string) => Promise<void>;
  onNext?: () => void;
}

export const FrictionThoughtsDisplay = ({ data, onRefine, onNext }: FrictionThoughtsDisplayProps) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-black uppercase tracking-tight">Friction Thoughts & Fears</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          The internal fears prospects feel before saying yes — and how you resolve each one.
        </p>
      </div>

      <div className="space-y-6">
        {data.fears.map((area, idx) => (
          <div key={idx} className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-muted/40">
              <h3 className="text-xl font-black uppercase tracking-widest text-foreground">{area.title}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider mb-4">
                  <AlertTriangle className="h-4 w-4" />
                  Fears
                </div>
                <ul className="space-y-3">
                  {area.sub_fears.map((fear, i) => (
                    <li key={i} className="text-sm text-foreground/80 leading-relaxed flex gap-2">
                      <span className="text-orange-500 font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>{fear}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-4">
                  <ShieldCheck className="h-4 w-4" />
                  Resolutions
                </div>
                <ul className="space-y-3">
                  {area.resolutions.map((resolution, i) => (
                    <li key={i} className="text-sm text-foreground/80 leading-relaxed flex gap-2">
                      <span className="text-emerald-500 font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>{resolution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}

      {onNext && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onNext}
            className="gradient-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
          >
            Next: Audit Tool
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
