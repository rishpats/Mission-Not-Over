/**
 * CENTRALIZED CONTENT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit this file to update text, captions, transcripts, or asset paths across
 * MISSION NOT OVER — THE FLIGHT RECORDER without needing to modify React components.
 */

export interface AudioRecordingItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  audioSrc: string;
  recordedContext: string;
  transcript: string[];
}

export interface MediaAssetItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  aspectRatio?: 'square' | 'landscape' | 'portrait';
  isOptional?: boolean;
}

export interface CaseStudyPdfItem {
  id: string;
  code: string;
  organization: string;
  proposalTitle: string;
  statusLabel: string;
  summary: string;
  scopeNotes: string[];
  pdfSrc: string;
}

export interface ChallengeScenario {
  id: string;
  code: string;
  domain: string;
  promptTitle: string;
  scenarioBrief: string;
  first12Hours: string;
  hours12To36: string;
  final12HoursDeliverable: string;
  keyConstraintCheck: string;
}

export const NAVIGATION_SECTIONS = [
  { id: 'black-box', index: '01', label: 'The Black Box' },
  { id: 'flight-recorder', index: '02', label: 'Flight Recorder' },
  { id: 'the-operator', index: '03', label: 'The Operator' },
  { id: 'mission-files', index: '04', label: 'Mission Files' },
  { id: 'wispr-flow', index: '05', label: 'Wispr Flow' },
  { id: 'project-wingman', index: '06', label: 'Project Wingman' },
  { id: 'next-mission', index: '07', label: 'Next Mission' },
] as const;

export const BLACK_BOX_DATA = {
  owner: 'Rishit Pathania',
  title: 'MISSION NOT OVER — THE FLIGHT RECORDER',
  lead: 'An indexed personal documentary and operational record. Built to replace static résumé claims with verifiable work evidence, personal audio logs, structured case proposals, and tool workflows.',
  briefingNote:
    'Every entry in this recorder separates verified execution from work in progress and conceptual proposals. No metrics, outcomes, or responsibilities are fabricated.',
  introAudio: {
    id: 'intro-briefing',
    code: 'REC-00 · INTRO BRIEFING',
    title: 'Opening Flight Deck Briefing',
    subtitle: 'Why this record exists and how to navigate the dossier',
    audioSrc: '/assets/audio/intro.mp3',
    recordedContext: 'Voice Briefing · Local Asset: /assets/audio/intro.mp3',
    transcript: [
      '[Place your actual intro.mp3 transcript here. By default, transcripts remain visible so visitors can read alongside or without audio playback.]',
      'Welcome to Mission Not Over — The Flight Recorder. Rather than handing over a conventional résumé, this record documents how I think, what I have executed across brand and public engagements, the case proposals I have researched, and the tools I am actively building.',
    ],
  } satisfies AudioRecordingItem,
};

