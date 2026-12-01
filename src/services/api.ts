import { FrameworkInput, FrameworkResponse, ImpactAreasResponse, UseCaseResponse, ImpactArea, ClientJourneyInput, ClientJourneyResponse, ClientJourneyDraftRequest, ClientJourneyDraftResponse, WheelOfRealityResponse, WheelOfRealityRequest, ValueStackResponse, ValueStackRequest, NewModuleRequest, ObjectionMazeResponse, FrictionThoughtsResponse, AuditToolResponse } from '@/types/framework';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL?.trim() || '/api').replace(/\/+$/, '');

async function apiFetch(url: string, options: RequestInit): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Cannot connect to the backend. Start it with npm run dev:backend and try again.');
  }
  if (!response.ok) {
    let message = `Request failed (HTTP ${response.status}). Please try again.`;
    try {
      const body = await response.json();
      if (typeof body.error?.message === 'string') {
        message = body.error.message;
        if (Array.isArray(body.error.details)) {
          message += ' ' + body.error.details.map((detail: { field: string; message: string }) => `${detail.field}: ${detail.message}`).join('; ');
        }
      }
    } catch { /* An unavailable development proxy may return a non-JSON error. */ }
    if ([502, 503, 504].includes(response.status) && message.startsWith('Request failed')) {
      message = 'The backend or AI provider is unavailable. Check the backend and try again.';
    }
    throw new Error(message);
  }
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('The API address returned a web page instead of framework data. Check the API routing configuration.');
  }
  return response;
}

