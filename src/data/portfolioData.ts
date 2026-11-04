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

export interface CaseStudyBulletPoint {
  label: string;
  detail: string;
  slides?: number[];
  isEstimateOrRecommendation?: boolean;
}

export interface CaseStudySectionBlock {
  id: string;
  kicker: string;
  heading: string;
  slideRangeLabel?: string;
  estimateDisclaimer?: string;
  points: CaseStudyBulletPoint[];
}

export interface CaseStudyPdfItem {
  id: string;
  code: string;
  organization: string;
  proposalTitle: string;
  statusLabel: string;
  competitionAttribution?: {
    event: string;
    organizer: string;
    teamMembers: string[];
    attributionNote: string;
    slideNumber?: number;
  };
  summary: string;
  estimatesNotice?: string;
  sections: CaseStudySectionBlock[];
  scopeNotes: string[];
  individualContribution: {
    isSupplied: boolean;
    heading: string;
    text: string;
  };
  pdfSrc: string;
  downloadFilename: string;
  pageCount?: number;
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
  owner: 'RISHIT PATHANIA',
  headlineLine1: 'THE MISSION CHANGED.',
  headlineLine2: "THE DRIVE DIDN'T.",
  paragraphs: [
    "This isn't a highlight reel or a story about having everything figured out.",
    "It's a record of the things I've tried, the work I've done, the setbacks I've faced, and the person I'm still trying to become.",
    "Some missions don't go according to plan. You learn, regroup, and find another way forward.",
  ],
  closingLine: 'Welcome to my flight recorder.',
  heroImageSrc: '/assets/photos/personal/black-box-hero.jpg',
  heroImageAlt: 'Rishit Pathania — Personal Flight Recorder Photograph',
  introAudio: {
    id: 'intro-briefing',
    code: 'REC-00 · INTRO BRIEFING',
    title: 'Flight Recorder — Opening Audio Briefing',
    subtitle: 'Recorded introduction to Mission Not Over — The Flight Recorder',
    audioSrc: '/assets/audio/intro.mp3',
    recordedContext: 'SOURCE: /assets/audio/intro.mp3',
    transcript: [
      "I'm Rishit. This isn't a highlight reel or a story about having everything figured out.",
      "It's a record of the things I've tried, the work I've done, the setbacks I've faced, and the person I'm still trying to become.",
      "Some missions don't go according to plan. You learn, regroup, and find another way forward.",
      'Welcome to my flight recorder. Mission not over.',
    ],
  } satisfies AudioRecordingItem,
};