export const FLIGHT_RECORDER_LOGS: AudioRecordingItem[] = [
  {
    id: 'log-01',
    code: 'LOG 01 / 05',
    title: 'Personal Log I — Foundations & First Principles',
    subtitle: 'Origin context and early lessons in discipline and curiosity',
    audioSrc: '/assets/audio/log-01.mp3',
    recordedContext: 'Personal Audio Log 01 · /assets/audio/log-01.mp3',
    transcript: [
      '[Transcript Placeholder — Replace with verbatim transcript of log-01.mp3 once recorded.]',
      'This slot is reserved for the first personal audio log examining foundational turning points and perspective.',
    ],
  },
  {
    id: 'log-02',
    code: 'LOG 02 / 05',
    title: 'Personal Log II — Navigating Ambiguity',
    subtitle: 'Learning to operate when the playbook changes',
    audioSrc: '/assets/audio/log-02.mp3',
    recordedContext: 'Personal Audio Log 02 · /assets/audio/log-02.mp3',
    transcript: [
      '[Transcript Placeholder — Replace with verbatim transcript of log-02.mp3 once recorded.]',
      'This slot is reserved for the second personal audio log covering transitions, setbacks, and recalibration.',
    ],
  },
  {
    id: 'log-03',
    code: 'LOG 03 / 05',
    title: 'Personal Log III — Entering the Field',
    subtitle: 'Moving from academic theory to real-world execution',
    audioSrc: '/assets/audio/log-03.mp3',
    recordedContext: 'Personal Audio Log 03 · /assets/audio/log-03.mp3',
    transcript: [
      '[Transcript Placeholder — Replace with verbatim transcript of log-03.mp3 once recorded.]',
      'This slot is reserved for the third personal audio log reflecting on hands-on project work and accountability.',
    ],
  },
  {
    id: 'log-04',
    code: 'LOG 04 / 05',
    title: 'Personal Log IV — Systems Over Shortcuts',
    subtitle: 'Why workflow instrumentation and clarity matter',
    audioSrc: '/assets/audio/log-04.mp3',
    recordedContext: 'Personal Audio Log 04 · /assets/audio/log-04.mp3',
    transcript: [
      '[Transcript Placeholder — Replace with verbatim transcript of log-04.mp3 once recorded.]',
      'This slot is reserved for the fourth personal audio log on building repeatable habits and technological curiosity.',
    ],
  },
  {
    id: 'log-05',
    code: 'LOG 05 / 05',
    title: 'Personal Log V — The Unfinished Trajectory',
    subtitle: 'Why the mission is not over and what comes next',
    audioSrc: '/assets/audio/log-05.mp3',
    recordedContext: 'Personal Audio Log 05 · /assets/audio/log-05.mp3',
    transcript: [
      '[Transcript Placeholder — Replace with verbatim transcript of log-05.mp3 once recorded.]',
      'This slot is reserved for the fifth personal audio log looking forward to the next operational chapter.',
    ],
  },
];

