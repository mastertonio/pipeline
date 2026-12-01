import type { UseCaseResponse } from '@/types/framework';
import { 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  MessageSquare, 
  Quote,
  Star,
  ThumbsUp,
  Trophy,
  UserRound
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface UseCaseDisplayProps {
  data: UseCaseResponse;
  onRefine?: (comment: string) => Promise<void>;
}

export const UseCaseDisplay = ({ data, onRefine }: UseCaseDisplayProps) => {
  const qaSections = [
    { data: data.current_challenge, icon: AlertTriangle, color: 'text-warning' },
    { data: data.why_choose_company, icon: ThumbsUp, color: 'text-success' },
    { data: data.why_not_competitor, icon: HelpCircle, color: 'text-primary' },
    { data: data.results_achieved, icon: Trophy, color: 'text-accent' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      {/* Client Profile Header */}
      <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <Avatar className="w-24 h-24 md:w-32 md:h-32 ring-4 ring-primary/20">
            <AvatarImage
              src={data.client_profile.photo_url}
              alt={data.client_profile.name}
              className="object-cover"
            />
            <AvatarFallback aria-label={data.client_profile.name}>
              <UserRound className="h-12 w-12 text-muted-foreground" aria-hidden="true" />
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 text-center md:text-left break-words">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">
              {data.client_profile.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              {data.client_profile.title_role}
            </p>
          </div>
        </div>
      </div>

      {/* Before/After */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 border-2 border-destructive/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
            <h3 className="font-semibold text-destructive">BEFORE</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {data.before_after.before_headline}
          </p>
          <p className="text-lg font-medium text-foreground italic">
            "{data.before_after.before_quote}"
          </p>
        </div>

        <div className="bg-success/5 border-2 border-success/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-success" />
            </div>
            <h3 className="font-semibold text-success">AFTER</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {data.before_after.after_headline}
          </p>
          <p className="text-lg font-medium text-foreground italic">
            "{data.before_after.after_quote}"
          </p>
        </div>
      </div>

      {/* Q&A Sections */}
      <div className="grid gap-4">
        {qaSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div key={index} className="bg-card rounded-xl shadow-card p-6">
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${section.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    {section.data.question}
                  </h4>
                  <p className="text-foreground leading-relaxed">
                    {section.data.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message to Prospects */}
      <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6 md:p-8 border border-primary/20">
        <div className="flex gap-4">
          <MessageSquare className="h-8 w-8 text-primary flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-primary mb-3">
              {data.message_to_prospects.headline}
            </h3>
            <p className="text-foreground leading-relaxed">
              {data.message_to_prospects.message}
            </p>
          </div>
        </div>
      </div>

      {/* Closing Statement */}
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-4">
          <Star className="h-6 w-6 text-accent" />
        </div>
        <blockquote className="text-2xl md:text-3xl font-display font-bold text-foreground italic">
          {data.closing_statement.statement}
        </blockquote>
      </div>

      {onRefine && <RefineCommentBox onRefine={onRefine} />}
    </div>
  );
};
