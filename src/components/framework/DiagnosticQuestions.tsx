import { HelpCircle } from 'lucide-react';

interface DiagnosticQuestion {
  title: string;
  question: string;
}

interface DiagnosticQuestionsProps {
  questions: DiagnosticQuestion[];
}

export const DiagnosticQuestions = ({ questions }: DiagnosticQuestionsProps) => {
  return (
    <div className="animate-scale-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
          <HelpCircle className="h-8 w-8 text-accent" />
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
          Diagnostic Questions
        </h2>
        <p className="text-muted-foreground">
          Key questions to evaluate your current position
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        {questions.map((item, index) => (
          <div 
            key={index}
            className="bg-card rounded-xl shadow-card p-6 border-l-4 border-accent hover:shadow-card-hover transition-shadow duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                {index + 1}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  {item.title}
                </h4>
                <p className="text-lg md:text-xl font-semibold text-foreground">
                  {item.question}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
