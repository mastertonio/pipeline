import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RefineCommentBoxProps {
  onRefine: (comment: string) => Promise<void>;
  placeholder?: string;
}

export const RefineCommentBox = ({ onRefine, placeholder }: RefineCommentBoxProps) => {
  const [comment, setComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefine = async () => {
    if (!comment.trim() || isLoading) return;
    setIsLoading(true);
    try {
      await onRefine(comment.trim());
      setComment('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-8 border-t border-border pt-8">
      <div className="max-w-2xl mx-auto space-y-3">
        <label className="block text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          💬 Want to improve something?
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder={
            placeholder ||
            "Describe what you'd like to change. e.g. \"The 3rd bullet feels too generic. Also the title for category C doesn't fit our industry.\""
          }
          className="w-full p-4 rounded-xl border border-border bg-background text-foreground text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={handleRefine}
          disabled={!comment.trim() || isLoading}
          className={cn(
            'flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all',
            'bg-primary text-primary-foreground hover:opacity-90',
            'disabled:opacity-40 disabled:cursor-not-allowed'
          )}
        >
          <RefreshCw className={cn('h-4 w-4', isLoading && 'animate-spin')} />
          {isLoading ? 'Refining...' : 'Refine draft'}
        </button>
      </div>
    </div>
  );
};
