import type { FrameworkResponse, ImpactAreasResponse, UseCaseResponse } from '@/types/framework';

export const dummyFrameworkResponse: FrameworkResponse = {
  project_id: "00000000-0000-4000-8000-000000000000",
  circumstance: "COACHING",
  circumstance_description: "Coaching while styling",
  false_belief: "I need years of experience before I can build a coaching business",
  why_statement: "We believe stylists deserve to explore coaching alongside salon work, connecting their passion with a practical business path.",
  negative_tfar: {
    thoughts: {
      line1: "We already have tax software",
      line2: "all advisors are the same"
    },
    feelings: {
      line1: "Frustrated, overwhelmed &",
      line2: "not seeing financial freedom"
    },
    actions: {
      line1: "Failing to create additional",
      line2: "income or a plan for growth"
    },
    results: {
      line1: "Work paycheck to paycheck",
      line2: "with no passive income"
    }
  },
  positive_tfar: {
    thoughts: {
      line1: "Strategic planning changes everything",
      line2: "expert guidance is worth investment"
    },
    feelings: {
      line1: "Confident, empowered &",
      line2: "excited about financial future"
    },
    actions: {
      line1: "Building multiple income streams",
      line2: "with a clear growth strategy"
    },
    results: {
      line1: "Achieving financial freedom",
      line2: "with sustainable passive income"
    }
  }
};

export const dummyImpactAreasResponse: ImpactAreasResponse = {
  cover_page: {
    main_title: "4 CRITICAL AREAS EDGE MUST EXAMINE TO PROTECT SUCCESS AND AVOID THE HIDDEN FORCES THAT ERODE PROJECT BUSINESSES",
    subtitle: "AND THE 40-YEAR PROJECT FRAMEWORK THAT EXPOSES FAILURE PATTERNS AND GUIDES PROFITABLE, RESILIENT GROWTH.",
    keyword_left: "PROTECT MARGINS",
    keyword_right: "STRENGTHEN TEAMS"
  },
  impact_areas: [
    {
      area_number: 1,
      title: "COMMERCIAL MASTERY",
      tagline: "Stop Margin Leaks, Protect Profitability",
      keyword_left: "PROTECT MARGINS",
      keyword_right: "STRENGTHEN DISCIPLINE",
      main_statement: "Strengthen commercial discipline by exposing margin leaks early and creating profitability that becomes predictable, not accidental.",
      bullets: [
        "When you expose margin leaks early, you prevent seven-figure erosion, which immediately strengthens commercial discipline across projects.",
        "And as you defend scope consistently, variations reduce - allowing delivery to remain stable and financially predictable.",
        "That stability helps you identify risks sooner, enabling intervention before failures escalate into costly overruns.",
        "With earlier intervention in place, a unified commercial cadence becomes possible - giving leadership consistent visibility across every office.",
        "And with that visibility, margin decisions shift from intuition to insight... transforming profitability from accidental to intentionally reliable."
      ],
      testimonial: "We stopped margin leaks early and finally achieved predictable, reliable project profitability.",
      diagnostic_question: "ARE WE LEAKING MARGINS WITHOUT SEEING IT?"
    },
    {
      area_number: 2,
      title: "TEAM ALIGNMENT",
      tagline: "Unite Teams, Multiply Results",
      keyword_left: "ALIGN VISION",
      keyword_right: "BOOST PERFORMANCE",
      main_statement: "Create unstoppable team momentum by aligning individual goals with company vision and removing friction from collaboration.",
      bullets: [
        "When teams share a unified vision, miscommunication drops by 60%, which directly accelerates project delivery timelines.",
        "And as alignment strengthens, accountability increases - allowing each team member to own their outcomes confidently.",
        "That ownership creates psychological safety, enabling honest feedback and continuous improvement cycles.",
        "With improvement cycles in place, talent retention improves - giving you stability in your most valuable asset.",
        "And with that stability, scaling becomes natural... transforming growth from chaotic to systematically achievable."
      ],
      testimonial: "Our teams finally work as one unit. Project delivery has never been smoother.",
      diagnostic_question: "IS TEAM MISALIGNMENT COSTING US PROJECTS?"
    },
    {
      area_number: 3,
      title: "RISK INTELLIGENCE",
      tagline: "Anticipate Threats, Seize Opportunities",
      keyword_left: "IDENTIFY RISKS",
      keyword_right: "CAPTURE VALUE",
      main_statement: "Transform uncertainty into competitive advantage by building systematic risk detection and opportunity capture capabilities.",
      bullets: [
        "When you detect risks early, response time shrinks from weeks to hours, which dramatically reduces damage potential.",
        "And as detection improves, pattern recognition develops - allowing you to predict issues before they materialize.",
        "That prediction capability builds client confidence, enabling premium positioning in competitive markets.",
        "With premium positioning secured, negotiation leverage increases - giving you better terms and higher margins.",
        "And with better terms, reinvestment capacity grows... transforming your business from reactive to strategically proactive."
      ],
      testimonial: "We now see problems coming months ahead. Our clients trust us completely.",
      diagnostic_question: "ARE HIDDEN RISKS ERODING OUR PROFITS?"
    },
    {
      area_number: 4,
      title: "GROWTH ARCHITECTURE",
      tagline: "Scale Smart, Sustain Success",
      keyword_left: "BUILD SYSTEMS",
      keyword_right: "MULTIPLY IMPACT",
      main_statement: "Design scalable systems that multiply your impact while maintaining quality and protecting your team's wellbeing.",
      bullets: [
        "When you systematize success, replication becomes effortless, which allows growth without proportional resource increase.",
        "And as systems mature, training accelerates - allowing new team members to contribute value within days, not months.",
        "That rapid onboarding creates capacity buffers, enabling you to pursue opportunities without overextending.",
        "With capacity buffers in place, innovation becomes possible - giving you space to experiment and evolve.",
        "And with innovation culture, market leadership emerges... transforming your business from participant to industry standard-setter."
      ],
      testimonial: "We doubled our capacity without doubling our stress. Growth finally feels sustainable.",
      diagnostic_question: "IS OUR GROWTH SUSTAINABLE OR FRAGILE?"
    }
  ]
};