export const FLIGHT_RECORDER_LOGS: AudioRecordingItem[] = [
  {
    id: 'log-001',
    code: 'LOG 001 / 005',
    title: 'LOG 001 — THE PERSON I GREW UP WATCHING',
    subtitle: 'Discipline, sacrifice, and the example set at home',
    audioSrc: '/assets/audio/log-001.mp3',
    recordedContext: 'SOURCE: /assets/audio/log-001.mp3',
    photoSrc: '/assets/photos/logs/log-001.jpg',
    photoCaption: 'Personal photograph associated with Log 001',
    transcript: [
      'I think a lot of who I am today comes from the person I grew up watching. My father came from a background where not much was handed to him. He came from a poor background, so he worked really hard, built a life for himself and our family, and served the nation.',
      'Growing up, I saw the discipline he carried with him. I saw the sacrifices too—the missed occasions, the time away from family, and the responsibilities that came with his work.',
      "I don't think I understood all of it when I was younger, but looking back, I realize how much of it influenced the way I think about ambition, commitment, and responsibility.",
      'For a long time, I wanted to do something that would make him proud—and I had a fairly clear idea of what that looked like.',
    ],
  },
  {
    id: 'log-002',
    code: 'LOG 002 / 005',
    title: 'LOG 002 — THE DREAM',
    subtitle: 'Pursuing the cockpit, NDA, and AFSB Dehradun',
    audioSrc: '/assets/audio/log-002.mp3',
    recordedContext: 'SOURCE: /assets/audio/log-002.mp3',
    photoSrc: '/assets/photos/logs/log-002.jpg',
    photoCaption: 'Personal photograph associated with Log 002',
    transcript: [
      'I wanted to join the armed forces, and somewhere along the way, that ambition became something much more specific: I wanted to become a fighter pilot.',
      'I remember watching Top Gun: Maverick and being completely fascinated by it as a kid—the aircraft, the precision, the pressure, the people behind the cockpit. It was the kind of work that demanded everything from you. I wanted that.',
      "I pursued the NDA route like everyone else and eventually made it to AFSB Dehradun. For a while, it felt like I was getting closer to the life I wanted and had imagined for myself. But I didn't know then that this would become one of the biggest turning points in my life.",
    ],
  },
  {
    id: 'log-003',
    code: 'LOG 003 / 005',
    title: 'LOG 003 — THE REJECTION',
    subtitle: 'Screening out at AFSB, compounding setbacks, and sitting with failure',
    audioSrc: '/assets/audio/log-003.mp3',
    recordedContext: 'SOURCE: /assets/audio/log-003.mp3',
    photoSrc: '/assets/photos/logs/log-003.jpg',
    photoCaption: 'Personal photograph associated with Log 003',
    transcript: [
      "In short, I didn't make it through AFSB—I got screened out in the interview. And honestly, that hurt a lot. It wasn't just about clearing a selection process; it was about having to let go of something I had imagined myself doing for years. It was about making my father proud.",
      "There were other setbacks around that time too. I broke my foot while playing football in class 12th. JEE didn't work out; CUET didn't work out either. At some point, it started feeling like I was constantly preparing for something, putting in the effort, and still falling short.",
      "I won't dress that up as some sort of beautiful lesson—it was frustrating. There were moments when I questioned myself and wondered what I was actually good at, and whether I'm actually good or not as well. And I think that is an important part of the story, because not every setback comes with an immediate lesson. Sometimes you just have to sit with it—and I did.",
    ],
  },
  {
    id: 'log-004',
    code: 'LOG 004 / 005',
    title: 'LOG 004 — THE DEBRIEF',
    subtitle: 'Recalibrating across brand growth, public sector projects, and building tools',
    audioSrc: '/assets/audio/log-004.mp3',
    recordedContext: 'SOURCE: /assets/audio/log-004.mp3',
    photoSrc: '/assets/photos/logs/log-004.jpg',
    photoCaption: 'Personal photograph associated with Log 004',
    transcript: [
      'After that, I had to figure out what came next. So I did what anyone would do—I started exploring ideas, different fields: finance, consulting, research, marketing, and social impact.',
      "From working on brand growth at BLAQ Water, to contributing to projects under Jal Jeevan Mission with the Government of Assam, and now building ThesisOS, I've had the chance to work on problems I never imagined I would be dealing with.",
      "I'm still learning, but I've discovered that I enjoy figuring things out, taking ownership, and turning ideas into something practical. Maybe the route changed, but the willingness to keep working didn't.",
    ],
  },
  {
    id: 'log-005',
    code: 'LOG 005 / 005',
    title: 'LOG 005 — A DIFFERENT MISSION',
    subtitle: 'Jitna ragda utna tagda — the route changed, the drive hasn’t',
    audioSrc: '/assets/audio/log-005.mp3',
    recordedContext: 'SOURCE: /assets/audio/log-005.mp3',
    photoSrc: '/assets/photos/logs/log-005.jpg',
    photoCaption: 'Personal photograph associated with Log 005',
    transcript: [
      "There's a saying in the Army: 'Jitna ragda, utna tagda'—the more you're put through, the tougher you become. I don't think I've figured everything out; I still have a lot to prove and a lot to learn. But every setback, every project, and every new challenge has been part of the process.",
      "And as for making my father proud, I'm sure that I'll do that someday—and my father is proud of me now as well.",
      "So the mission may have changed, the drive hasn't. Mission not over. Over and out.",
    ],
  },
];

export interface BlaqLinkedinItem extends MediaAssetItem {
  purpose?: string;
}

export interface BlaqCarouselCampaignConfig {
  id: string;
  code: string;
  title: string;
  caption: string;
  folderPath: string;
  pdfSrc: string;
  pdfDownloadName: string;
  maxSlides: number;
}

export interface BlaqReelItem {
  id: string;
  code: string;
  title: string;
  caption: string;
  roleNote: string;
  videoSrc: string;
  posterSrc: string;
}

