import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { FrameworkInput } from '@/types/framework';
import { Globe, Target, AlertCircle, Lightbulb, Building2, Sparkles, ArrowRight } from 'lucide-react';

interface InputFormProps {
  initialData: FrameworkInput;
  onSubmit: (data: FrameworkInput) => void;
}

export const InputForm = ({ initialData, onSubmit }: InputFormProps) => {
  const [formData, setFormData] = useState<FrameworkInput>(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof FrameworkInput, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fields = [
    // {
    //   key: 'company_name' as const,
    //   label: 'Company Name',
    //   placeholder: 'Acme Corp',
    //   icon: Building2,
    //   type: 'input'
    // },
    {
      key: 'company_url' as const,
      label: 'Company URL',
      placeholder: 'https://example.com',
      icon: Globe,
      type: 'input'
    },
    // {
    //   key: 'industry' as const,
    //   label: 'Industry',
    //   placeholder: 'SaaS, Healthcare, Construction...',
    //   icon: Building2,
    //   type: 'input'
    // },
    {
      key: 'target_market' as const,
      label: 'Target Market',
      placeholder: 'Small business owners struggling with tax planning',
      icon: Target,
      type: 'textarea'
    },
    {
      key: 'main_problem' as const,
      label: 'Main Problem',
      placeholder: 'Business owners paying more taxes than necessary',
      icon: AlertCircle,
      type: 'textarea'
    },
    {
      key: 'solution' as const,
      label: 'Your Solution',
      placeholder: 'Tax optimization and strategic planning services',
      icon: Lightbulb,
      type: 'textarea'
    },
    // {
    //   key: 'key_benefits' as const,
    //   label: 'Key Benefits',
    //   placeholder: 'Faster closings, competitive rates, exceptional support...',
    //   icon: Sparkles,
    //   type: 'textarea'
    // }
  ];

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Business Framework Generator
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Enter your business details to generate a comprehensive strategic framework
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-xl shadow-card p-6 md:p-8 space-y-6">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.key} className="space-y-2">
                <Label 
                  htmlFor={field.key} 
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {field.label}
                </Label>
                {field.type === 'input' ? (
                  <Input
                    type="url"
                    id={field.key}
                    required
                    value={formData[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="bg-background border-border focus:ring-2 focus:ring-primary/20"
                  />
                ) : (
                  <Textarea
                    id={field.key}
                    required
                    value={formData[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    className="bg-background border-border focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-center">
          <Button 
            type="submit" 
            size="lg"
            className="gradient-primary text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            Generate Framework
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </form>
    </div>
  );
};
