import { useState } from 'react';
import type {
  FrameworkInput,
  FrameworkResponse,
  ImpactAreasResponse,
  UseCaseResponse,
  ClientJourneyResponse,
  ClientJourneyInput,
  WizardStep,
  WheelOfRealityResponse,
  ValueStackResponse,
  ObjectionMazeResponse,
  FrictionThoughtsResponse,
  AuditToolResponse
} from '@/types/framework';
import { apiService } from '@/services/api';
import { useToast } from "@/hooks/use-toast";
import { InputForm } from '@/components/framework/InputForm';
import { FrameworkDisplay } from '@/components/framework/FrameworkDisplay';
import { ImpactAreasDisplay } from '@/components/framework/ImpactAreasDisplay';
import { UseCaseDisplay } from '@/components/framework/UseCaseDisplay';
import { ClientJourneyDisplay } from '@/components/framework/ClientJourneyDisplay';
import { ClientJourneyForm, ClientJourneyFormData } from '@/components/framework/ClientJourneyForm';
import { WheelOfRealityDisplay } from '@/components/framework/WheelOfRealityDisplay';
import { ValueStackDisplay } from '@/components/framework/ValueStackDisplay';
import { ObjectionMazeDisplay } from '@/components/framework/ObjectionMazeDisplay';
import { FrictionThoughtsDisplay } from '@/components/framework/FrictionThoughtsDisplay';
import { AuditToolDisplay } from '@/components/framework/AuditToolDisplay';
import { WizardNavigation } from '@/components/framework/WizardNavigation';
import { GenerationNotice } from '@/components/framework/GenerationNotice';
import { LoadingState } from '@/components/framework/LoadingState';

