import { useState } from 'react';
import type { ImpactAreasResponse } from '@/types/framework';
import { Button } from '@/components/ui/button';
import { CoverPage } from './CoverPage';
import { ImpactAreaCard } from './ImpactAreaCard';
import { DiagnosticQuestions } from './DiagnosticQuestions';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface ImpactAreasDisplayProps {
  data: ImpactAreasResponse;
  onGenerateUseCase: () => void;
  onRefine?: (comment: string) => Promise<void>;
}

export const ImpactAreasDisplay = ({ data, onGenerateUseCase, onRefine }: ImpactAreasDisplayProps) => {
  // 0 = cover page, 1-4 = impact areas, 5 = diagnostic questions
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalPages = data.impact_areas.length + 2; // cover + areas + diagnostic

  const goNext = () => {
    if (currentIndex < totalPages - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const isFirstPage = currentIndex === 0;
  const isLastPage = currentIndex === totalPages - 1;
  const showCover = currentIndex === 0;
  const showDiagnostic = currentIndex === totalPages - 1;
  const currentImpactArea = !showCover && !showDiagnostic 
    ? data.impact_areas[currentIndex - 1] 
    : null;

  return (
    <div className="animate-fade-in">
      {/* Progress indicator */}
      <div className="flex justify-center gap-2 mb-8">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex 
                ? 'w-8 bg-primary' 
                : 'w-2 bg-border hover:bg-muted-foreground/30'
            }`}
            aria-label={`Go to page ${idx + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[500px]">
        {showCover && (
          <CoverPage data={data.cover_page} />
        )}

        {currentImpactArea && (
          <ImpactAreaCard data={currentImpactArea} />
        )}

        {showDiagnostic && (
          <DiagnosticQuestions 
            questions={data.impact_areas.map(area => ({
              title: area.title,
              question: area.diagnostic_question
            }))}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
        <Button
          onClick={goPrev}
          variant="outline"
          disabled={isFirstPage}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <span className="text-sm text-muted-foreground">
          {currentIndex + 1} of {totalPages}
        </span>

        {isLastPage ? (
          <Button
            onClick={onGenerateUseCase}
            className="gradient-accent text-accent-foreground gap-2 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <User className="h-4 w-4" />
            Generate Use Case
          </Button>
        ) : (
          <Button
            onClick={goNext}
            className="gradient-primary text-primary-foreground gap-2"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}
    </div>
  );
};