export const BLAQ_WATER_DATA = {
  sectionTitle: 'THE BRAND ENGINE',
  subtitle: 'BLAQ Water | Brand Growth & Content Operations',
  introParagraphs: [
    'During my internship at BLAQ Water, I worked across brand growth, content operations and digital marketing for Instagram and LinkedIn.',
    'My work involved translating product positioning into social media content, developing creative ideas, working on carousels and designs, and supporting the content publishing process.',
    'I contributed to a consistent publishing workflow, with more than ten posts and reels going out each month.',
    'This section is a showcase of the creative work I contributed to and the process behind it.',
  ],
  /**
   * 1. TWO SEPARATE CAROUSEL CAMPAIGNS
   * Campaign 01: HOT TAKE (/assets/blaq-water/carousel/campaign-01/)
   * Campaign 02: MYTH-BUSTING SERIES (/assets/blaq-water/carousel/campaign-02/)
   */
  carouselCampaigns: [
    {
      id: 'blaq-campaign-01',
      code: 'CAMPAIGN 01',
      title: 'HOT TAKE',
      caption:
        'Multi-slide social carousel campaign translating product positioning into sharp visual storytelling for Instagram.',
      folderPath: '/assets/blaq-water/carousel/campaign-01',
      pdfSrc: '/assets/blaq-water/carousel/campaign-01/original.pdf',
      pdfDownloadName: 'HOT-TAKE-original.pdf',
      maxSlides: 20,
    },
    {
      id: 'blaq-campaign-02',
      code: 'CAMPAIGN 02',
      title: 'MYTH-BUSTING SERIES',
      caption:
        'Educational carousel campaign translating product positioning into clear visual storytelling for Instagram.',
      folderPath: '/assets/blaq-water/carousel/campaign-02',
      pdfSrc: '/assets/blaq-water/carousel/campaign-02/original.pdf',
      pdfDownloadName: 'MYTH-BUSTING-SERIES-original.pdf',
      maxSlides: 20,
    },
  ] satisfies BlaqCarouselCampaignConfig[],
  /**
   * 2. THREE INSTAGRAM REELS — IN MOTION SHOWCASE
   * Only verified existing MP4 files are displayed in production (zero empty video slots).
   */
  reelShowcase: {
    title: 'IN MOTION — INSTAGRAM REEL SHOWCASE',
    subtitle: 'Short-Form Vertical Video Execution (9:16)',
    reels: [
      {
        id: 'blaq-reel-01',
        code: 'REEL 01',
        title: 'Instagram Reel 01',
        caption:
          'Short-form vertical reel translating product positioning into social video content.',
        roleNote: 'Brand Growth & Content Operations',
        videoSrc: '/assets/blaq-water/instagram-reels/reel-01.mp4',
        posterSrc: '/assets/blaq-water/instagram-reels/reel-01-poster.png',
      },
      {
        id: 'blaq-reel-02',
        code: 'REEL 02',
        title: 'Instagram Reel 02',
        caption:
          'Vertical social video execution supporting the monthly Instagram publishing workflow.',
        roleNote: 'Brand Growth & Content Operations',
        videoSrc: '/assets/blaq-water/instagram-reels/reel-02.mp4',
        posterSrc: '/assets/blaq-water/instagram-reels/reel-02-poster.png',
      },
      {
        id: 'blaq-reel-03',
        code: 'REEL 03',
        title: 'Instagram Reel 03',
        caption:
          'Short-form brand storytelling and visual content produced for Instagram.',
        roleNote: 'Brand Growth & Content Operations',
        videoSrc: '/assets/blaq-water/instagram-reels/reel-03.mp4',
        posterSrc: '/assets/blaq-water/instagram-reels/reel-03-poster.png',
      },
    ] satisfies BlaqReelItem[],
  },
  /**
   * 3. INSTAGRAM STATIC CREATIVES (PNG)
   * Connects /assets/blaq-water/instagram-creatives/ig-01.png through ig-04.png.
   */
  instagramCreativesCandidates: [
    {
      id: 'blaq-ig-01',
      title: 'Instagram Creative 01',
      caption: 'Static Instagram creative produced for BLAQ Water.',
      src: '/assets/blaq-water/instagram-creatives/ig-01.png',
    },
    {
      id: 'blaq-ig-02',
      title: 'Instagram Creative 02',
      caption: 'Static Instagram creative produced for BLAQ Water.',
      src: '/assets/blaq-water/instagram-creatives/ig-02.png',
    },
    {
      id: 'blaq-ig-03',
      title: 'Instagram Creative 03',
      caption: 'Static Instagram creative produced for BLAQ Water.',
      src: '/assets/blaq-water/instagram-creatives/ig-03.png',
    },
    {
      id: 'blaq-ig-04',
      title: 'Instagram Creative 04',
      caption: 'Static Instagram creative produced for BLAQ Water.',
      src: '/assets/blaq-water/instagram-creatives/ig-04.png',
    },
  ] satisfies MediaAssetItem[],
  /**
   * 4. LINKEDIN WORK (PNG)
   * Connects /assets/blaq-water/linkedin/li-01.png and li-02.png under a single shared heading (LINKEDIN WORK).
   * Captions are optional and editable; leave caption as '' to display cleanly without extra caption text.
   * Entire section is automatically hidden if both images are unavailable.
   */
  linkedinSamplesCandidates: [
    {
      id: 'blaq-li-01',
      title: 'LINKEDIN WORK · 01',
      caption: '',
      src: '/assets/blaq-water/linkedin/li-01.png',
    },
    {
      id: 'blaq-li-02',
      title: 'LINKEDIN WORK · 02',
      caption: '',
      src: '/assets/blaq-water/linkedin/li-02.png',
    },
  ] satisfies BlaqLinkedinItem[],
  /**
   * 5. CONTENT CALENDAR (PNG)
   * Connects /assets/blaq-water/process/content-calendar.png inside THE CONTENT PROCESS.
   * Hidden in production if missing. No publishing tracker is created.
   */
  contentCalendarAsset: {
    id: 'blaq-process-calendar',
    title: 'Content Calendar',
    caption:
      'Supporting content planning calendar used during the BLAQ Water internship to coordinate monthly posts and reels.',
    src: '/assets/blaq-water/process/content-calendar.png',
    isOptional: true,
  } satisfies MediaAssetItem,
  /**
   * 6. THE CREATIVE DECISION
   * Hidden in production (`isSupplied: false`) until you supply your actual example and set `isSupplied: true`.
   */
  creativeDecision: {
    isSupplied: false,
    heading: 'THE CREATIVE DECISION',
    context:
      '[Editable: What was the specific content problem or communication challenge?]',
    theDecision:
      '[Editable: What specific creative choice did I personally make?]',
    theReason:
      '[Editable: Why did I choose that approach?]',
    intendedResponse:
      '[Editable: What did I want the audience to understand, feel or do?]',
  },
};

