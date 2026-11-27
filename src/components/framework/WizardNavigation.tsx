import type { WizardStep } from '@/types/framework';
import { cn } from '@/lib/utils';
import { FileText, LayoutGrid, Layers, User, ChevronRight, Map, Compass, PieChart, GitFork, Brain, ClipboardList } from 'lucide-react';

interface WizardNavigationProps {
  currentStep: WizardStep;
  onNavigate: (step: WizardStep) => void;
  hasFramework: boolean;
  hasImpactAreas: boolean;
  hasUseCase: boolean;
  hasClientJourney: boolean;
  hasWheelOfReality: boolean;
  hasValueStack: boolean;
  hasObjectionMaze: boolean;
  hasFrictionThoughts: boolean;
  hasAuditTool: boolean;
}

export const WizardNavigation = ({
  currentStep,
  onNavigate,
  hasFramework,
  hasImpactAreas,
  hasUseCase,
  hasClientJourney,
  hasWheelOfReality,
  hasValueStack,
  hasObjectionMaze,
  hasFrictionThoughts,
  hasAuditTool,
}: WizardNavigationProps) => {
  const steps: { key: WizardStep; label: string; icon: React.ElementType; enabled: boolean }[] = [
    { key: 'input', label: 'Client Info', icon: FileText, enabled: true },
    { key: 'framework', label: 'Discovery Framework', icon: Layers, enabled: hasFramework },
    { key: 'impact-areas', label: 'Impact Areas', icon: LayoutGrid, enabled: hasImpactAreas },
    { key: 'use-case', label: 'Case Study', icon: User, enabled: hasUseCase },
    { key: 'client-journey', label: 'Client Journey', icon: Map, enabled: hasClientJourney },
    { key: 'wheel-of-reality', label: 'Wheel', icon: PieChart, enabled: hasWheelOfReality },
    { key: 'value-stack', label: 'Value Stack', icon: Compass, enabled: hasValueStack },
    { key: 'objection-maze', label: 'Objection Maze', icon: GitFork, enabled: hasObjectionMaze },
    { key: 'friction-thoughts', label: 'Friction Thoughts', icon: Brain, enabled: hasFrictionThoughts },
    { key: 'audit-tool', label: 'Audit Tool', icon: ClipboardList, enabled: hasAuditTool },
  ];

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container max-w-5xl px-4">
        <div className="flex items-center justify-start gap-1 py-3 overflow-x-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.key;
            const isEnabled = step.enabled;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.key} className="flex shrink-0 items-center">
                <button
                  onClick={() => isEnabled && onNavigate(step.key)}
                  disabled={!isEnabled}
                  aria-label={step.label}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive && "bg-primary text-primary-foreground shadow-md",
                    !isActive && isEnabled && "text-muted-foreground hover:text-foreground hover:bg-muted",
                    !isEnabled && "text-muted-foreground/40 cursor-not-allowed"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{step.label}</span>
                </button>

                {!isLast && (
                  <ChevronRight className="h-4 w-4 text-border mx-1 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