const Index = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<WizardStep>('input');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  const [formData, setFormData] = useState<FrameworkInput>({
    company_name: '',
    company_url: '',
    industry: '',
    target_market: '',
    main_problem: '',
    solution: '',
    key_benefits: ''
  });

  const [projectId, setProjectId] = useState<string | null>(null);
  const [frameworkData, setFrameworkData] = useState<FrameworkResponse | null>(null);
  const [impactAreasData, setImpactAreasData] = useState<ImpactAreasResponse | null>(null);
  const [useCaseData, setUseCaseData] = useState<UseCaseResponse | null>(null);
  const [clientJourneyData, setClientJourneyData] = useState<ClientJourneyResponse | null>(null);
  const [wheelOfRealityData, setWheelOfRealityData] = useState<WheelOfRealityResponse | null>(null);
  const [valueStackData, setValueStackData] = useState<ValueStackResponse | null>(null);
  const [objectionMazeData, setObjectionMazeData] = useState<ObjectionMazeResponse | null>(null);
  const [frictionThoughtsData, setFrictionThoughtsData] = useState<FrictionThoughtsResponse | null>(null);
  const [auditToolData, setAuditToolData] = useState<AuditToolResponse | null>(null);
  const [showClientJourneyForm, setShowClientJourneyForm] = useState(true);
  const [clientJourneyFormData, setClientJourneyFormData] = useState<ClientJourneyFormData>({
    company_name: '',
    company_url: '',
    industry: '',
    value_proposition: '',
    advisor_name: '',
    advisor_title: '',
    advisor_description: '',
    solution: '',
    target_audience: '',
    main_problem: '',
    steps: [{ title: '', subtitle: '', timeline: '', description: '' }]
  });

  const handleInputSubmit = async (data: FrameworkInput) => {
    setFormData(data);
    setIsLoading(true);
    setLoadingMessage('Analyzing your business framework...');

    try {
      const result = await apiService.generateFramework(data);
      setFrameworkData(result);
      setProjectId(result.project_id);
      setCurrentStep('framework');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate framework. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImpactAreas = async () => {
    if (!frameworkData) return;

    setIsLoading(true);
    setLoadingMessage('Generating 4 Impact Areas...');

    try {
      const result = await apiService.generateImpactAreas(formData, frameworkData, projectId);
      setImpactAreasData(result);
      setCurrentStep('impact-areas');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate impact areas. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateUseCase = async () => {
    if (!frameworkData || !impactAreasData) return;

    setIsLoading(true);
    setLoadingMessage('Creating client use case...');

    try {
      const result = await apiService.generateUseCase(formData, frameworkData, impactAreasData, projectId);
      setUseCaseData(result);
      setCurrentStep('use-case');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate use case. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditInput = () => {
    setCurrentStep('input');
  };

  // ───────────────────────────────────────────────
  // "Next: Client Journey" — calls draft endpoint
  // ───────────────────────────────────────────────
  const handleGenerateClientJourneyDraft = async () => {
    setIsLoading(true);
    setLoadingMessage('Auto-generating client journey steps...');

    try {
      const draftResult = await apiService.generateClientJourneyDraft({
        company_url: formData.company_url,
        company_name: formData.company_name || undefined,
        industry: formData.industry || undefined,
        target_market: formData.target_market || undefined,
        main_problem: formData.main_problem || undefined,
        solution: formData.solution || undefined,
      });

      // Pre-populate the client journey form with AI-generated data
      // Advisor info is left EMPTY for the user to fill in
      setClientJourneyFormData({
        company_name: draftResult.company_info.company_name,
        company_url: draftResult.company_info.company_url || formData.company_url,
        industry: draftResult.company_info.industry,
        value_proposition: draftResult.company_info.value_proposition,
        advisor_name: '',   // LEFT EMPTY — user must fill
        advisor_title: '',  // LEFT EMPTY — user must fill
        advisor_description: '',  // LEFT EMPTY — user must fill
        solution: formData.solution || '',
        target_audience: draftResult.company_info.target_market || formData.target_market || '',
        main_problem: draftResult.company_info.main_problem || formData.main_problem || '',
        steps: draftResult.steps.map(step => ({
          title: step.title,
          subtitle: step.subtitle || '',
          timeline: step.timeline || '',
          description: step.description,
        })),
      });

      setShowClientJourneyForm(true);
      setCurrentStep('client-journey');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate client journey draft. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClientJourneySubmit = async (data: ClientJourneyInput) => {
    // Create new form data object
    const newFormData = {
      company_name: data.company_name,
      company_url: data.company_url,
      industry: data.industry,
      value_proposition: data.value_proposition,
      advisor_name: data.advisor_name,
      advisor_title: data.advisor_title,
      advisor_description: data.advisor_description,
      solution: data.solution,
      target_audience: data.target_audience,
      main_problem: data.main_problem,
      steps: data.step_titles.map((title, i) => ({
        title,
        subtitle: data.step_subtitles[i] || '',
        timeline: data.step_timelines[i] || '',
        description: data.step_descriptions[i] || ''
      }))
    };

    // Check if input is the same as before and we already have data
    const inputUnchanged = clientJourneyData &&
      JSON.stringify(newFormData) === JSON.stringify(clientJourneyFormData);

    if (inputUnchanged) {
      // Same input, just show the previous result
      setShowClientJourneyForm(false);
      return;
    }

    // Save form data for persistence
    setClientJourneyFormData(newFormData);

    setIsLoading(true);
    setLoadingMessage('Generating your client journey...');

    try {
      const result = await apiService.generateClientJourney(data, projectId);
      setClientJourneyData(result);
      setShowClientJourneyForm(false);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate client journey. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClientJourney = () => {
    setShowClientJourneyForm(true);
  };

  const navigateTo = (step: WizardStep) => {
    if (step === 'framework' && !frameworkData) return;
    if (step === 'impact-areas' && !impactAreasData) return;
    if (step === 'use-case' && !useCaseData) return;
    // Generate the same prefilled draft when entering through the navigation.
    if (step === 'client-journey' && !clientJourneyData && !clientJourneyFormData.company_url && formData.company_url) {
      void handleGenerateClientJourneyDraft();
      return;
    }
    // Client journey is always accessible for its form
    if (step === 'wheel-of-reality' && !wheelOfRealityData) return;
    if (step === 'value-stack' && !valueStackData) return;
    if (step === 'objection-maze' && !objectionMazeData) return;
    if (step === 'friction-thoughts' && !frictionThoughtsData) return;
    if (step === 'audit-tool' && !auditToolData) return;
    setCurrentStep(step);
  };

  const handleGenerateWheelOfReality = async () => {
    if (!impactAreasData) {
      toast({ title: 'Generate impact areas first', description: 'Open Discovery Framework and generate your impact areas before continuing.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setLoadingMessage('Generating your custom Wheel of Reality...');

    try {
      const result = await apiService.generateWheelOfReality({
        ...(projectId ? { project_id: projectId } : {}),
        company_url: formData.company_url,
        target_market: formData.target_market || '',
        main_problem: formData.main_problem || '',
        solution: formData.solution || '',
        impact_area_titles: impactAreasData.impact_areas.map(a => a.title.toUpperCase())
      });
      setWheelOfRealityData(result);
      setCurrentStep('wheel-of-reality');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate Wheel of Reality.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateValueStack = async () => {
    if (!impactAreasData) {
      toast({ title: 'Generate impact areas first', description: 'Open Discovery Framework and generate your impact areas before continuing.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setLoadingMessage('Finalizing your Value Stack...');

    try {
      const result = await apiService.generateValueStack({
        ...(projectId ? { project_id: projectId } : {}),
        company_url: formData.company_url,
        target_market: formData.target_market || '',
        main_problem: formData.main_problem || '',
        solution: formData.solution || '',
        impact_area_titles: impactAreasData.impact_areas.map(a => a.title.toUpperCase())
      });
      setValueStackData(result);
      setCurrentStep('value-stack');
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate Value Stack.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefineFramework = async (comment: string) => {
    if (!frameworkData) return;
    try {
      const result = await apiService.refineFramework(frameworkData, comment);
      setFrameworkData(result);
      toast({ title: "Success", description: "Framework refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine framework.", variant: "destructive" });
    }
  };

  const handleRefineImpactAreas = async (comment: string) => {
    if (!impactAreasData) return;
    try {
      const result = await apiService.refineImpactAreas(impactAreasData, comment);
      setImpactAreasData(result);
      toast({ title: "Success", description: "Impact Areas refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Impact Areas.", variant: "destructive" });
    }
  };

  const handleRefineUseCase = async (comment: string) => {
    if (!useCaseData) return;
    try {
      const result = await apiService.refineCaseStudy(useCaseData, comment);
      setUseCaseData(result);
      toast({ title: "Success", description: "Case Study refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Case Study.", variant: "destructive" });
    }
  };

  const handleRefineClientJourney = async (comment: string) => {
    if (!clientJourneyData) return;
    try {
      const result = await apiService.refineClientJourney(clientJourneyData, comment);
      setClientJourneyData(result);
      toast({ title: "Success", description: "Client Journey refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Client Journey.", variant: "destructive" });
    }
  };

  const handleRefineWheelOfReality = async (comment: string) => {
    if (!wheelOfRealityData) return;
    try {
      const result = await apiService.refineWheelOfReality(wheelOfRealityData, comment);
      setWheelOfRealityData(result);
      toast({ title: "Success", description: "Wheel of Reality refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Wheel of Reality.", variant: "destructive" });
    }
  };

  const handleRefineValueStack = async (comment: string) => {
    if (!valueStackData) return;
    try {
      const result = await apiService.refineValueStack(valueStackData, comment);
      setValueStackData(result);
      toast({ title: "Success", description: "Value Stack refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Value Stack.", variant: "destructive" });
    }
  };

  const handleGenerateObjectionMaze = async () => {
    setIsLoading(true);
    setLoadingMessage('Generating Objection Maze...');
    try {
      const result = await apiService.generateObjectionMaze({
        ...(projectId ? { project_id: projectId } : {}),
        company_url: formData.company_url,
        target_market: formData.target_market,
        main_problem: formData.main_problem,
        solution_description: formData.solution,
      });
      setObjectionMazeData(result);
      setCurrentStep('objection-maze');
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to generate Objection Maze.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefineObjectionMaze = async (comment: string) => {
    if (!objectionMazeData) return;
    try {
      const result = await apiService.refineObjectionMaze(objectionMazeData, comment);
      setObjectionMazeData(result);
      toast({ title: "Success", description: "Objection Maze refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Objection Maze.", variant: "destructive" });
    }
  };

  const handleGenerateFrictionThoughts = async () => {
    setIsLoading(true);
    setLoadingMessage('Generating Friction Thoughts & Fears...');
    try {
      const result = await apiService.generateFrictionThoughts({
        ...(projectId ? { project_id: projectId } : {}),
        company_url: formData.company_url,
        target_market: formData.target_market,
        main_problem: formData.main_problem,
        solution_description: formData.solution,
      });
      setFrictionThoughtsData(result);
      setCurrentStep('friction-thoughts');
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to generate Friction Thoughts.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefineFrictionThoughts = async (comment: string) => {
    if (!frictionThoughtsData) return;
    try {
      const result = await apiService.refineFrictionThoughts(frictionThoughtsData, comment);
      setFrictionThoughtsData(result);
      toast({ title: "Success", description: "Friction Thoughts refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Friction Thoughts.", variant: "destructive" });
    }
  };

  const handleGenerateAuditTool = async () => {
    setIsLoading(true);
    setLoadingMessage('Generating Presentation Audit Tool...');
    try {
      const result = await apiService.generateAuditTool({
        ...(projectId ? { project_id: projectId } : {}),
        company_url: formData.company_url,
        target_market: formData.target_market,
        main_problem: formData.main_problem,
        solution_description: formData.solution,
      });
      setAuditToolData(result);
      setCurrentStep('audit-tool');
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to generate Audit Tool.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefineAuditTool = async (comment: string) => {
    if (!auditToolData) return;
    try {
      const result = await apiService.refineAuditTool(auditToolData, comment);
      setAuditToolData(result);
      toast({ title: "Success", description: "Audit Tool refined successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refine Audit Tool.", variant: "destructive" });
    }
  };

  if (isLoading) {
    return <LoadingState message={loadingMessage} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <WizardNavigation
        currentStep={currentStep}
        onNavigate={navigateTo}
        hasFramework={!!frameworkData}
        hasImpactAreas={!!impactAreasData}
        hasUseCase={!!useCaseData}
        hasClientJourney={true}
        hasWheelOfReality={!!wheelOfRealityData}
        hasValueStack={!!valueStackData}
        hasObjectionMaze={!!objectionMazeData}
        hasFrictionThoughts={!!frictionThoughtsData}
        hasAuditTool={!!auditToolData}
      />

      <main className="container max-w-5xl py-8 px-4">
        <GenerationNotice />
        {currentStep === 'input' && (
          <InputForm
            initialData={formData}
            onSubmit={handleInputSubmit}
          />
        )}

        {currentStep === 'framework' && frameworkData && (
          <FrameworkDisplay
            data={frameworkData}
            onEditInput={handleEditInput}
            onGenerateImpactAreas={handleGenerateImpactAreas}
            onRefine={handleRefineFramework}
          />
        )}

        {currentStep === 'impact-areas' && impactAreasData && (
          <ImpactAreasDisplay
            data={impactAreasData}
            onGenerateUseCase={handleGenerateUseCase}
            onRefine={handleRefineImpactAreas}
          />
        )}

        {currentStep === 'use-case' && useCaseData && (
          <div>
            <UseCaseDisplay 
              data={useCaseData} 
              onRefine={handleRefineUseCase}
            />
            {/* "Next: Client Journey" button */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleGenerateClientJourneyDraft}
                className="gradient-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                Next: Client Journey
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {currentStep === 'client-journey' && (
          showClientJourneyForm ? (
            <ClientJourneyForm initialData={clientJourneyFormData} onSubmit={handleClientJourneySubmit} />
          ) : (
            clientJourneyData && (
              <div>
                <div className="mb-6 flex justify-end">
                  <button
                    onClick={handleEditClientJourney}
                    className="text-sm text-primary hover:text-primary/80 underline"
                  >
                    ← Edit Form
                  </button>
                </div>
                <ClientJourneyDisplay 
                  data={clientJourneyData} 
                  onRefine={handleRefineClientJourney}
                />

                {/* Next: Wheel of Reality button */}
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={handleGenerateWheelOfReality}
                    className="gradient-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                  >
                    Next: Wheel of Reality
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            )
          )
        )}

        {currentStep === 'wheel-of-reality' && wheelOfRealityData && (
          <WheelOfRealityDisplay
            data={wheelOfRealityData}
            onGenerateValueStack={handleGenerateValueStack}
            onRefine={handleRefineWheelOfReality}
          />
        )}

        {currentStep === 'value-stack' && valueStackData && (
          <div>
            <ValueStackDisplay
              data={valueStackData}
              onRefine={handleRefineValueStack}
            />
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleGenerateObjectionMaze}
                className="gradient-primary text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                Next: Objection Maze
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {currentStep === 'objection-maze' && objectionMazeData && (
          <ObjectionMazeDisplay
            data={objectionMazeData}
            onRefine={handleRefineObjectionMaze}
            onNext={handleGenerateFrictionThoughts}
          />
        )}

        {currentStep === 'friction-thoughts' && frictionThoughtsData && (
          <FrictionThoughtsDisplay
            data={frictionThoughtsData}
            onRefine={handleRefineFrictionThoughts}
            onNext={handleGenerateAuditTool}
          />
        )}

        {currentStep === 'audit-tool' && auditToolData && (
          <AuditToolDisplay
            data={auditToolData}
            onRefine={handleRefineAuditTool}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
