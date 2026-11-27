import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import type { ClientJourneyInput } from '@/types/framework';
import {
    Globe,
    User,
    Briefcase,
    Target,
    ListOrdered,
    Users,
    AlertCircle,
    ArrowRight,
    Plus,
    X,
    Lightbulb
} from 'lucide-react';

export interface ClientJourneyFormData {
    company_name: string;
    company_url: string;
    industry: string;
    value_proposition: string;
    advisor_name: string;
    advisor_title: string;
    advisor_description: string;
    solution: string;
    target_audience: string;
    main_problem: string;
    steps: { title: string; subtitle: string; timeline: string; description: string }[];
}

interface ClientJourneyFormProps {
    initialData: ClientJourneyFormData;
    onSubmit: (data: ClientJourneyInput) => void;
}

export const ClientJourneyForm = ({ initialData, onSubmit }: ClientJourneyFormProps) => {
    const [formData, setFormData] = useState({
        company_name: initialData.company_name,
        company_url: initialData.company_url,
        industry: initialData.industry,
        value_proposition: initialData.value_proposition,
        advisor_name: initialData.advisor_name,
        advisor_title: initialData.advisor_title,
        advisor_description: initialData.advisor_description,
        solution: initialData.solution,
        target_audience: initialData.target_audience,
        main_problem: initialData.main_problem
    });

    const [steps, setSteps] = useState(initialData.steps.length > 0 ? initialData.steps : [{ title: '', subtitle: '', timeline: '', description: '' }]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const clientJourneyInput: ClientJourneyInput = {
            ...formData,
            step_titles: steps.map(s => s.title.trim()),
            step_subtitles: steps.map(s => s.subtitle.trim() || null),
            step_timelines: steps.map(s => s.timeline.trim() || null),
            step_descriptions: steps.map(s => s.description.trim() || null),
            advisor_description: formData.advisor_description,
        };

        onSubmit(clientJourneyInput);
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleStepChange = (index: number, field: 'title' | 'subtitle' | 'timeline' | 'description', value: string) => {
        setSteps(prev => {
            const newSteps = [...prev];
            newSteps[index] = { ...newSteps[index], [field]: value };
            return newSteps;
        });
    };

    const addStep = () => {
        setSteps(prev => [...prev, { title: '', subtitle: '', timeline: '', description: '' }]);
    };

    const removeStep = (index: number) => {
        if (steps.length > 1) {
            setSteps(prev => prev.filter((_, i) => i !== index));
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                    Client Journey Generator
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Review the journey draft below, edit as needed, then fill in advisor details and generate
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Information */}
                <div className="bg-card rounded-xl shadow-card p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <h2 className="text-lg font-semibold text-foreground">Company Information</h2>
                        <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200">Auto-filled</Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="company_name" className="flex items-center gap-2 text-sm font-medium">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                Company Name
                            </Label>
                            <Input
                                id="company_name"
                                value={formData.company_name}
                                onChange={(e) => handleChange('company_name', e.target.value)}
                                placeholder="Q3 Advisors"
                                className="bg-background"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="company_url" className="flex items-center gap-2 text-sm font-medium">
                                <Globe className="h-4 w-4 text-muted-foreground" />
                                Company URL
                            </Label>
                            <Input
                                id="company_url"
                                required
                                type="url"
                                value={formData.company_url}
                                onChange={(e) => handleChange('company_url', e.target.value)}
                                placeholder="https://example.com"
                                className="bg-background"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="industry" className="flex items-center gap-2 text-sm font-medium">
                            <Briefcase className="h-4 w-4 text-muted-foreground" />
                            Industry
                        </Label>
                        <Input
                            id="industry"
                            value={formData.industry}
                            onChange={(e) => handleChange('industry', e.target.value)}
                            placeholder="Tax advisory and financial planning for retirees"
                            className="bg-background"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="value_proposition" className="flex items-center gap-2 text-sm font-medium">
                            <Target className="h-4 w-4 text-muted-foreground" />
                            Value Proposition
                        </Label>
                        <Textarea
                            id="value_proposition"
                            value={formData.value_proposition}
                            onChange={(e) => handleChange('value_proposition', e.target.value)}
                            placeholder="Help clients pay no more taxes than legally required while maximizing retirement wealth"
                            rows={2}
                            className="bg-background resize-none"
                        />
                    </div>
                </div>

                {/* Advisor Information — NOT auto-filled */}
                <div className="bg-card rounded-xl shadow-card p-6 md:p-8 space-y-6 ring-2 ring-primary/30">
                    <div className="flex items-center gap-2 mb-4">
                        <User className="h-5 w-5 text-primary" />
                        <h2 className="text-lg font-semibold text-foreground">Advisor Information</h2>
                        <Badge variant="outline" className="ml-2 bg-amber-50 text-amber-700 border-amber-200">Required — fill manually</Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="advisor_name" className="flex items-center gap-2 text-sm font-medium">
                                <User className="h-4 w-4 text-muted-foreground" />
                                Advisor Name *
                            </Label>
                            <Input
                                id="advisor_name"
                                required
                                value={formData.advisor_name}
                                onChange={(e) => handleChange('advisor_name', e.target.value)}
                                placeholder="Tyson Fuller"
                                className="bg-background"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="advisor_title" className="flex items-center gap-2 text-sm font-medium">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                Advisor Title *
                            </Label>
                            <Input
                                id="advisor_title"
                                required
                                value={formData.advisor_title}
                                onChange={(e) => handleChange('advisor_title', e.target.value)}
                                placeholder="CFP®"
                                className="bg-background"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="advisor_description" className="flex items-center gap-2 text-sm font-medium">
                            <User className="h-4 w-4 text-muted-foreground" />
                            About the Advisor (fun facts, background, personality)
                        </Label>
                        <Textarea
                            id="advisor_description"
                            value={formData.advisor_description}
                            onChange={(e) => handleChange('advisor_description', e.target.value)}
                            placeholder="e.g. Loves hiking in the Rockies, former college basketball player, passionate about financial literacy..."
                            rows={3}
                            className="bg-background resize-none"
                        />
                    </div>
                </div>

                {/* Target Audience */}
                <div className="bg-card rounded-xl shadow-card p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Users className="h-5 w-5 text-primary" />
                        <h2 className="text-lg font-semibold text-foreground">Target Audience & Problem</h2>
                        <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200">Auto-filled</Badge>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="target_audience" className="flex items-center gap-2 text-sm font-medium">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            Target Audience
                        </Label>
                        <Textarea
                            id="target_audience"
                            value={formData.target_audience}
                            onChange={(e) => handleChange('target_audience', e.target.value)}
                            placeholder="Retirees planning Roth conversions and tax optimization"
                            rows={2}
                            className="bg-background resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="main_problem" className="flex items-center gap-2 text-sm font-medium">
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                            Main Problem
                        </Label>
                        <Textarea
                            id="main_problem"
                            value={formData.main_problem}
                            onChange={(e) => handleChange('main_problem', e.target.value)}
                            placeholder="Overpaying taxes and missing optimization opportunities"
                            rows={2}
                            className="bg-background resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="solution" className="flex items-center gap-2 text-sm font-medium">
                            <Lightbulb className="h-4 w-4 text-muted-foreground" />
                            Solution
                        </Label>
                        <Textarea
                            id="solution"
                            value={formData.solution}
                            onChange={(e) => handleChange('solution', e.target.value)}
                            placeholder="Tax optimization and strategic planning services"
                            rows={2}
                            className="bg-background resize-none"
                        />
                    </div>
                </div>

                {/* Journey Steps */}
                <div className="bg-card rounded-xl shadow-card p-6 md:p-8 space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <ListOrdered className="h-5 w-5 text-primary" />
                            <h2 className="text-lg font-semibold text-foreground">Journey Steps</h2>
                            <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200">Auto-generated — editable</Badge>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addStep}
                            className="gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Add Step
                        </Button>
                    </div>

                    <div className="space-y-4">
                        {steps.map((step, index) => (
                            <div key={index} className="relative border border-border rounded-lg p-4 bg-background/50">
                                <div className="flex items-center justify-between mb-3">
                                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                        Step {index + 1}
                                    </Badge>
                                    {steps.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeStep(index)}
                                            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-3 gap-4 mb-3">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-muted-foreground">Step Title *</Label>
                                        <Input
                                            value={step.title}
                                            required
                                            onChange={(e) => handleStepChange(index, 'title', e.target.value)}
                                            placeholder="Discovery Consult"
                                            className="bg-background"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-muted-foreground">Subtitle (optional)</Label>
                                        <Input
                                            value={step.subtitle}
                                            onChange={(e) => handleStepChange(index, 'subtitle', e.target.value)}
                                            placeholder="CONTRACT & DEPOSIT DUE"
                                            className="bg-background"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-muted-foreground">Timeline (optional)</Label>
                                        <Input
                                            value={step.timeline}
                                            onChange={(e) => handleStepChange(index, 'timeline', e.target.value)}
                                            placeholder="*WITHIN 24 HR"
                                            className="bg-background"
                                        />
                                    </div>
                                </div>

                                {/* Description field */}
                                <div className="space-y-2">
                                    <Label className="text-xs text-muted-foreground">Description (AI-generated, editable)</Label>
                                    <Textarea
                                        value={step.description}
                                        onChange={(e) => handleStepChange(index, 'description', e.target.value)}
                                        placeholder="2-3 sentence description of what happens in this step..."
                                        rows={2}
                                        className="bg-background resize-none"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center">
                    <Button
                        type="submit"
                        size="lg"
                        className="gradient-primary text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Generate Client Journey
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </form>
        </div>
    );
};
