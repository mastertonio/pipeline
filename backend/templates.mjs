const defaultSteps = ['Discovery', 'Assessment', 'Strategy', 'Implementation', 'Review', 'Ongoing support'];
const impactTitles = ['Clarity and direction', 'Consistent delivery', 'Client confidence', 'Measurable progress'];
const auditTitles = ['Audience relevance', 'Problem clarity', 'Solution fit', 'Value communication', 'Evidence and trust', 'Objection handling', 'Next steps'];
const lines = (line1, line2) => ({ line1, line2 });
const qa = (question, answer, icon_type) => ({ question, answer, icon_type });

export function generateTemplate(module, input, projectId) {
  const market = input.target_market || input.target_audience || 'your clients';
  const problem = input.main_problem || 'unclear priorities and inconsistent progress';
  const solution = input.solution || input.solution_description || 'a clear, practical action plan';
  const name = input.company_name || new URL(input.company_url).hostname.replace(/^www\./, '');
  const titles = Array.isArray(input.impact_area_titles) && input.impact_area_titles.length ? input.impact_area_titles : impactTitles;
  const stepTitles = input.step_titles || defaultSteps;
  const mission = `Help ${market} address ${problem} through ${solution}.`;
  switch (module) {
    case 'framework': return {
      project_id: projectId,
      circumstance: `${market} face ${problem}.`,
      false_belief: `Draft hypothesis to validate: ${market} may believe that addressing this problem is too difficult or costly.`,
      why_statement: `We believe ${market} deserve a clear way forward. Our proposed approach is ${solution}.`,
      negative_tfar: {
        thoughts: lines(`I do not know how to address ${problem}.`, 'Changing the current approach feels uncertain.'),
        feelings: lines('Uncertain about the next step', 'Concerned about time, effort and cost'),
        actions: lines('Delay decisions and rely on reactive fixes', 'Work without agreed priorities or success measures'),
        results: lines('The original problem remains unresolved', 'Progress is difficult to measure'),
      },
      positive_tfar: {
        thoughts: lines(`There is a practical path using ${solution}.`, 'I can test the approach before expanding it.'),
        feelings: lines('Clearer about the available options', 'More confident with visible milestones'),
        actions: lines('Agree on priorities, responsibilities and a first step', 'Review evidence and adjust the plan regularly'),
        results: lines('Target outcome: a repeatable approach to the problem', 'Track results against a baseline; outcomes are not guaranteed'),
      },
    };
    case 'impact-areas': return {
      cover_page: { main_title: `Four priorities for ${name}`, subtitle: mission, keyword_left: 'CLEAR PRIORITIES', keyword_right: 'MEASURABLE ACTION' },
      impact_areas: impactTitles.map((title, i) => ({
        area_number: i + 1, title, tagline: `Build ${title.toLowerCase()} for ${market}`,
        keyword_left: ['UNDERSTAND', 'DELIVER', 'BUILD TRUST', 'MEASURE'][i], keyword_right: ['PRIORITIZE', 'IMPROVE', 'COMMUNICATE', 'ADAPT'][i],
        main_statement: `${mission} Focus ${i + 1}: ${title.toLowerCase()}.`,
        bullets: [`Document how ${problem} affects current work.`, `Agree on what ${title.toLowerCase()} means for ${market}.`, `Choose a practical activity supported by ${solution}.`, 'Assign an owner, milestone and review date.', 'Compare actual results with the baseline and adjust the approach.'],
        testimonial: 'Illustrative draft only: replace with a verified client testimonial before publication.',
        diagnostic_question: `How consistently do we demonstrate ${title.toLowerCase()}?`,
      })),
    };
    case 'case-study': return {
      client_profile: { name: 'Illustrative client scenario', title_role: `${market} — not a verified customer`, photo_url: '/placeholder.svg' },
      before_after: { before_headline: 'Starting situation', before_quote: `Illustrative scenario: facing ${problem}.`, after_headline: 'Intended future state', after_quote: `Proposed outcome: a clearer approach through ${solution}; results require validation.` },
      current_challenge: qa('What is the challenge?', `${market} need a practical response to ${problem}.`, 'challenge'),
      why_choose_company: qa(`Why consider ${name}?`, `Evaluate whether ${solution} addresses the client's priorities and constraints.`, 'choice'),
      why_not_competitor: qa('How should alternatives be compared?', 'Compare scope, fit, cost, responsibilities and available evidence; no competitor claims have been verified.', 'comparison'),
      results_achieved: qa('What results should be measured?', 'No achieved results were supplied. Record the baseline, agreed measures and verified outcomes here.', 'results'),
      message_to_prospects: { headline: 'Explore the next step', message: `Discuss how ${solution} could address ${problem} in your circumstances.` },
      closing_statement: { statement: 'Illustrative case study draft. Obtain client permission and verified evidence before publishing.' },
    };
    case 'client-journey/draft': return {
      company_info: { company_name: name, company_url: input.company_url, industry: input.industry || 'Not specified', value_proposition: mission, why_statement: mission, company_summary: `Draft based on your inputs for ${name}; the website has not been researched.`, target_market: input.target_market || null, main_problem: input.main_problem || null },
      steps: defaultSteps.map((title, i) => ({ step_number: i + 1, title, subtitle: null, timeline: null, description: `${title}: agree on the activities, owner and success criteria for ${solution}.` })),
    };
    case 'client-journey': return {
      cover_mission_statement: input.value_proposition || mission,
      cover_left_keyword: 'CLEAR PLAN', cover_right_keyword: 'SHARED PROGRESS', cover_center_tagline: `A practical journey with ${name}`,
      steps: stepTitles.map((title, i) => ({ step_number: i + 1, step_title: title, step_subtitle: input.step_subtitles?.[i] || null, timeline: input.step_timelines?.[i] || null,
        we_section: input.step_descriptions?.[i] || `Work together on ${title.toLowerCase()} to support ${solution}.`,
        testimonial_client_names: 'Illustrative placeholder', testimonial_quote: 'Add a verified client quote with permission.', message_to_prospect: `Confirm the scope and next action for ${title.toLowerCase()}.`,
      })),
      bio_page: { advisor_name: input.advisor_name, advisor_title: input.advisor_title, advisor_photo_url: null, bio_sections: { claim_to_fame: [input.advisor_description || 'Add verified experience and qualifications.'], fun_fact: 'Add an approved personal detail.', favorite_quote: 'Add a quote approved by the advisor.', why_work_with_me: `Discuss how ${solution} fits your priorities.` } },
      goals_and_promises: { advisor_name: input.advisor_name, advisor_title: input.advisor_title, advisor_quote: 'Proposed commitment: clear communication and agreed next steps.', goal_statement: mission, promises: [{ title: 'Clarity', description: 'Agree on scope and responsibilities before work begins.' }, { title: 'Transparency', description: 'Explain milestones, costs and assumptions.' }, { title: 'Review', description: 'Review progress against agreed measures.' }] },
    };
    case 'wheel-of-reality': return {
      categories: [...titles.slice(0, 4), ...impactTitles].slice(0, 4).concat(['Communication', 'Resources', 'Accountability', 'Adaptability']).map((title, i) => ({
        category_letter: String.fromCharCode(65 + i), title, is_impact_area: i < 4,
        grades: Array.from({ length: 10 }, (_, g) => ({ grade: g + 1, tier: g < 4 ? 'red' : g < 7 ? 'orange' : 'green', message: g < 4 ? `${title}: establish a baseline and prioritize one corrective action.` : g < 7 ? `${title}: strengthen consistency and review progress.` : `${title}: maintain the approach and verify continued results.` })),
      })),
    };
    case 'value-stack': return {
      items: titles.map((title, i) => ({ item_number: i + 1, title, bullets: [`Connect ${title.toLowerCase()} to the needs of ${market}.`, `Use ${solution} to define a practical deliverable.`, 'Agree on scope, evidence and a review milestone.'], image_keyword: 'business planning' })),
    };
    case 'objection-maze': return {
      bullseye: { label: 'Desired outcome', statement_1: `Address ${problem}.`, statement_2: `Explore ${solution} with ${market}.` },
      objection_1: { label: 'Time and effort', statement_1: 'How much work will this require?', statement_2: 'Agree on a manageable first step, ownership and a realistic timeline.' },
      objection_2: { label: 'Cost and uncertainty', statement_1: 'How will we know this is worth doing?', statement_2: 'Define scope, costs, a baseline and a review point before committing further.' },
    };
    case 'friction-thoughts': return {
      fears: ['Unclear value', 'Implementation effort', 'Trust and uncertainty', 'Maintaining progress'].map(title => ({ title, sub_fears: [`Will this help with ${problem}?`, 'What if the approach does not fit our situation?'], resolutions: [`Explain how ${solution} connects to an agreed priority.`, 'Start with a scoped activity and review evidence before expanding.'] })),
    };
    case 'audit': return {
      categories: auditTitles.map((title, i) => {
        const prompts = [
          `Does the presentation connect ${title.toLowerCase()} to ${market}?`, `Is ${problem} described in the audience's own terms?`,
          `Is the role of ${solution} explained clearly?`, 'Are assumptions distinguished from verified facts?',
          'Are claims supported by relevant evidence?', 'Are scope and limitations explained?', 'Is the language clear and specific?',
          'Are the audience\'s likely questions addressed?', 'Is there an owner for the next action?', 'Is there a measurable review point?',
        ];
        const questions = prompts.map((question, q) => ({ question_number: q + 1, question }));
        return { category_number: i + 1, category_name: title, questions, mini_audit_questions: [questions[0], questions[4], questions[9]], score_band_low: 'Prioritize the largest gaps. Rate each question from 1 to 5; document evidence for the rating.', score_band_mid: 'Improve consistency and strengthen supporting evidence. Review the weakest questions first.', score_band_high: 'Maintain quality and confirm that the presentation remains relevant to the audience.' };
      }),
    };
    default: throw new Error('Unknown module');
  }
}