export const UNITED_WAY_DATA = {
  title: 'UNITED WAY — BEYOND THE SPREADSHEET',
  roleLabel: 'Internship Photographic Record',
  photographs: [
    {
      id: 'united-way-01',
      title: 'Photograph 01',
      caption: '',
      src: '/assets/photos/united-way/united-way-01.jpg',
    },
    {
      id: 'united-way-02',
      title: 'Photograph 02',
      caption: '',
      src: '/assets/photos/united-way/united-way-02.jpg',
    },
    {
      id: 'united-way-03',
      title: 'Photograph 03',
      caption: '',
      src: '/assets/photos/united-way/united-way-03.jpg',
    },
    {
      id: 'united-way-04',
      title: 'Photograph 04',
      caption: '',
      src: '/assets/photos/united-way/united-way-04.jpg',
    },
    {
      id: 'united-way-05',
      title: 'Photograph 05',
      caption: '',
      src: '/assets/photos/united-way/united-way-05.png',
    },
  ] satisfies MediaAssetItem[],
};

export const ASSAM_GOVT_DATA = {
  organization: 'GOVERNMENT OF ASSAM',
  subtitle: 'Public Sector Engagement | Confidential',
  statement: 'Further details of the engagement and specific contributions are confidential.',
};

export interface ThesisOsScreenshotItem {
  id: string;
  stepCode: string;
  moduleLabel: string;
  buildStatus: string;
  title: string;
  caption: string;
  prototypeNote: string;
  src: string;
}

export const THESIS_OS_DATA = {
  name: 'ThesisOS',
  statusBadge: 'IN PROGRESS',
  tagline:
    'An in-progress personal equity research and valuation terminal prototype built to unify financial diagnostics, DCF scenario modeling, and filing disclosure retrieval.',
  description:
    'ThesisOS is an active personal software build—not a completed commercial product. Appearance in a screenshot does not imply full production readiness: baseline UI and deterministic calculations are distinguished below from prototype workflows still in development.',
  prototypeDisclaimer:
    'PROTOTYPE NOTICE: All financial figures, WACC/growth inputs, and implied fair-value outputs displayed in the screenshots below belong strictly to the ThesisOS prototype environment using sample historical data (TCS, Infosys). Nothing shown constitutes financial advice or an investment recommendation.',
  narrative: [
    {
      code: '01 · THE PROBLEM I WANTED TO SOLVE',
      title: 'The Problem I Wanted to Solve',
      body: 'When studying listed companies, fundamental research often fragments across separate annual report PDFs, disconnected spreadsheet tabs, and ad-hoc notes—making it difficult to keep valuation assumptions tied to primary disclosures.',
    },
    {
      code: '02 · WHY I STARTED BUILDING THESISOS',
      title: 'Why I Started Building ThesisOS',
      body: 'I started building ThesisOS to see if I could design and prototype a single structured workspace where historical statement diagnostics, transparent DCF assumptions, and cited filing passages sit side by side.',
    },
    {
      code: '03 · WHAT I HAVE IMPLEMENTED',
      title: 'What I Have Implemented',
      body: 'I have implemented the multi-module terminal layout, sidebar navigation, sample company switching (TCS and Infosys), historical financial chart rendering, and client-side deterministic FCFF DCF sliders and WACC × terminal growth sensitivity matrices.',
    },
    {
      code: '04 · WHAT I AM DEVELOPING',
      title: 'What I Am Developing',
      body: 'I am actively developing and refining the Filings Intelligence prototype (session PDF upload and deterministic TF-IDF passage retrieval), provenance verification across multi-year disclosures, and the Research Memo synthesis view.',
    },
    {
      code: '05 · WHAT I PLAN TO BUILD NEXT',
      title: 'What I Plan to Build Next',
      body: 'Next, I plan to expand coverage beyond the initial sample companies, build automated exchange filing ingestion, and add deeper peer comparable benchmarking.',
    },
  ],
  screenshots: [
    {
      id: 'thesisos-step-01',
      stepCode: 'STEP 01 / 05',
      moduleLabel: 'MODULE 02 · FINANCIAL ANALYSIS',
      buildStatus: 'IMPLEMENTED BASELINE · SAMPLE DATA',
      title: 'Historical Financial Statements & Quality Diagnostics',
      caption:
        'Displays consolidated revenue, EBITDA, PAT, and margin trajectories alongside cash-flow conversion and capital efficiency (ROE/ROCE) charts for the selected sample company.',
      prototypeNote:
        'Prototype output using sample consolidated historical data for Tata Consultancy Services Limited; not an investment recommendation.',
      src: '/assets/thesisos/screenshots/thesisos-01.png',
    },
    {
      id: 'thesisos-step-02',
      stepCode: 'STEP 02 / 05',
      moduleLabel: 'MODULE 03 · VALUATION LAB (INPUTS)',
      buildStatus: 'PROTOTYPE · IN DEVELOPMENT',
      title: 'Deterministic Valuation Laboratory — Forecast & WACC / CAPM Inputs',
      caption:
        'Interactive parameter controls for 5-year revenue growth, target EBIT margin, effective tax rate, capex intensity, CAPM cost of equity inputs, and dated reference market price.',
      prototypeNote:
        'Illustrative prototype slider parameters and implied fair-value outputs for testing deterministic FCFF calculations only.',
      src: '/assets/thesisos/screenshots/thesisos-02.png',
    },
    {
      id: 'thesisos-step-03',
      stepCode: 'STEP 03 / 05',
      moduleLabel: 'MODULE 03 · VALUATION LAB (SENSITIVITY)',
      buildStatus: 'PROTOTYPE · IN DEVELOPMENT',
      title: 'Enterprise-to-Equity Bridge & DCF Sensitivity Matrix (TCS)',
      caption:
        'Maps enterprise value and net debt to implied equity value per share, paired with a WACC vs. terminal growth rate sensitivity matrix across a 5×5 parameter grid.',
      prototypeNote:
        'Prototype valuation matrix shown strictly to demonstrate model mechanics on sample TCS inputs; not financial advice.',
      src: '/assets/thesisos/screenshots/thesisos-04.png',
    },
    {
      id: 'thesisos-step-04',
      stepCode: 'STEP 04 / 05',
      moduleLabel: 'MODULE 03 · MULTI-COMPANY SWITCH',
      buildStatus: 'PROTOTYPE · IN DEVELOPMENT',
      title: 'Covered Company Context Switch (Infosys Limited)',
      caption:
        'Switching the covered company selector to INFY — Infosys Limited updates the enterprise-to-equity bridge table and recalculates the WACC vs. terminal growth DCF sensitivity heatmap.',
      prototypeNote:
        'Prototype multi-company state switch using sample Infosys Limited inputs; not an investment recommendation.',
      src: '/assets/thesisos/screenshots/thesisos-05.png',
    },
    {
      id: 'thesisos-step-05',
      stepCode: 'STEP 05 / 05',
      moduleLabel: 'MODULE 04 · FILINGS INTELLIGENCE',
      buildStatus: 'PROTOTYPE · IN DEVELOPMENT',
      title: 'Filings Intelligence & Traceable Evidence Retrieval Interface',
      caption:
        'Prototype interface for querying annual report disclosures using deterministic TF-IDF retrieval, displaying ranked passage matches with page/source provenance and session PDF upload controls.',
      prototypeNote:
        'Visual and functional prototype currently in development; retrieval currently operates over curated sample disclosures.',
      src: '/assets/thesisos/screenshots/thesisos-03.png',
    },
  ] satisfies ThesisOsScreenshotItem[],
  columns: {
    working: [
      'Multi-module terminal UI shell (Company Overview, Financial Analysis, Valuation Lab, Filings Intelligence, Research Memo)',
      'Covered company selector state switching between initial sample datasets (TCS and Infosys)',
      'Historical financial chart views and client-side deterministic FCFF DCF sensitivity matrix calculations',
    ],
    inDevelopment: [
      'Valuation Lab scenario refinement, reverse DCF calibration, and peer comparable table integration',
      'Filings Intelligence session-memory PDF upload parsing and expanded TF-IDF passage retrieval',
      'Forensic & Provenance Ledger verification and structured Research Memo compilation',
    ],
    planned: [
      'Expanded NSE/BSE company coverage universe beyond the initial prototype companies',
      'Automated exchange filing ingestion and scheduled fundamental dataset updates',
      'Longitudinal valuation multiple tracking and exportable analyst briefing packets',
    ],
  },
};