export const BLAQ_WATER_DATA = {
  title: 'BLAQ Water',
  roleLabel: 'Brand & Content Execution',
  summary:
    'Actual creative deliverables, platform assets, and editorial content decisions produced for BLAQ Water. Presented strictly through real creative work without fabricated performance metrics or speculative competitor frameworks.',
  mythBustingCarousel: [
    {
      id: 'blaq-slide-1',
      title: 'Slide 01 — Myth-Busting Series Cover',
      caption: 'Slide 1 of 5 · Featured myth-busting carousel opener (/assets/images/blaq/carousel/slide-01.jpg)',
      src: '/assets/images/blaq/carousel/slide-01.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-slide-2',
      title: 'Slide 02 — Common Misconception Breakdown',
      caption: 'Slide 2 of 5 · Addressing consumer questions directly (/assets/images/blaq/carousel/slide-02.jpg)',
      src: '/assets/images/blaq/carousel/slide-02.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-slide-3',
      title: 'Slide 03 — Ingredient & Mineral Context',
      caption: 'Slide 3 of 5 · Clear factual explanation (/assets/images/blaq/carousel/slide-03.jpg)',
      src: '/assets/images/blaq/carousel/slide-03.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-slide-4',
      title: 'Slide 04 — Everyday Usage Clarification',
      caption: 'Slide 4 of 5 · Practical product framing (/assets/images/blaq/carousel/slide-04.jpg)',
      src: '/assets/images/blaq/carousel/slide-04.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-slide-5',
      title: 'Slide 05 — Summary & Takeaway',
      caption: 'Slide 5 of 5 · Closing frame of the 5-slide carousel (/assets/images/blaq/carousel/slide-05.jpg)',
      src: '/assets/images/blaq/carousel/slide-05.jpg',
      aspectRatio: 'square' as const,
    },
  ] satisfies MediaAssetItem[],
  instagramCreatives: [
    {
      id: 'blaq-ig-1',
      title: 'Instagram Creative 01',
      caption: 'Actual Instagram visual creative · /assets/images/blaq/instagram/ig-01.jpg',
      src: '/assets/images/blaq/instagram/ig-01.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-ig-2',
      title: 'Instagram Creative 02',
      caption: 'Actual Instagram visual creative · /assets/images/blaq/instagram/ig-02.jpg',
      src: '/assets/images/blaq/instagram/ig-02.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-ig-3',
      title: 'Instagram Creative 03',
      caption: 'Actual Instagram visual creative · /assets/images/blaq/instagram/ig-03.jpg',
      src: '/assets/images/blaq/instagram/ig-03.jpg',
      aspectRatio: 'square' as const,
    },
    {
      id: 'blaq-ig-4',
      title: 'Instagram Creative 04',
      caption: 'Actual Instagram visual creative · /assets/images/blaq/instagram/ig-04.jpg',
      src: '/assets/images/blaq/instagram/ig-04.jpg',
      aspectRatio: 'square' as const,
    },
  ] satisfies MediaAssetItem[],
  linkedinGallery: [
    {
      id: 'blaq-li-1',
      title: 'LinkedIn Post Creative 01',
      caption: 'LinkedIn brand communication creative · /assets/images/blaq/linkedin/li-01.jpg',
      src: '/assets/images/blaq/linkedin/li-01.jpg',
      aspectRatio: 'landscape' as const,
    },
    {
      id: 'blaq-li-2',
      title: 'LinkedIn Post Creative 02',
      caption: 'LinkedIn brand communication creative · /assets/images/blaq/linkedin/li-02.jpg',
      src: '/assets/images/blaq/linkedin/li-02.jpg',
      aspectRatio: 'landscape' as const,
    },
    {
      id: 'blaq-li-3',
      title: 'LinkedIn Post Creative 03',
      caption: 'LinkedIn brand communication creative · /assets/images/blaq/linkedin/li-03.jpg',
      src: '/assets/images/blaq/linkedin/li-03.jpg',
      aspectRatio: 'landscape' as const,
    },
  ] satisfies MediaAssetItem[],
  optionalWorkflowScreenshots: [
    {
      id: 'blaq-opt-calendar',
      title: 'Content Calendar Screenshot (Optional)',
      caption: 'Actual content planning calendar · /assets/images/blaq/optional/content-calendar.jpg',
      src: '/assets/images/blaq/optional/content-calendar.jpg',
      aspectRatio: 'landscape' as const,
      isOptional: true,
    },
    {
      id: 'blaq-opt-tracker',
      title: 'Publishing Tracker Screenshot (Optional)',
      caption: 'Actual publishing schedule tracker · /assets/images/blaq/optional/publishing-tracker.jpg',
      src: '/assets/images/blaq/optional/publishing-tracker.jpg',
      aspectRatio: 'landscape' as const,
      isOptional: true,
    },
  ] satisfies MediaAssetItem[],
  contentDecisionCaseStudy: {
    heading: 'Content-Decision Case Study — Addressing Product Scepticism Directly',
    context:
      'Functional alkaline black water naturally prompts visual curiosity and questions from first-time viewers regarding what gives the water its colour and what it does.',
    decision:
      'Instead of relying solely on lifestyle imagery, structured a clear five-slide myth-busting carousel alongside platform-specific Instagram and LinkedIn creatives to answer foundational product questions in plain language.',
    executionNote:
      '[Replace or expand with your exact editorial notes on copy hierarchy, visual pacing, and asset preparation for BLAQ Water.]',
  },
};

