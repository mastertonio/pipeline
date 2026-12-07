import React, { useState } from 'react';
import { ValueStackResponse, ValueStackItem } from '@/types/framework';
import { downloadImplementationGuide } from '@/lib/implementation-guide';
import { cn } from '@/lib/utils';
import { Card } from "@/components/ui/card";
import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface ValueStackDisplayProps {
    data: ValueStackResponse;
    onRefine?: (comment: string) => Promise<void>;
}

export const ValueStackDisplay = ({ data, onRefine }: ValueStackDisplayProps) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const currentItem = data.items[activeIndex];

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % data.items.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + data.items.length) % data.items.length);
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-2">
                    <Sparkles className="h-4 w-4" />
                    The Outcome
                </div>
                <h2 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary to-primary/40 tracking-tight leading-none uppercase">
                    Your Value Stack
                </h2>
                <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium italic">
                    What you have to look forward to when we solve this together.
                </p>
            </div>

            <div className="relative max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[500px]">

                    {/* Left: Image Context / Placeholder */}
                    <div className="lg:col-span-7 relative group overflow-hidden rounded-[40px] border-4 border-card shadow-2xl bg-slate-900">
                        {/* 
               In a real app, this would use a stock photo API with currentItem.image_keyword.
               Here we'll create a visually stunning placeholder using CSS gradients and the keyword overlay.
            */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-slate-900 to-black group-hover:scale-110 transition-transform duration-1000" />

                        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-6">
                            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                <Sparkles className="h-10 w-10 text-primary" />
                            </div>
                            <div className="space-y-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Visualizing: {currentItem.image_keyword}</span>
                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{currentItem.title}</h3>
                            </div>
                        </div>

                        {/* Premium Overlay Elements */}
                        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                            <div className="space-y-1">
                                <div className="text-[10px] font-bold text-primary uppercase tracking-widest">Category</div>
                                <div className="text-white/60 font-medium">{String(activeIndex + 1).padStart(2, '0')} / {String(data.items.length).padStart(2, '0')}</div>
                            </div>
                            <div className="w-12 h-1 bg-primary rounded-full" />
                        </div>
                    </div>

                    {/* Right: Content Cards */}
                    <Card className="lg:col-span-5 p-10 rounded-[40px] shadow-2xl border-2 border-primary/10 flex flex-col justify-between relative overflow-hidden bg-card/50 backdrop-blur-sm">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

                        <div className="space-y-10 relative">
                            <div className="space-y-4">
                                <h3 className="text-4xl font-black uppercase tracking-tight text-foreground leading-[0.9]">
                                    {currentItem.title}
                                </h3>
                                <div className="h-1.5 w-20 bg-primary rounded-full" />
                            </div>

                            <div className="space-y-6">
                                {currentItem.bullets.map((bullet, idx) => (
                                    <div key={idx} className="flex gap-4 animate-in slide-in-from-right-4 duration-500" style={{ animationDelay: `${idx * 150}ms` }}>
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center mt-1 border border-emerald-500/20">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                        </div>
                                        <p className="text-xl font-medium text-foreground/80 leading-snug">
                                            {bullet}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="mt-12 flex items-center justify-between pt-8 border-t border-border/50">
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="w-12 h-12 rounded-2xl bg-secondary hover:bg-primary/10 text-foreground flex items-center justify-center transition-all hover:scale-110 active:scale-90"
                                >
                                    <ChevronLeft className="h-6 w-6" />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="w-12 h-12 rounded-2xl bg-secondary hover:bg-primary/10 text-foreground flex items-center justify-center transition-all hover:scale-110 active:scale-90"
                                >
                                    <ChevronRight className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="text-right">
                                <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Benefit</div>
                                <div className="text-2xl font-black text-primary">{activeIndex + 1} <span className="text-muted-foreground/30 text-lg">/ {data.items.length}</span></div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Thumbnail Progress Bar */}
                <div className="mt-12 flex justify-center gap-3">
                    {data.items.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={cn(
                                "h-2 rounded-full transition-all duration-500",
                                activeIndex === idx ? "w-12 bg-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]" : "w-2 bg-secondary hover:bg-primary/30"
                            )}
                        />
                    ))}
                </div>
            </div>

            {/* Download the full guide, including every value stack item. */}
            <div className="max-w-2xl mx-auto py-12">
                <div className="p-8 rounded-[32px] bg-gradient-to-br from-slate-900 to-black text-white text-center space-y-6 shadow-2xl relative overflow-hidden ring-4 ring-primary/20">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary),0.15),transparent)] pointer-events-none" />
                    <h4 className="text-2xl font-black uppercase tracking-tight relative z-10">Ready to transform your reality?</h4>
                    <p className="text-white/60 font-medium relative z-10">Your customized implementation roadmap is ready for review.</p>
                    <button type="button" onClick={() => downloadImplementationGuide(data)} className="gradient-primary px-10 py-5 rounded-2xl text-lg font-black uppercase tracking-widest shadow-xl hover:shadow-primary/40 transition-all hover:scale-[1.05] relative z-10">
                        Download Implementation Guide
                    </button>
                </div>
            </div>
            
            {onRefine && <RefineCommentBox onRefine={onRefine} />}
        </div>
    );
};
