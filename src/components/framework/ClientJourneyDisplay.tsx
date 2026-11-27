import type { ClientJourneyResponse } from '@/types/framework';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Target,
    MessageSquareQuote,
    User,
    Heart,
    Star,
    ArrowRight,
    Quote,
    Award,
    CheckCircle2,
    Sparkles,
    Clock
} from 'lucide-react';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface ClientJourneyDisplayProps {
    data: ClientJourneyResponse;
    onRefine?: (comment: string) => Promise<void>;
}

export const ClientJourneyDisplay = ({ data, onRefine }: ClientJourneyDisplayProps) => {
    return (
        <div className="space-y-8">
            {/* Cover Section */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 via-primary to-primary/80 p-8 text-primary-foreground">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-30" />

                <div className="relative z-10">
                    {/* Keywords Row */}
                    <div className="flex items-center justify-between mb-6">
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-sm font-semibold">
                            {data.cover_left_keyword}
                        </Badge>
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-sm font-semibold">
                            {data.cover_right_keyword}
                        </Badge>
                    </div>

                    {/* Center Tagline */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                            <Sparkles className="h-5 w-5" />
                            <span className="text-xl font-bold tracking-wide">{data.cover_center_tagline}</span>
                            <Sparkles className="h-5 w-5" />
                        </div>
                    </div>

                    {/* Mission Statement */}
                    <div className="max-w-3xl mx-auto text-center">
                        <Quote className="h-8 w-8 mx-auto mb-4 opacity-60" />
                        <p className="text-lg leading-relaxed font-medium opacity-95">
                            {data.cover_mission_statement}
                        </p>
                    </div>
                </div>
            </section>

            {/* Journey Steps */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-primary/10 text-primary rounded-xl p-2">
                        <Target className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Your Journey Steps</h2>
                </div>

                <div className="grid gap-4">
                    {data.steps.map((step, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary overflow-hidden"
                        >
                            <CardHeader className="pb-2">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md">
                                            {step.step_number}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                                {step.step_title}
                                            </h3>
                                            {step.step_subtitle && (
                                                <Badge variant="outline" className="mt-1 text-xs">
                                                    {step.step_subtitle}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                    {step.timeline && (
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
                                            <Clock className="h-4 w-4" />
                                            {step.timeline}
                                        </div>
                                    )}
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                {/* We Section */}
                                <div className="bg-muted/30 rounded-lg p-4">
                                    <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                                        {step.we_section}
                                    </p>
                                </div>

                                {/* Testimonial */}
                                <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-lg p-4 border border-amber-500/20">
                                    <div className="flex items-start gap-3">
                                        <MessageSquareQuote className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm italic text-foreground/90 mb-2">
                                                {step.testimonial_quote}
                                            </p>
                                            <p className="text-xs font-semibold text-amber-700">
                                                — {step.testimonial_client_names}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Message to Prospect */}
                                <div className="flex items-center gap-3 text-sm">
                                    <ArrowRight className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground font-medium">{step.message_to_prospect}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <Separator className="my-8" />

            {/* Bio Page */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-primary/10 text-primary rounded-xl p-2">
                        <User className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Meet Your Advisor</h2>
                </div>

                <Card className="overflow-hidden">
                    <div className="grid md:grid-cols-[280px_1fr] gap-0">
                        {/* Photo Section */}
                        <div className="relative bg-gradient-to-br from-primary/90 to-primary/70 p-6 flex flex-col items-center justify-center text-center">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-xl mb-4 bg-white/20 flex items-center justify-center">
                                {data.bio_page.advisor_photo_url ? (
                                    <img
                                        src={data.bio_page.advisor_photo_url}
                                        alt={data.bio_page.advisor_name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <User className="h-16 w-16 text-white/70" />
                                )}
                            </div>
                            <h3 className="text-xl font-bold text-white">{data.bio_page.advisor_name}</h3>
                            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mt-2">
                                {data.bio_page.advisor_title}
                            </Badge>
                        </div>

                        {/* Bio Content */}
                        <CardContent className="p-6 space-y-5">
                            {/* Claim to Fame */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <Star className="h-4 w-4 text-amber-500" />
                                    <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">About Me</h4>
                                </div>
                                <ul className="space-y-2">
                                    {data.bio_page.bio_sections.claim_to_fame.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-foreground/90">
                                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Fun Fact */}
                            <div className="bg-primary/5 rounded-lg p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Heart className="h-4 w-4 text-rose-500" />
                                    <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Fun Fact</h4>
                                </div>
                                <p className="text-sm text-foreground/90">{data.bio_page.bio_sections.fun_fact}</p>
                            </div>

                            {/* Favorite Quote */}
                            <div className="border-l-4 border-primary/30 pl-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Quote className="h-4 w-4 text-primary" />
                                    <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Favorite Quote</h4>
                                </div>
                                <p className="text-sm italic text-foreground/90">{data.bio_page.bio_sections.favorite_quote}</p>
                            </div>

                            {/* Why Work With Me */}
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Award className="h-4 w-4 text-primary" />
                                    <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Why Work With Me</h4>
                                </div>
                                <p className="text-sm text-foreground/90 leading-relaxed">
                                    {data.bio_page.bio_sections.why_work_with_me}
                                </p>
                            </div>
                        </CardContent>
                    </div>
                </Card>
            </section>

            <Separator className="my-8" />

            {/* Goals and Promises */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-primary/10 text-primary rounded-xl p-2">
                        <Target className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Our Goals & Promises</h2>
                </div>

                <Card className="mb-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                    <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <User className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-foreground">
                                    {data.goals_and_promises.advisor_name}
                                    <span className="text-muted-foreground font-normal ml-2 text-sm">
                                        {data.goals_and_promises.advisor_title}
                                    </span>
                                </h3>
                                <p className="text-sm italic text-muted-foreground mt-2">
                                    {data.goals_and_promises.advisor_quote}
                                </p>
                                <p className="text-sm text-foreground/90 mt-4 leading-relaxed">
                                    {data.goals_and_promises.goal_statement}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.goals_and_promises.promises.map((promise, idx) => (
                        <Card key={idx} className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
                            <CardContent className="p-5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <CheckCircle2 className="h-5 w-5 text-primary" />
                                    </div>
                                    <h4 className="font-bold text-sm uppercase tracking-wide text-primary">
                                        {promise.title}
                                    </h4>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {promise.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {onRefine && <RefineCommentBox onRefine={onRefine} />}
        </div>
    );
};