export const UNITED_WAY_DATA = {
  title: 'United Way',
  roleLabel: 'Community & Field Engagement · Photograph-Led Record',
  summary:
    'A photograph-led record of on-ground participation with United Way. Captions conservatively describe the visible activity and confirmed personal involvement without extrapolating unverified titles or metrics.',
  photographs: [
    {
      id: 'uw-photo-1',
      title: 'Field Activity Documentation 01',
      caption:
        '[Placeholder Caption — Describe only the visible activity in uw-01.jpg and your confirmed direct participation.]',
      src: '/assets/images/united-way/uw-01.jpg',
      aspectRatio: 'landscape' as const,
    },
    {
      id: 'uw-photo-2',
      title: 'Field Activity Documentation 02',
      caption:
        '[Placeholder Caption — Describe only the visible activity in uw-02.jpg and your confirmed direct participation.]',
      src: '/assets/images/united-way/uw-02.jpg',
      aspectRatio: 'landscape' as const,
    },
    {
      id: 'uw-photo-3',
      title: 'Field Activity Documentation 03',
      caption:
        '[Placeholder Caption — Describe only the visible activity in uw-03.jpg and your confirmed direct participation.]',
      src: '/assets/images/united-way/uw-03.jpg',
      aspectRatio: 'landscape' as const,
    },
    {
      id: 'uw-photo-4',
      title: 'Field Activity Documentation 04',
      caption:
        '[Placeholder Caption — Describe only the visible activity in uw-04.jpg and your confirmed direct participation.]',
      src: '/assets/images/united-way/uw-04.jpg',
      aspectRatio: 'landscape' as const,
    },
  ] satisfies MediaAssetItem[],
};

export const ASSAM_GOVT_DATA = {
  organization: 'GOVERNMENT OF ASSAM',
  subtitle: 'Public Sector Engagement | Confidential',
  statement: 'Further details of the engagement and specific contributions are confidential.',
};

export const THESIS_OS_DATA = {
  name: 'ThesisOS',
  statusBadge: 'IN PROGRESS',
  tagline: 'A structured research, synthesis, and argument-tracking workspace currently under active development.',
  description:
    'ThesisOS is an in-progress personal build—not a completed commercial release. To maintain transparency, capabilities are separated strictly into what is currently working, what is actively in development, and what is planned next.',
  columns: {
    working: [
      'Core workspace layout and document organization shell',
      'Structured note capture and source citation card formatting',
      'Local state persistence for draft research threads',
    ],
    inDevelopment: [
      'Cross-reference linking between primary sources and thesis claims',
      'Outline-to-draft split view for rapid section assembly',
      'Export formatting for structured markdown and briefing memos',
    ],
    planned: [
      'Automated bibliography validation and dead-link checks',
      'Timeline visualization for historical or longitudinal case data',
      'Keyboard-first command palette for rapid source retrieval',
    ],
  },
};

export const CASE_STUDY_DECKS: CaseStudyPdfItem[] = [
  {
    id: 'ep-biocomposites',
    code: 'CASE PROPOSAL 01',
    organization: 'EP Biocomposites',
    proposalTitle: 'Strategic & Operational Case Proposal (Original Deck)',
    statusLabel: 'Independent Case Study Proposal · Based on Original Presentation',
    summary:
      'An independent strategic analysis and proposal prepared as an original presentation deck examining EP Biocomposites. Presented strictly as a case proposal—not claiming adoption or implementation by the company.',
    scopeNotes: [
      'Source Material: Original presentation deck (/assets/pdfs/ep-biocomposites-deck.pdf)',
      'Nature of Work: Analytical case study and strategic proposal',
      'Mobile Support: Includes direct Open PDF and Download PDF fallbacks for mobile browsers',
    ],
    pdfSrc: '/assets/pdfs/ep-biocomposites-deck.pdf',
  },
  {
    id: 'fancode',
    code: 'CASE PROPOSAL 02',
    organization: 'FanCode',
    proposalTitle: 'Product & Growth Case Proposal (Original Deck)',
    statusLabel: 'Independent Case Study Proposal · Based on Original Presentation',
    summary:
      'An independent product and user-journey case study prepared as an original presentation deck for FanCode. Presented strictly as a proposed framework—not claiming internal implementation by FanCode.',
    scopeNotes: [
      'Source Material: Original presentation deck (/assets/pdfs/fancode-deck.pdf)',
      'Nature of Work: Product teardown and proposed feature/engagement deck',
      'Mobile Support: Includes direct Open PDF and Download PDF fallbacks for mobile browsers',
    ],
    pdfSrc: '/assets/pdfs/fancode-deck.pdf',
  },
];

