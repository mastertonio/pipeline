import { useState } from 'react';
import { AuditToolResponse, AuditCategory } from '@/types/framework';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuditToolDisplayProps {
  data: AuditToolResponse;
  onRefine?: (comment: string) => Promise<void>;
}

const SCORE_BAND_COLORS = {
  low: { label: '1–20 | Urgent Attention', bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-600 dark:text-red-400' },
  mid: { label: '21–39 | Average', bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-600 dark:text-orange-400' },
  high: { label: '40–50 | Excellent', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-600 dark:text-emerald-400' },
};

const CategoryPanel = ({ category }: { category: AuditCategory }) => {
  const [open, setOpen] = useState(false);

  const miniNumbers = new Set(category.mini_audit_questions.map(q => q.question_number));

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-muted/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-muted-foreground bg-muted rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
            {category.category_number}
          </span>
          <span className="font-semibold text-left">{category.category_name}</span>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {open && (
        <div className="border-t border-border px-6 py-6 space-y-8">
          {/* Full Questions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">All Questions (1–10)</h4>
            <ol className="space-y-2">
              {category.questions.map(q => (
                <li key={q.question_number} className={cn(
                  'flex gap-3 text-sm leading-relaxed',
                  miniNumbers.has(q.question_number) && 'font-medium text-foreground'
                )}>
                  <span className="flex-shrink-0 text-muted-foreground w-5 text-right">{q.question_number}.</span>
                  <span className={miniNumbers.has(q.question_number) ? 'text-foreground' : 'text-foreground/75'}>
                    {q.question}
                    {miniNumbers.has(q.question_number) && (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-1.5 py-0.5 rounded">Mini</span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Mini Audit */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mini Audit Questions</h4>
            <ol className="space-y-2">
              {category.mini_audit_questions.map(q => (
                <li key={q.question_number} className="flex gap-3 text-sm leading-relaxed">
                  <span className="flex-shrink-0 text-muted-foreground w-5 text-right">{q.question_number}.</span>
                  <span>{q.question}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Score Bands */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Score Bands</h4>
            <div className="space-y-3">
              {(['low', 'mid', 'high'] as const).map(band => {
                const cfg = SCORE_BAND_COLORS[band];
                const text = band === 'low' ? category.score_band_low : band === 'mid' ? category.score_band_mid : category.score_band_high;
                return (
                  <div key={band} className={cn('rounded-lg border p-4', cfg.bg, cfg.border)}>
                    <div className={cn('text-[10px] font-bold uppercase tracking-wider mb-1.5', cfg.text)}>{cfg.label}</div>
                    <p className="text-sm text-foreground/80 leading-relaxed">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AuditToolDisplay = ({ data, onRefine }: AuditToolDisplayProps) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-black uppercase tracking-tight">Presentation Audit Tool</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          7 categories of questions to reveal exactly where a sales presentation is losing conversions.
        </p>
      </div>

      <div className="space-y-3">
        {data.categories.map(cat => (
          <CategoryPanel key={cat.category_number} category={cat} />
        ))}
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}
    </div>
  );
};