export const CASE_STUDY_DECKS: CaseStudyPdfItem[] = [
  {
    id: 'ep-biocomposites',
    code: 'CASE COMPETITION SHOWCASE 01',
    organization: 'EP Biocomposites',
    proposalTitle: 'THE BUSINESS UNDER THE NUMBERS',
    statusLabel: 'CASE COMPETITION PROPOSAL · NOT COMPANY IMPLEMENTATION',
    competitionAttribution: {
      event: 'Case Consilium ~2026',
      organizer: 'BGCC (BITS Goa Consulting Club)',
      teamMembers: ['Shahjad', 'Rishit', 'Amit', 'Naksh'],
      attributionNote:
        'Prepared collaboratively as a BGCC Case Consilium team submission (Shahjad, Rishit, Amit, Naksh). The problem analysis, modelling, and strategic recommendations represent joint team work and are not attributed solely to Rishit Pathania.',
      slideNumber: 1,
    },
    summary:
      'A 14-slide BGCC Case Consilium team presentation analyzing EP Biocomposites Limited (EPBL) and proposing a working-capital-conscious private-market expansion roadmap across Maharashtra, Karnataka, and Goa. All market sizing (TAM/SAM/SOM), Monte Carlo percentiles, scorecard ratings, and financial scenarios are student case-analysis estimates and proposed recommendations—not realised company outcomes or internal EPBL adoption.',
    estimatesNotice:
      'ANALYTICAL NOTICE: All TAM/SAM/SOM figures, Monte Carlo simulation outputs (P10/P50/P90), weighted decision scores, and financial scenario targets cited below are case-competition estimates and proposed team recommendations derived from the presentation—not realised company outcomes.',
    sections: [
      {
        id: 'ep-problem',
        kicker: '01 · SOURCE-DERIVED PROBLEM STATEMENT',
        heading: 'Growth Constrained by Slow Institutional Cash Cycles Rather Than Demand',
        slideRangeLabel: 'Slide 2',
        points: [
          {
            label: 'Working-Capital Bottleneck Over Demand Shortage',
            detail:
              'The presentation identifies that EPBL’s DRDO-backed decentralized sanitation model is cash-cycle limited rather than demand-limited: long government/PSU receivable cycles lock up working capital and restrict self-funded reinvestment.',
            slides: [2],
          },
          {
            label: 'Reported FY26 Financial Base Cited in Deck',
            detail:
              'Cites an FY26 financial baseline of ₹11.7 Cr revenue, ₹12.0 Cr net worth, ₹0.92 Cr PAT (-7.9% margin change), 14% ROI, 16% ROCE, and 316.83 debtor days—motivating a strategic pivot toward faster-paying private commercial, residential, and hospitality segments in Tier-2/3 markets.',
            slides: [2],
          },
        ],
      },
      {
        id: 'ep-analysis',
        kicker: '02 · SEGMENTATION, PRIMARY RESEARCH & CASE-ANALYSIS MODELLING',
        heading: 'Targeting Compelled Private Buyers & Quantifying Compliance-Driven Variance',
        slideRangeLabel: 'Slides 3, 7, 9, 10',
        estimateDisclaimer:
          'Segment scores, survey takeaways, and Monte Carlo percentiles below are case-analysis decision aids and simulation estimates.',
        points: [
          {
            label: 'Compelled Private Buyer Segmentation (Decision-Aid Matrix)',
            detail:
              'Evaluates three private segments across Maharashtra, Karnataka, and Goa using a weighted decision-aid rubric (Regulatory Compulsion 30%, EPBL Fit 25%, Margin/Price Potential 20%, Repeatability 15%, Sales Cycle Speed 10%): (1) Mid-size residential developers (20–500 unit projects; ₹5L–₹50L ticket; RERA & IGBC/GRIHA FSI/FAR triggers; score 4.05), (2) Coastal hospitality operators (₹5L–₹2.5 Cr ticket; CRZ zero-discharge mandates & water reuse ROI; score 4.05), and (3) Educational & healthcare campuses (>10 KLD wastewater; ₹5L–₹30L ticket; CTE/CTO renewals; score 3.30).',
            slides: [3],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Primary Research — MEP Expert Consultation & Sanitation Survey',
            detail:
              'Combines an industry interview with an Asst. Garrison Engineer (MES) showing that "approved make lists" (3–5 brands) gate contractor selection and GRIHA norms act as a compliance wedge, alongside a primary sanitation survey showing 81% reliance on municipal sewers (40.6%) or septic tanks (40.6%), low bio-digester awareness (44% hearing of it for the first time), certification as the primary trust trigger, and 90.6% stated willingness-to-pay at ≤₹2L.',
            slides: [7, 9],
          },
          {
            label: 'Case-Analysis Monte Carlo Simulation & Sensitivity Tornado',
            detail:
              'Models 10,000 simulated market scenarios for proposed Year-3 SOM—estimating a P10 Bear Case of ₹7.05 Cr, a P50 Base Case of ₹9.05 Cr, and a P90 Bull Case of ₹11.45 Cr against a ₹9.4 Cr planning threshold—while Spearman rank correlation identifies STP-Trigger Share (+0.669) and Residential Average Ticket (+0.520) as the top variance drivers.',
            slides: [10],
            isEstimateOrRecommendation: true,
          },
        ],
      },
      {
        id: 'ep-recommendations',
        kicker: '03 · PROPOSED TEAM RECOMMENDATIONS & CASE-ANALYSIS TARGETS',
        heading: '3-Phase GTM Roadmap, Working-Capital Controls & Technology Diversification',
        slideRangeLabel: 'Slides 4, 5, 6, 8, 11, 12',
        estimateDisclaimer:
          'All TAM/SAM/SOM figures, rollout gates, and ROI calculator scenarios below represent proposed competition recommendations and case-analysis estimates.',
        points: [
          {
            label: 'Proposed Market Sizing & 3-Year GTM Motion (Specify → Prove → Replicate → Scale)',
            detail:
              'Estimates a ₹820 Cr TAM and ₹195.5 Cr bottom-up SAM across Goa, Maharashtra, and Karnataka (77% Residential, 21% Hospitality, 2% Education), proposing a Year-3 SOM target of ₹9.0–9.8 Cr (converging top-down 4.5%–5% SAM capture of ₹8.8–9.8 Cr with bottom-up sales capacity of ≈₹9.0 Cr) executed across Phase 1 (Months 1–12: Goa/Nashik/Chakan; 5–8 EPC partners; ≥20 specifiers), Phase 2 (Months 13–24: Kolhapur/Baramati/Hubballi/Mysuru; 15–20 partners; ≥35% partner pipeline), and Phase 3 (Months 25–36: Mangaluru/Udupi & regional scale).',
            slides: [4, 11],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Proposed Risk Mitigation & Working-Capital Guardrails',
            detail:
              'Recommends winning specifications upstream across 30–40 specifiers, maintaining a ≥35% gross margin floor, capping EPC partner commissions at 6–8% (10% max), and protecting cash flow via 25/25/25/25 milestone billing, 20–30% customer advances, and invoice discounting for receivables exceeding 120 days.',
            slides: [5],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Proposed Portfolio Expansion Scorecard & Green Rating ROI Calculator',
            detail:
              'Evaluates adjacent technologies via a weighted scorecard—recommending Electrocoagulation (83/100) for near-term commercialisation in 5–25 KLD SME industrial ETP pre-treatment, IoT Monitoring + Compliance (80/100) as a recurring SaaS/sensor layer, and Cold Plasma–Ozone (77/100) as the strongest strategic fit for 10–100 KLD STP water reuse—supported by an illustrative Green Rating & FAR Bonus ROI Calculator (Scenario 1: +₹1.00 Cr OPEX savings edge; Scenario 2: +₹3.40 Cr FAR Tier-Jump edge under Maharashtra UDCPR FSI rules).',
            slides: [6, 8, 12],
            isEstimateOrRecommendation: true,
          },
        ],
      },
    ],
    scopeNotes: [
      'Original Asset Path: /assets/case-decks/ep-biocomposites.pdf (14 Slides · Audited & Referenced on Slides 13–14)',
      'Team Attribution: BGCC Case Consilium ~2026 Team Work (Shahjad, Rishit, Amit, Naksh) [Slide 1]',
      'Status Framing: Case Competition Proposal · Not Company Implementation',
    ],
    individualContribution: {
      isSupplied: false,
      heading: 'INDIVIDUAL CONTRIBUTION (HIDDEN UNTIL CONFIRMED)',
      text: '[Editable in src/data/portfolioData.ts: Add your confirmed individual contribution to the EP Biocomposites BGCC Case Consilium deck and set isSupplied: true to display]',
    },
    pdfSrc: '/assets/case-decks/ep-biocomposites.pdf',
    downloadFilename: 'ep-biocomposites.pdf',
  },
  {
    id: 'fancode',
    code: 'CASE COMPETITION SHOWCASE 02',
    organization: 'FanCode',
    proposalTitle: 'TURNING VIEWERS INTO FANS',
    statusLabel: 'CASE COMPETITION PROPOSAL · NOT COMPANY IMPLEMENTATION',
    competitionAttribution: {
      event: 'Case Consilium 2026',
      organizer: 'Case Consilium',
      teamMembers: ['Naksh', 'Shahjad', 'Amit', 'Rishit'],
      attributionNote:
        'Prepared collaboratively as a Case Consilium 2026 team submission (Naksh, Shahjad, Amit, Rishit). The problem analysis, modelling, and proposed product/marketing recommendations represent joint team work and are not attributed solely to Rishit Pathania.',
      slideNumber: 1,
    },
    summary:
      'A Case Consilium 2026 team presentation examining how FanCode can convert episodic ATP tennis viewers into repeat platform fans and ₹399 Season Pass subscribers across its 240M registered user base. All CAC/LTV calculations, pricing tiers, retention gates, budget allocations, and Markov-chain projections are case-analysis estimates and proposed competition recommendations—not realised company outcomes or internal FanCode implementation.',
    estimatesNotice:
      'ANALYTICAL NOTICE: All pricing bands, LTV:CAC ratios (5.72x at ₹175 midpoint CAC), ₹25 Cr budget allocations, 90-day contribution sensitivity figures, and 100,000-user Markov-chain projections cited below are case-competition estimates and proposed team recommendations—not realised company outcomes.',
    sections: [
      {
        id: 'fc-problem',
        kicker: '01 · SOURCE-DERIVED PROBLEM STATEMENT',
        heading: 'Converting Episodic ATP Attention Into a Continuous FanCode Relationship',
        slideRangeLabel: 'Slides 2, 3, 9',
        points: [
          {
            label: 'Episodic Attention & Narrow Core Reach Across 240M Registered Users',
            detail:
              'While FanCode has 240M registered users, ATP tennis reaches only a narrow core on ordinary weeks (10% non-core crossover audience), even though Masters events scheduled in India-friendly time windows see a +50% viewership uplift (~1.5x Marquee Attention Multiple) while 1 AM IST matches lose live appointment value.',
            slides: [2, 3, 4],
          },
          {
            label: 'Inefficient Always-On Spend & Single-Match CAC Drag',
            detail:
              'The presentation diagnoses that continuous off-week performance ads waste budget on cold audiences and ignore zero-cost cross-selling to existing multi-sport subscribers—noting in the case problem framing that 68% of paid spend on single-match buyers fails the ₹150–₹200 target CAC ceiling.',
            slides: [2, 9],
          },
        ],
      },
      {
        id: 'fc-analysis',
        kicker: '02 · AUDIENCE PSYCHOLOGY, PRIMARY RESEARCH & RETENTION MODELLING',
        heading: 'Five Sports Psychologies, Primary Survey (n = 113) & 90-Day Contribution Sensitivity',
        slideRangeLabel: 'Slides 3, 4, 12, 13, 14',
        estimateDisclaimer:
          'Persona mappings, 90-day contribution surfaces, and 12-month Markov-chain cohort transitions below are case-analysis models and illustrative assumptions.',
        points: [
          {
            label: 'Five Cross-Sport Behavioural Personas & Tennis Affinity Clusters',
            detail:
              'Maps existing FanCode sports motivations into five ATP entry points: (1) Rivalry Obsessive (F1/MotoGP → 1v1 rivalry & No. 1 race), (2) Personality Tactician (Football → player drama & comebacks), (3) Stats Obsessive (Cricket → H2H, rankings & predictions), (4) Competitive Gamer (Esports → ATP as a ranked ladder), and (5) Cultural Moment Watcher (Multisport/Casual → Finals & social buzz), paired with a Tennis Affinity Index across Delhi, Mumbai, Bengaluru, and Chennai.',
            slides: [3, 4],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Primary Research — Sports Media Interview & 113-Respondent Survey',
            detail:
              'Combines an expert interview with a Sports Media & Content Professional (highlighting cricket as a discovery bridge and creator-led human storytelling) with a 113-respondent primary survey showing 96.5% watch live sports at least a few times a month and 38.1% already watch tennis, but only 8.8% regularly follow ATP/WTA—with important tournaments (61.1%), star players (55.8%), and exciting storylines (51.3%) outranking price (25.7%) as hooks outside Grand Slams.',
            slides: [12, 13],
          },
          {
            label: 'Case-Analysis 90-Day Contribution Sensitivity & 12-Month Markov-Chain Model',
            detail:
              'Models a 90-day contribution surface across Match Pass repeat rate (62.5% base) and Season conversion (10% base, generating ~₹172 per acquired user), alongside a 12-month Markov-chain cohort simulation of 100,000 acquired users estimating 49,655 12-month retained users (49.7%) and a 1.73x Contribution/CAC ratio (2.37x Revenue/CAC).',
            slides: [14],
            isEstimateOrRecommendation: true,
          },
        ],
      },
      {
        id: 'fc-recommendations',
        kicker: '03 · PROPOSED TEAM RECOMMENDATIONS & CASE-ANALYSIS TARGETS',
        heading: 'Event-Value Price Ladder, FanCode Wallet, Habit Loops & Moment-Led Spend',
        slideRangeLabel: 'Slides 5, 6, 7, 8, 9, 10, 11',
        estimateDisclaimer:
          'All pricing tiers, wallet credit rules, retention scale gates, and budget reallocation rules below represent proposed competition recommendations.',
        points: [
          {
            label: 'Proposed Event Value Score (EVS) Price Ladder & FanCode Credit Wallet',
            detail:
              'Proposes scoring ATP events via EVS (Tier 35% + Player Appeal 35% + Match Stakes 30%) with a timing modifier (100% prime time down to 70–80% at 1 AM IST) across a tiered ladder—Match Pass (₹29–49), Match Rental (₹49–69), ATP 250 (₹59–79), ATP 500 (₹79–99), Masters 1000 (₹119–149), ATP Finals (₹149–199), Player Pass (₹199–249), Rivalry Pass (₹249–300), and Season Pass Anchor (₹399)—paired with a FanCode Wallet returning 25% credits on the 1st–3rd purchases (capped at ₹100) redeemable toward the ₹399 Season Pass (modelled at ₹1,002 4-year contribution LTV or 5.72x LTV:CAC at ₹175 CAC).',
            slides: [5, 6],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Proposed ATP Retention Engine, Product Habit Surfaces & "The 1AM Club"',
            detail:
              'Designs lifecycle interventions across Active (0–30d), At-Risk (14–30d), Lapsed (31–120d), and Archived (121+d) cohorts with Test-Before-Scale holdout gates (Revenge Rematch ≥12% lift, Streaks ≥35% adoption, Player Pass ≥8% purchase, Cross-Sport bundle ≥10% attach, Insider +2–3pp renewal), embedded across 5 product surfaces (Dynamic Homepage, Match Page context, ATP Hub, Player Follow, Next-Story CRM) plus "The 1AM Club" community recognition for late-night viewers.',
            slides: [7, 8],
            isEstimateOrRecommendation: true,
          },
          {
            label: 'Proposed ₹25 Cr Moment-Led Marketing Allocation & Reallocation Switchboard',
            detail:
              'Recommends shifting to a moment-led media mix (30% Spike-timed performance, 20% Owned CRM/in-app, 20% Creator/affiliate, 15% Publisher/contests, 10% Brand/narrative, 5% Measurement/holdouts) anchored on a ring-fenced ₹25 Cr season budget (estimating 1.43M baseline acquisitions at ₹175 CAC and 1.79M illustrative upside at ₹140 CAC) governed by automated CAC stress-test and cannibalization guardrails.',
            slides: [9, 10, 11],
            isEstimateOrRecommendation: true,
          },
        ],
      },
    ],
    scopeNotes: [
      'Original Asset Path: /assets/case-decks/fancode.pdf (Page count detected automatically via PDF.js)',
      'Team Attribution: Case Consilium 2026 Team Work (Naksh, Shahjad, Amit, Rishit) [Slide 1]',
      'Status Framing: Case Competition Proposal · Not Company Implementation',
    ],
    individualContribution: {
      isSupplied: false,
      heading: 'INDIVIDUAL CONTRIBUTION (HIDDEN UNTIL CONFIRMED)',
      text: '[Editable in src/data/portfolioData.ts: Add your confirmed individual contribution to the FanCode case competition deck and set isSupplied: true to display]',
    },
    pdfSrc: '/assets/case-decks/fancode.pdf',
    downloadFilename: 'fancode.pdf',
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