export const WISPR_FLOW_DATA = {
  title: 'WISPR FLOW — FROM THOUGHT TO EXECUTION',
  subtitle: 'Product-in-Practice Case Study · Personal Voice-to-Text Workflow Evidence',
  problemToSolve:
    'When drafting complex project briefs, case study outlines, or structured reflections, typing from a blank page often triggers premature self-editing—slowing down raw idea capture and losing the natural cadence of an argument.',
  howIUseVoiceInput:
    'I use Wispr Flow as the first-pass capture layer: speaking structured thoughts aloud while pacing or reviewing reference notes, letting Flow handle initial transcription and formatting, and then performing a deliberate editorial pass to tighten precision.',
  beforeAndAfterExamples: [
    {
      id: 'wispr-ex-1',
      contextLabel: 'Example 01 — Structuring a Case Proposal Problem Statement',
      spokenIntentNote:
        '[Placeholder — Replace with your actual spoken intent context for Example 01]',
      flowGeneratedText:
        '[Placeholder: Paste actual unedited Wispr Flow output here. Example structure: "We need to separate the core distribution bottleneck from the brand awareness issue because right now the deck treats both as the same problem..."]',
      myCorrectionsAndFinal:
        '[Placeholder: Paste your edited final output here, showing the exact structural adjustments, terminology tightening, or cuts you made after Flow generated the draft.]',
    },
    {
      id: 'wispr-ex-2',
      contextLabel: 'Example 02 — Capturing Rapid Research Observations for ThesisOS',
      spokenIntentNote:
        '[Placeholder — Replace with your actual spoken intent context for Example 02]',
      flowGeneratedText:
        '[Placeholder: Paste actual unedited Wispr Flow output here from your personal workflow.]',
      myCorrectionsAndFinal:
        '[Placeholder: Paste your corrected and finalized version here to demonstrate how you refine voice-dictated drafts into production copy.]',
    },
  ],
  screenRecording: {
    title: '30–45 Second Workflow Screen Recording',
    caption: 'Live capture of dictating via Wispr Flow and editing the resulting text in real time.',
    videoSrc: '/assets/video/wispr-flow-demo.mp4',
  },
  workflowReflection:
    'Voice input is not a replacement for rigorous editing; its value in my workflow is reducing the friction between an initial mental model and a workable first draft. Once the core logic is on screen via Wispr Flow, I can spend my cognitive energy on verification, structure, and clarity.',
};

export const PROJECT_WINGMAN_DATA = {
  title: 'PROJECT WINGMAN',
  statusBadge: 'CONCEPTUAL PROPOSAL · NOT AN EXISTING PRODUCT',
  subtitle: 'Proposed Personal AI Flight Deck & Decision Support Architecture',
  summary:
    'Project Wingman is an architectural proposal for a personal "AI Flight Deck"—designed to unify daily briefing context, active project checklists, and research threads into a single restrained interface. It is presented here as a system design proposal, not a deployed software product.',
  pillars: [
    {
      code: 'MODULE 01 · PRE-FLIGHT BRIEFING',
      title: 'Context Aggregation Without Noise',
      description:
        'A proposed morning synthesis layer that pulls open tasks, pending follow-ups, and active reading notes into a single one-page briefing sheet rather than scattered notifications.',
    },
    {
      code: 'MODULE 02 · INSTRUMENT CROSS-CHECK',
      title: 'Assumption & Evidence Ledger',
      description:
        'A proposed checklist mechanism where any strategic claim in a draft memo must be linked to a verified source document or explicitly flagged as an untested assumption.',
    },
    {
      code: 'MODULE 03 · POST-FLIGHT DEBRIEF',
      title: 'End-of-Day Execution Log',
      description:
        'A structured voice-and-text log capturing what shipped, where friction occurred, and what requires recalibration tomorrow.',
    },
  ],
};

