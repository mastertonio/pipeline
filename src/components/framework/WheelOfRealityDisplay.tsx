import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { WheelOfRealityResponse, WheelCategory, GradeMessage } from '@/types/framework';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import { RefineCommentBox } from '@/components/framework/RefineCommentBox';

interface WheelOfRealityDisplayProps {
    data: WheelOfRealityResponse;
    onGenerateValueStack: () => void;
    onRefine?: (comment: string) => Promise<void>;
}

export const WheelOfRealityDisplay = ({ data, onGenerateValueStack, onRefine }: WheelOfRealityDisplayProps) => {
    const [selectedGrades, setSelectedGrades] = useState<Record<string, number>>({});

    // Initialize grades to 0 (unselected)
    useEffect(() => {
        if (data.categories.length > 0) {
            const initial: Record<string, number> = {};
            data.categories.forEach((cat, i) => {
                initial[cat.category_letter || String.fromCharCode(65 + i)] = 0;
            });
            setSelectedGrades(initial);
        }
    }, [data]);

    const handleGradeSelection = (letter: string, grade: number) => {
        setSelectedGrades(prev => ({ ...prev, [letter]: grade }));
    };

    const getMessageForGrade = (category: WheelCategory, grade: number): GradeMessage | undefined => {
        return category.grades.find(g => g.grade === grade);
    };

    const getTierColorClass = (tier?: string) => {
        switch (tier) {
            case 'red': return 'bg-[#E11D48] text-white border-red-700 shadow-[0_4px_0_rgb(153,27,27)]';
            case 'orange': return 'bg-[#F97316] text-white border-orange-700 shadow-[0_4px_0_rgb(194,65,12)]';
            case 'green': return 'bg-[#166534] text-white border-green-900 shadow-[0_4px_0_rgb(20,83,45)]';
            default: return 'bg-slate-500 text-white';
        }
    };

    // SVG Constants
    const size = 500;
    const center = size / 2;
    const innerRadius = 40; // Start outside the "zero" circle (r=25)
    const radius = 180; // Distance to the highest grade point
    const spokeCount = 8;
    const angleStep = (Math.PI * 2) / spokeCount;

    // Calculate coordinates for a grade on a spoke
    const getCoords = useCallback((index: number, grade: number) => {
        const angle = index * angleStep - Math.PI / 2;
        // Map 1-10 to innerRadius to radius
        const r = grade === 0 ? 0 : innerRadius + ((grade - 1) / 9) * (radius - innerRadius);
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle)
        };
    }, [angleStep, center, innerRadius, radius]);

    const radarPath = useMemo(() => {
        if (Object.keys(selectedGrades).length < 8) return "";
        const points = data.categories.map((cat, i) => {
            const letter = cat.category_letter || String.fromCharCode(65 + i);
            const grade = selectedGrades[letter] || 0;
            const coords = getCoords(i, grade);
            return `${coords.x},${coords.y}`;
        });
        return `M ${points.join(" L ")} Z`;
    }, [selectedGrades, data, getCoords]);

    const isAllGraded = Object.keys(selectedGrades).length === 8 && Object.values(selectedGrades).every(v => v > 0);

    const rightCategories = data.categories.slice(0, 4); // A-D
    const leftCategories = data.categories.slice(4, 8); // E-H

    return (
        <div className="min-h-screen bg-[#F0F9FF] py-12 px-4 font-sans border-x-8 border-t-8 border-slate-300 relative overflow-hidden">
            {/* Decorative Metal Truss Frame (SVG) */}
            <div className="absolute top-0 left-0 w-full pointer-events-none opacity-20">
                <div className="h-24 w-full border-b-8 border-slate-400 bg-slate-200 flex items-center justify-around">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="w-1 h-full bg-slate-400 transform rotate-45" />
                    ))}
                </div>
            </div>

            {/* Header */}
            <div className="relative z-10 flex justify-center mb-12">
                <div className="bg-[#166534] border-4 border-white rounded-2xl px-12 py-6 shadow-2xl text-center flex flex-col items-center">
                    <h2 className="text-white text-2xl font-serif italic mb-2">Welcome to the</h2>
                    <h1 className="text-white text-6xl font-black uppercase tracking-tighter leading-none shadow-sm">
                        WHEEL OF REALITY
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-center relative z-10">

                {/* Left Side Message Boxes */}
                <div className="lg:col-span-3 space-y-6">
                    {leftCategories.map((cat, i) => {
                        const letter = cat.category_letter || String.fromCharCode(69 + i); // E-H
                        const grade = selectedGrades[letter] || 0;
                        const msg = grade > 0 ? getMessageForGrade(cat, grade) : null;
                        return (
                            <div key={letter} className="text-center space-y-1">
                                <div className="text-xs font-bold text-slate-600 uppercase tracking-widest">{cat.title}</div>
                                <div className={cn(
                                    "p-3 rounded-lg border-2 font-bold uppercase text-sm h-16 flex items-center justify-center text-center transition-all duration-300 transform hover:scale-105",
                                    grade > 0 ? getTierColorClass(msg?.tier) : "bg-white border-slate-200 text-slate-300"
                                )}>
                                    {msg?.message || "Select Grade"}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Center Spider Chart */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center relative">

                    {/* Circular Arrows Background */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                        <svg viewBox="0 0 100 100" className="w-[120%] h-[120%] animate-spin-slow">
                            <path d="M 50 10 A 40 40 0 0 1 90 50" fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 90 50 A 40 40 0 0 1 50 90" fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 50 90 A 40 40 0 0 1 10 50" fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 10 50 A 40 40 0 0 1 50 10" fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
                            <defs>
                                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                                </marker>
                            </defs>
                        </svg>
                    </div>

                    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[600px] drop-shadow-2xl">
                        {/* Spokes and numbers */}
                        {data.categories.map((cat, i) => {
                            const letter = cat.category_letter || String.fromCharCode(65 + i);
                            const angle = i * angleStep - Math.PI / 2;
                            const x2 = center + (radius + 30) * Math.cos(angle);
                            const y2 = center + (radius + 30) * Math.sin(angle);

                            return (
                                <g key={letter} className="group/spoke">
                                    {/* The Spoke Line */}
                                    <line
                                        x1={center} y1={center} x2={x2} y2={y2}
                                        stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round"
                                    />

                                    {/* Numbers 1-10 on the spoke */}
                                    {[...Array(10)].map((_, g) => {
                                        const grade = g + 1;
                                        const coords = getCoords(i, grade);
                                        const isSelected = selectedGrades[letter] === grade;

                                        return (
                                            <g
                                                key={g}
                                                className="cursor-pointer"
                                                onClick={() => handleGradeSelection(letter, grade)}
                                            >
                                                {/* Invisible large hit area */}
                                                <circle cx={coords.x} cy={coords.y} r="15" fill="transparent" />

                                                <text
                                                    x={coords.x} y={coords.y}
                                                    dy=".3em" textAnchor="middle"
                                                    style={{ fontSize: isSelected ? '18px' : '12px' }}
                                                    className={cn(
                                                        "font-bold transition-all pointer-events-none",
                                                        isSelected ? "fill-blue-600" : "fill-slate-400 group-hover/spoke:fill-slate-600"
                                                    )}
                                                >
                                                    {grade}
                                                </text>

                                                {/* Selected Indicator Circle */}
                                                {isSelected && (
                                                    <circle
                                                        cx={coords.x} cy={coords.y} r="10"
                                                        fill="none" stroke="#2563EB" strokeWidth="2"
                                                        className="animate-pulse"
                                                    />
                                                )}
                                            </g>
                                        );
                                    })}

                                    {/* Outer Spoke Cap Circle */}
                                    <circle cx={x2} cy={y2} r="20" fill="#1E293B" stroke="white" strokeWidth="2" className="shadow-lg" />

                                    {/* Spoke Label placement (outer) */}
                                    <text
                                        x={center + (radius + 60) * Math.cos(angle)}
                                        y={center + (radius + 60) * Math.sin(angle)}
                                        textAnchor="middle"
                                        className="fill-slate-800 text-[14px] font-black uppercase"
                                    >
                                        {letter}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Zero label in center */}
                        <circle cx={center} cy={center} r="25" fill="white" stroke="#CBD5E1" strokeWidth="2" />
                        <text x={center} y={center} dy=".3em" textAnchor="middle" className="text-[12px] font-bold fill-slate-800">zero</text>

                        {/* The Radar Polygon Area */}
                        <path
                            d={radarPath}
                            fill="rgba(37, 99, 235, 0.2)"
                            stroke="#1E293B"
                            strokeWidth="3"
                            className="transition-all duration-500 ease-in-out"
                        />

                        {/* The Points on the path */}
                        {data.categories.map((cat, i) => {
                            const letter = cat.category_letter || String.fromCharCode(65 + i);
                            const grade = selectedGrades[letter] || 0;
                            const coords = getCoords(i, grade);
                            return <circle key={i} cx={coords.x} cy={coords.y} r="6" fill="#1E293B" stroke="white" strokeWidth="2" />;
                        })}
                    </svg>

                    {/* Prompt to interact */}
                    <div className="mt-8 text-center text-slate-500 animate-bounce flex items-center gap-2 font-bold uppercase tracking-widest text-xs">
                        Click on the spokes to set your grade
                    </div>
                </div>

                {/* Right Side Message Boxes */}
                <div className="lg:col-span-3 space-y-6">
                    {rightCategories.map((cat, i) => {
                        const letter = cat.category_letter || String.fromCharCode(65 + i); // A-D
                        const grade = selectedGrades[letter] || 0;
                        const msg = grade > 0 ? getMessageForGrade(cat, grade) : null;
                        return (
                            <div key={letter} className="text-center space-y-1">
                                <div className="text-xs font-bold text-slate-600 uppercase tracking-widest">{cat.title}</div>
                                <div className={cn(
                                    "p-3 rounded-lg border-2 font-bold uppercase text-sm h-16 flex items-center justify-center text-center transition-all duration-300 transform hover:scale-105",
                                    grade > 0 ? getTierColorClass(msg?.tier) : "bg-white border-slate-200 text-slate-300"
                                )}>
                                    {msg?.message || "Select Grade"}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-16 flex justify-center">
                <button
                    onClick={onGenerateValueStack}
                    disabled={!isAllGraded}
                    className="gradient-primary text-primary-foreground py-6 px-12 rounded-2xl text-2xl font-black uppercase tracking-widest shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.05] active:scale-[0.98] disabled:opacity-50 group"
                >
                    <span className="flex items-center gap-3">
                        Next: Value Stack
                        <ChevronRight className="h-8 w-8 group-hover:translate-x-1 transition-transform" />
                    </span>
                </button>
            </div>

            <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
        {onRefine && <RefineCommentBox onRefine={onRefine} />}
        </div>
    );
};