export const dummyUseCaseResponse: UseCaseResponse = {
  client_profile: {
    name: "Susan Jones",
    title_role: "Real Estate Agent",
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face"
  },
  before_after: {
    before_headline: "Situation before working with NEXA Mortgage",
    before_quote: "Inconsistent loan approvals led to deal delays.",
    after_headline: "Situation After working with NEXA Loan Officers",
    after_quote: "Streamlined Loan Processes led to more reliable loan approval times, allowing for quicker deal closures and happier clients."
  },
  current_challenge: {
    question: "WHAT'S YOUR CURRENT CHALLENGE?",
    answer: "My current challenge was finding a reliable mortgage partner who could offer competitive rates and ensure a smooth, quick process for my clients.",
    icon_type: "challenge"
  },
  why_choose_company: {
    question: "WHY DID YOU CHOOSE US?",
    answer: "I chose NEXA because of their reputation for fast turnarounds and their dedicated loan officers who truly understand the real estate market.",
    icon_type: "choice"
  },
  why_not_competitor: {
    question: "WHY NOT A COMPETITOR?",
    answer: "Other mortgage companies lacked the personalized service and couldn't match the competitive rates that NEXA consistently offers.",
    icon_type: "compare"
  },
  results_achieved: {
    question: "WHAT RESULTS HAVE YOU ACHIEVED?",
    answer: "Since partnering with NEXA, my deal closure rate has increased by 40%, and my clients consistently praise the smooth mortgage process.",
    icon_type: "results"
  },
  message_to_prospects: {
    headline: "MESSAGE TO REAL ESTATE AGENTS?",
    message: "If you're considering a new mortgage partner, NEXA Loan Officers offer unparalleled service and support. Partnering with them will not only enhance your clients' experience but also elevate your real estate business to new heights."
  },
  closing_statement: {
    statement: "The best decision you can make as a real estate agent"
  }
};