export const CHALLENGE_48_HOUR_SCENARIOS: ChallengeScenario[] = [
  {
    id: 'scenario-01',
    code: 'SCENARIO 01',
    domain: 'D2C Brand & Content Positioning',
    promptTitle: 'Clarifying a misunderstood functional product in 48 hours',
    scenarioBrief:
      'A consumer brand has strong visual curiosity on social channels, but prospective buyers hesitate due to confusion about what the product actually contains and how it fits into daily routines.',
    first12Hours:
      'Audit actual customer questions across comments, DMs, and retail touchpoints. Group recurring objections into the top 4–5 concrete misconceptions rather than guessing what sounds clever.',
    hours12To36:
      'Draft a plain-language, slide-by-slide educational carousel and companion short-form copy that addresses each misconception with verifiable facts—zero exaggerated health claims.',
    final12HoursDeliverable:
      'Deliver ready-to-publish visual creatives, platform-adapted copy for Instagram and LinkedIn, and a clean publishing tracker to monitor qualitative audience questions post-launch.',
    keyConstraintCheck: 'No paid media dependency; relies on message clarity and visual hierarchy.',
  },
  {
    id: 'scenario-02',
    code: 'SCENARIO 02',
    domain: 'Product & Strategic Case Teardown',
    promptTitle: 'Structuring an actionable strategic deck for an unfamiliar sector in 48 hours',
    scenarioBrief:
      'You are given 48 hours to evaluate a company in a specialized industry (e.g., industrial biocomposites or digital sports media) and present a structured strategic proposal.',
    first12Hours:
      'Map the company’s current product lines, stated customer segments, and visible distribution bottlenecks using primary public filings, product walkthroughs, and user feedback.',
    hours12To36:
      'Isolate 2–3 high-leverage operational or product bottlenecks and formulate specific, bounded intervention proposals with clear trade-offs and implementation steps.',
    final12HoursDeliverable:
      'Compile an executive-ready presentation deck that separates observed facts from proposed hypotheses so decision-makers can evaluate the logic immediately.',
    keyConstraintCheck: 'Explicitly distinguishes external analysis from internal company data.',
  },
  {
    id: 'scenario-03',
    code: 'SCENARIO 03',
    domain: 'Workflow & Operations Setup',
    promptTitle: 'Turning scattered research and team updates into a single source of truth in 48 hours',
    scenarioBrief:
      'A fast-moving project is losing momentum because research notes, content drafts, and task statuses are fragmented across chat threads and ad-hoc documents.',
    first12Hours:
      'Inventory all active workstreams and classify every item into three strict states: Working / Shipped, In Development, or Planned.',
    hours12To36:
      'Set up a lightweight, zero-bloat tracking workspace and establish a voice-to-structured-note capture habit so updates take seconds rather than hours.',
    final12HoursDeliverable:
      'Publish the unified tracker with clear ownership, file path conventions, and a 5-minute asynchronous audio/video walkthrough for stakeholders.',
    keyConstraintCheck: 'Uses simple, maintainable static/local structures before introducing complex software.',
  },
];

export const NEXT_MISSION_DATA = {
  heading: 'THE NEXT MISSION',
  subtitle: 'Work Philosophy, Operating Principles & Direct Contact',
  philosophyQuote:
    'Clarity over theatrics. Show the actual work, label what is still in progress, respect confidentiality where required, and never stop building.',
  principles: [
    {
      title: 'Evidence Over Adjectives',
      body: 'A portfolio should let recruiters inspect real slides, real creatives, real transcripts, and honest status markers rather than unverified superlatives.',
    },
    {
      title: 'Structured Execution',
      body: 'Whether producing brand content, researching an industry deck, or prototyping a personal tool, clear structure turns ambiguity into forward motion.',
    },
    {
      title: 'Tool-Assisted, Human-Verified',
      body: 'Modern tools like voice capture and software workflows accelerate the first draft, but editorial judgment and accountability remain human responsibilities.',
    },
  ],
  contact: {
    ownerName: 'Rishit Pathania',
    email: 'pathaniarishit14@gmail.com',
    linkedinUrl: 'https://www.linkedin.com',
    locationNote: 'Available for impactful product, strategy, brand, and founder’s office roles.',
  },
};