export const apiService = {
  async generateFramework(data: FrameworkInput): Promise<FrameworkResponse> {
    const payload = {
      company_url: data.company_url,
      target_market: data.target_market,
      main_problem: data.main_problem,
      solution: data.solution
    };

    const response = await apiFetch(`${API_BASE_URL}/framework/`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    });
    return response.json();
  },

  async generateImpactAreas(data: FrameworkInput, framework: FrameworkResponse, projectId?: string | null): Promise<ImpactAreasResponse> {
    const payload = {
      ...(projectId ? { project_id: projectId } : {}),
      company_url: data.company_url,
      target_market: data.target_market,
      main_problem: data.main_problem,
      solution: data.solution,
      circumstance: framework.circumstance,
      circumstance_description: framework.circumstance_description,
      false_belief: framework.false_belief,
      why_statement: framework.why_statement,

      // Flatten negative TFAR
      negative_thoughts_line1: framework.negative_tfar.thoughts.line1,
      negative_thoughts_line2: framework.negative_tfar.thoughts.line2,
      negative_feelings_line1: framework.negative_tfar.feelings.line1,
      negative_feelings_line2: framework.negative_tfar.feelings.line2,
      negative_actions_line1: framework.negative_tfar.actions.line1,
      negative_actions_line2: framework.negative_tfar.actions.line2,
      negative_results_line1: framework.negative_tfar.results.line1,
      negative_results_line2: framework.negative_tfar.results.line2,

      // Flatten positive TFAR
      positive_thoughts_line1: framework.positive_tfar.thoughts.line1,
      positive_thoughts_line2: framework.positive_tfar.thoughts.line2,
      positive_feelings_line1: framework.positive_tfar.feelings.line1,
      positive_feelings_line2: framework.positive_tfar.feelings.line2,
      positive_actions_line1: framework.positive_tfar.actions.line1,
      positive_actions_line2: framework.positive_tfar.actions.line2,
      positive_results_line1: framework.positive_tfar.results.line1,
      positive_results_line2: framework.positive_tfar.results.line2
    };

    const response = await apiFetch(`${API_BASE_URL}/impact-areas/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });


    return response.json();
  },

  async generateUseCase(
    data: FrameworkInput,
    framework: FrameworkResponse,
    impactAreas: ImpactAreasResponse,
    projectId?: string | null
  ): Promise<UseCaseResponse> {
    // Collect impact area titles into a comma-separated string
    const impactAreaTitles = impactAreas.impact_areas
      .map((area: ImpactArea) => area.title)
      .join(', ');

    const payload = {
      ...(projectId ? { project_id: projectId } : {}),
      company_name: data.company_name,
      company_url: data.company_url,
      industry: data.industry,
      target_audience: data.target_market,
      main_problem: data.main_problem,
      solution: data.solution,
      key_benefits: data.key_benefits,
      circumstance: framework.circumstance,
      circumstance_description: framework.circumstance_description,
      impact_area_titles: impactAreaTitles
    };

    const response = await apiFetch(`${API_BASE_URL}/case-study/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });


    return response.json();
  },

  async generateClientJourneyDraft(data: ClientJourneyDraftRequest): Promise<ClientJourneyDraftResponse> {
    const response = await apiFetch(`${API_BASE_URL}/client-journey/draft`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });


    return response.json();
  },

  async generateClientJourney(data: ClientJourneyInput, projectId?: string | null): Promise<ClientJourneyResponse> {
    const payload = {
      ...(projectId ? { project_id: projectId } : {}),
      company_name: data.company_name,
      company_url: data.company_url,
      industry: data.industry || null,
      value_proposition: data.value_proposition || null,
      why_statement: null,
      company_summary: null,
      step_titles: data.step_titles,
      step_subtitles: data.step_subtitles,
      step_timelines: data.step_timelines,
      step_descriptions: data.step_descriptions,
      advisor_name: data.advisor_name,
      advisor_title: data.advisor_title,
      advisor_description: data.advisor_description || null,
      target_market: data.target_audience || null,
      main_problem: data.main_problem || null,
      solution: data.solution || null
    };

    const response = await apiFetch(`${API_BASE_URL}/client-journey/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });


    return response.json();
  },

  async generateWheelOfReality(data: WheelOfRealityRequest): Promise<WheelOfRealityResponse> {
    const response = await apiFetch(`${API_BASE_URL}/wheel-of-reality/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });


    return response.json();
  },

  async generateValueStack(data: ValueStackRequest): Promise<ValueStackResponse> {
    const response = await apiFetch(`${API_BASE_URL}/value-stack/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });


    return response.json();
  },

  async refineFramework(currentOutput: FrameworkResponse, comment: string): Promise<FrameworkResponse> {
    const response = await apiFetch(`${API_BASE_URL}/framework/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async refineImpactAreas(currentOutput: ImpactAreasResponse, comment: string): Promise<ImpactAreasResponse> {
    const response = await apiFetch(`${API_BASE_URL}/impact-areas/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async refineCaseStudy(currentOutput: UseCaseResponse, comment: string): Promise<UseCaseResponse> {
    const response = await apiFetch(`${API_BASE_URL}/case-study/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async refineClientJourney(currentOutput: ClientJourneyResponse, comment: string): Promise<ClientJourneyResponse> {
    const response = await apiFetch(`${API_BASE_URL}/client-journey/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async refineWheelOfReality(currentOutput: WheelOfRealityResponse, comment: string): Promise<WheelOfRealityResponse> {
    const response = await apiFetch(`${API_BASE_URL}/wheel-of-reality/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async refineValueStack(currentOutput: ValueStackResponse, comment: string): Promise<ValueStackResponse> {
    const response = await apiFetch(`${API_BASE_URL}/value-stack/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async generateObjectionMaze(data: NewModuleRequest): Promise<ObjectionMazeResponse> {
    const response = await apiFetch(`${API_BASE_URL}/objection-maze/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async refineObjectionMaze(currentOutput: ObjectionMazeResponse, comment: string): Promise<ObjectionMazeResponse> {
    const response = await apiFetch(`${API_BASE_URL}/objection-maze/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async generateFrictionThoughts(data: NewModuleRequest): Promise<FrictionThoughtsResponse> {
    const response = await apiFetch(`${API_BASE_URL}/friction-thoughts/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async refineFrictionThoughts(currentOutput: FrictionThoughtsResponse, comment: string): Promise<FrictionThoughtsResponse> {
    const response = await apiFetch(`${API_BASE_URL}/friction-thoughts/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  },

  async generateAuditTool(data: NewModuleRequest): Promise<AuditToolResponse> {
    const response = await apiFetch(`${API_BASE_URL}/audit/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async refineAuditTool(currentOutput: AuditToolResponse, comment: string): Promise<AuditToolResponse> {
    const response = await apiFetch(`${API_BASE_URL}/audit/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_output: currentOutput, user_comment: comment })
    });
    return response.json();
  }
};

