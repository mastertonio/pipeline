import { ObjectionMazeResponse } from '@/types/framework';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';
import { Target, XCircle } from 'lucide-react';

interface ObjectionMazeDisplayProps {
  data: ObjectionMazeResponse;
  onRefine?: (comment: string) => Promise<void>;
  onNext?: () => void;
}

export const ObjectionMazeDisplay = ({ data, onRefine, onNext }: ObjectionMazeDisplayProps) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-black uppercase tracking-tight">Objection Maze</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Three paths prospects take — only one leads to results.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bullseye Path */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <h3 className="font-bold text-lg text-emerald-600 dark:text-emerald-400">{data.bullseye.label}</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-emerald-500/40 pl-3">{data.bullseye.statement_1}</li>
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-emerald-500/40 pl-3">{data.bullseye.statement_2}</li>
          </ul>
        </div>

        {/* Objection Path 1 */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <h3 className="font-bold text-lg text-red-600 dark:text-red-400">{data.objection_1.label}</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-red-500/40 pl-3">{data.objection_1.statement_1}</li>
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-red-500/40 pl-3">{data.objection_1.statement_2}</li>
          </ul>
        </div>

        {/* Objection Path 2 */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <h3 className="font-bold text-lg text-red-600 dark:text-red-400">{data.objection_2.label}</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-red-500/40 pl-3">{data.objection_2.statement_1}</li>
            <li className="text-sm text-foreground/80 leading-relaxed border-l-2 border-red-500/40 pl-3">{data.objection_2.statement_2}</li>
          </ul>
        </div>
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}

      {onNext && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onNext}
            className="gradient-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
          >
            Next: Friction Thoughts
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
