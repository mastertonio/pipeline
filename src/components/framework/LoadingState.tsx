import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState = ({ message = 'Processing...' }: LoadingStateProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="text-center animate-fade-in">
        {/* Animated loader */}
        <div className="relative mb-8">
          <div className="w-20 h-20 rounded-full border-4 border-muted" />
          <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        </div>
        
        {/* Message */}
        <p className="text-lg font-medium text-foreground mb-2">{message}</p>
        <p className="text-sm text-muted-foreground">Please wait while we generate your content</p>
        
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-6">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-gentle" />
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-gentle" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-gentle" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
};
