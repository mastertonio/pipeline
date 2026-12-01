export interface FrameworkInput {
  company_name: string;
  company_url: string;
  industry: string;
  target_market: string;
  main_problem: string;
  solution: string;
  key_benefits: string;
}

export interface TFARSection {
  thoughts: {
    line1: string;
    line2: string;
  };
  feelings: {
    line1: string;
    line2: string;
  };
  actions: {
    line1: string;
    line2: string;
  };
  results: {
    line1: string;
    line2: string;
  };
}

export interface FrameworkResponse {
  project_id: string;
  circumstance: string;
  circumstance_description: string;
  false_belief: string;
  why_statement: string;
  negative_tfar: TFARSection;
  positive_tfar: TFARSection;
}

export interface ImpactArea {
  area_number: number;
  title: string;
  tagline: string;
  keyword_left: string;
  keyword_right: string;
  main_statement: string;
  bullets: string[];
  testimonial: string;
  diagnostic_question: string;
}

export interface CoverPage {
  main_title: string;
  subtitle: string;
  keyword_left: string;
  keyword_right: string;
}

export interface ImpactAreasResponse {
  cover_page: CoverPage;
  impact_areas: ImpactArea[];
}

export interface ClientProfile {
  name: string;
  title_role: string;
  photo_url: string;
}

export interface BeforeAfter {
  before_headline: string;
  before_quote: string;
  after_headline: string;
  after_quote: string;
}

export interface QASection {
  question: string;
  answer: string;
  icon_type: string;
}

export interface UseCaseResponse {
  client_profile: ClientProfile;
  before_after: BeforeAfter;
  current_challenge: QASection;
  why_choose_company: QASection;
  why_not_competitor: QASection;
  results_achieved: QASection;
  message_to_prospects: {
    headline: string;
    message: string;
  };
  closing_statement: {
    statement: string;
  };
}

export type WizardStep = 'input' | 'framework' | 'impact-areas' | 'use-case' | 'client-journey' | 'wheel-of-reality' | 'value-stack' | 'objection-maze' | 'friction-thoughts' | 'audit-tool';

// Client Journey Draft Types
export interface ClientJourneyDraftRequest {
  company_url: string;
  company_name?: string;
  industry?: string;
  target_market?: string;
  main_problem?: string;
  solution?: string;
}

export interface DraftStep {
  step_number: number;
  title: string;
  subtitle: string | null;
  timeline: string | null;
  description: string;
}

export interface DraftCompanyInfo {
  company_name: string;
  company_url: string;
  industry: string;
  value_proposition: string;
  why_statement: string;
  company_summary: string;
  target_market: string | null;
  main_problem: string | null;
}

export interface ClientJourneyDraftResponse {
  company_info: DraftCompanyInfo;
  steps: DraftStep[];
}

// Client Journey Types
export interface ClientJourneyInput {
  company_name: string;
  company_url: string;
  industry: string;
  value_proposition: string;
  step_titles: string[];
  step_subtitles: (string | null)[];
  step_timelines: (string | null)[];
  step_descriptions: (string | null)[];
  advisor_name: string;
  advisor_title: string;
  advisor_description: string;
  solution: string;
  target_audience: string;
  main_problem: string;
}

export interface ClientJourneyStep {
  step_number: number;
  step_title: string;
  step_subtitle: string | null;
  timeline: string | null;
  we_section: string;
  testimonial_client_names: string;
  testimonial_quote: string;
  message_to_prospect: string;
}

export interface BioPage {
  advisor_name: string;
  advisor_title: string;
  advisor_photo_url?: string | null;
  bio_sections: {
    claim_to_fame: string[];
    fun_fact: string;
    favorite_quote: string;
    why_work_with_me: string;
  };
}

export interface Promise {
  title: string;
  description: string;
}

export interface GoalsAndPromises {
  advisor_name: string;
  advisor_title: string;
  advisor_quote: string;
  goal_statement: string;
  promises: Promise[];
}

export interface ClientJourneyResponse {
  cover_mission_statement: string;
  cover_left_keyword: string;
  cover_right_keyword: string;
  cover_center_tagline: string;
  steps: ClientJourneyStep[];
  bio_page: BioPage;
  goals_and_promises: GoalsAndPromises;
}

// Wheel of Reality Types
export interface GradeMessage {
  grade: number;
  tier: 'red' | 'orange' | 'green';
  message: string;
}

export interface WheelCategory {
  category_letter: string;
  title: string;
  is_impact_area: boolean;
  grades: GradeMessage[];
}

export interface WheelOfRealityResponse {
  categories: WheelCategory[];
}

export interface WheelOfRealityRequest {
  project_id?: string;
  company_url: string;
  target_market: string;
  main_problem: string;
  solution: string;
  impact_area_titles: string[];
}

// Value Stack Types
export interface ValueStackItem {
  item_number: number;
  title: string;
  bullets: string[];
  image_keyword: string;
}

export interface ValueStackResponse {
  items: ValueStackItem[];
}

export interface ValueStackRequest {
  project_id?: string;
  company_url: string;
  target_market: string;
  main_problem: string;
  solution: string;
  impact_area_titles: string[];
}

// Shared request shape for the 3 new modules
export interface NewModuleRequest {
  project_id?: string;
  company_url: string;
  target_market: string;
  main_problem: string;
  solution_description: string;
}

// Objection Maze
export interface BullseyePath {
  label: string;
  statement_1: string;
  statement_2: string;
}

export interface ObjectionPath {
  label: string;
  statement_1: string;
  statement_2: string;
}

export interface ObjectionMazeResponse {
  bullseye: BullseyePath;
  objection_1: ObjectionPath;
  objection_2: ObjectionPath;
}

// Friction Thoughts & Fears
export interface FrictionArea {
  title: string;
  sub_fears: string[];
  resolutions: string[];
}

export interface FrictionThoughtsResponse {
  fears: FrictionArea[];
}

// Audit Tool
export interface AuditQuestion {
  question_number: number;
  question: string;
}

export interface MiniAuditQuestion {
  question_number: number;
  question: string;
}

export interface AuditCategory {
  category_number: number;
  category_name: string;
  questions: AuditQuestion[];
  mini_audit_questions: MiniAuditQuestion[];
  score_band_low: string;
  score_band_mid: string;
  score_band_high: string;
}

export interface AuditToolResponse {
  categories: AuditCategory[];
}
