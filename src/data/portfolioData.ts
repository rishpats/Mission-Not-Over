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
  timelinePosition?: string;
  photoSrc?: string;
  photoCaption?: string;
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

export interface CaseStudyTextBlock {
  text: string;
  slides?: number[];
}

export interface CaseStudyPdfItem {
  id: string;
  code: string;
  organization: string;
  proposalTitle: string;
  oneLineContext: string;
  statusLabel: string;
  competitionAttribution?: {
    event: string;
    organizer: string;
    teamMembers: string[];
    attributionNote: string;
    slideNumber?: number;
  };
  challenge: CaseStudyTextBlock;
  keyAnalysis: CaseStudyBulletPoint[];
  recommendations: CaseStudyBulletPoint[];
  myApproach: CaseStudyTextBlock;
  estimatesNotice?: string;
  individualContribution: {
    isSupplied: boolean;
    heading: string;
    text: string;
  };
  pdfSrc: string;
  downloadFilename: string;
  pageCount?: number;
}

export const NAVIGATION_SECTIONS = [
  { id: 'black-box', index: '01', label: 'The Black Box', recruiterCue: 'Intro & Briefing' },
  { id: 'flight-recorder', index: '02', label: 'Flight Recorder', recruiterCue: '5 Audio Logs' },
  { id: 'the-operator', index: '03', label: 'The Operator', recruiterCue: 'Brand & Field Work' },
  { id: 'mission-files', index: '04', label: 'Mission Files', recruiterCue: 'ThesisOS & Case Decks' },
  { id: 'wispr-flow', index: '05', label: 'Wispr Flow', recruiterCue: 'Workflow Case Study' },
  { id: 'project-wingman', index: '06', label: 'Project Wingman', recruiterCue: 'System Architecture' },
  { id: 'next-mission', index: '07', label: 'Next Mission', recruiterCue: '48h Simulation & Contact' },
] as const;

export const SOUNDTRACK_DATA = {
  id: 'mission-soundtrack',
  label: 'MISSION SOUNDTRACK',
  audioSrc: '/assets/audio/site-soundtrack.mp3',
  defaultVolume: 0.14,
  trackTitle: 'Conquest of Eternity',
  creator: 'Music for Creators',
  sourceName: 'Pixabay Music',
  sourceUrl: 'https://pixabay.com/music/',
  downloadDate: '2026-11-04',
  licenseName: 'Pixabay Content License',
  licenseSummary:
    'Permitted for website ambient background playback under the Pixabay Content License. Standalone audio file redistribution disabled.',
} as const;

export const BLACK_BOX_DATA = {
  owner: 'RISHIT PATHANIA',
  positioningPrimary: 'GROWTH · STRATEGY · OPERATIONS',
  positioningSecondary: 'CONSULTING · RESEARCH',
  headlineLine1: 'THE MISSION CHANGED.',
  headlineLine2: "THE DRIVE DIDN'T.",
  paragraphs: [
    "This isn't a highlight reel or a story about having everything figured out.",
    "It's a record of the things I've tried, the work I've done, the setbacks I've faced, and the person I'm still trying to become.",
    "Some missions don't go according to plan. You learn, regroup, and find another way forward.",
  ],
  portfolioScopeSentence:
    'Inside this dossier: brand and content execution at BLAQ Water, field and public-sector records with United Way and the Government of Assam, an in-progress equity research prototype (ThesisOS), and team strategic case proposals.',
  closingLine: 'Welcome to my flight recorder.',
  heroFrameLabel: 'PERSONAL ARCHIVE · PORTRAIT 01',
  heroImageSrc: '/assets/photos/personal/saluting-portrait.png',
  heroImageAlt: 'Rishit Pathania — Personal Archive Saluting Photograph',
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
  contextNote:
    'These photographs document on-ground community and field activities from my internship with United Way and are presented as an archival record rather than a claim of individual programme ownership.',
  photographs: [
    {
      id: 'united-way-01',
      title: 'FIELD RECORD 01',
      caption: '',
      src: '/assets/photos/united-way/united-way-01.jpg',
    },
    {
      id: 'united-way-02',
      title: 'FIELD RECORD 02',
      caption: '',
      src: '/assets/photos/united-way/united-way-02.jpg',
    },
    {
      id: 'united-way-03',
      title: 'FIELD RECORD 03',
      caption: '',
      src: '/assets/photos/united-way/united-way-03.jpg',
    },
    {
      id: 'united-way-04',
      title: 'FIELD RECORD 04',
      caption: '',
      src: '/assets/photos/united-way/united-way-04.jpg',
    },
    {
      id: 'united-way-05',
      title: 'FIELD RECORD 05',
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
    oneLineContext:
      'BGCC Case Consilium ~2026 · Team: Shahjad, Rishit, Amit, Naksh · Private-Market Expansion & Working-Capital Proposal',
    statusLabel: 'CASE COMPETITION PROPOSAL · NOT COMPANY IMPLEMENTATION',
    competitionAttribution: {
      event: 'Case Consilium ~2026',
      organizer: 'BGCC (BITS Goa Consulting Club)',
      teamMembers: ['Shahjad', 'Rishit', 'Amit', 'Naksh'],
      attributionNote:
        'Prepared collaboratively as a BGCC Case Consilium team submission (Shahjad, Rishit, Amit, Naksh). Analysis, modelling, and recommendations represent joint team work.',
      slideNumber: 1,
    },
    challenge: {
      text:
        'EP Biocomposites’ DRDO-backed sanitation business was constrained by slow institutional cash cycles rather than demand: despite ₹11.7 Cr FY26 revenue, 316.83 debtor days from government receivables restricted working capital and self-funded expansion.',
      slides: [2],
    },
    keyAnalysis: [
      {
        label: 'Compelled Private Buyers',
        detail:
          'Residential developers and coastal hotels in Maharashtra, Karnataka, and Goa face strict compliance mandates and offer faster payment cycles.',
        slides: [3],
        isEstimateOrRecommendation: true,
      },
      {
        label: 'Upstream Specifier Gatekeeping',
        detail:
          'Primary MEP consultation and survey findings showed contractor selection depends on 3–5 brand approved-make lists and regulatory certifications.',
        slides: [7, 9],
      },
    ],
    recommendations: [
      {
        label: 'Phased 3-Year Market Entry',
        detail:
          'Execute a Specify → Prove → Replicate → Scale rollout targeting 30–40 MEP specifiers and regional EPC partners.',
        slides: [4, 11],
        isEstimateOrRecommendation: true,
      },
      {
        label: 'Faster Cash-Conversion Guardrails',
        detail:
          'Protect working capital with 20–30% customer advances, 25/25/25/25 milestone billing, a ≥35% gross margin floor, and receivables discounting.',
        slides: [5],
        isEstimateOrRecommendation: true,
      },
    ],
    myApproach: {
      text:
        'As a four-member team, we combined financial diagnostics, an MEP engineer interview, a sanitation survey, weighted buyer scoring, and Monte Carlo market-sizing simulations.',
      slides: [1, 7, 9, 10],
    },
    estimatesNotice:
      'ANALYTICAL CAVEAT: All market sizing, segment scores, simulation outputs, and strategic targets are student case-competition estimates and proposed team recommendations—not realised company outcomes.',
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
    oneLineContext:
      'Case Consilium 2026 · Team: Naksh, Shahjad, Amit, Rishit · ATP Tennis Audience Conversion & Retention Proposal',
    statusLabel: 'CASE COMPETITION PROPOSAL · NOT COMPANY IMPLEMENTATION',
    competitionAttribution: {
      event: 'Case Consilium 2026',
      organizer: 'Case Consilium',
      teamMembers: ['Naksh', 'Shahjad', 'Amit', 'Rishit'],
      attributionNote:
        'Prepared collaboratively as a Case Consilium 2026 team submission (Naksh, Shahjad, Amit, Rishit). Analysis, modelling, and recommendations represent joint team work.',
      slideNumber: 1,
    },
    challenge: {
      text:
        'Despite 240M registered FanCode users, ATP tennis viewership remains episodic around marquee tournaments, while continuous off-week paid acquisition on single-match buyers creates high CAC drag and low ₹399 Season Pass conversion.',
      slides: [2, 3, 9],
    },
    keyAnalysis: [
      {
        label: 'Storylines Outrank Price',
        detail:
          'Our 113-respondent survey showed marquee tournaments (61.1%), star players (55.8%), and rivalries (51.3%) outweigh price (25.7%) as discovery hooks.',
        slides: [12, 13],
      },
      {
        label: 'Cross-Sport & Repeat-Pass Economics',
        detail:
          'Cross-sport persona mapping and 12-month Markov-chain modelling showed early repeat Match Pass usage drives Season Pass conversion.',
        slides: [3, 14],
        isEstimateOrRecommendation: true,
      },
    ],
    recommendations: [
      {
        label: 'Tiered Pricing & Retention Surfaces',
        detail:
          'Pair an Event-Value price ladder (₹29–₹399) and 25% Credit Wallet cashback with cohort retention hooks across five product surfaces.',
        slides: [5, 6, 7, 8],
        isEstimateOrRecommendation: true,
      },
      {
        label: 'Moment-Led Marketing Mix',
        detail:
          'Shift from always-on cold ads to tournament-spike performance spend, zero-cost cross-sport CRM, and creator storytelling under CAC guardrails.',
        slides: [9, 10, 11],
        isEstimateOrRecommendation: true,
      },
    ],
    myApproach: {
      text:
        'As a four-member team, we diagnosed conversion bottlenecks, ran a 113-respondent survey and sports-media interview, and built tiered pricing and Markov-chain retention models.',
      slides: [1, 12, 13, 14],
    },
    estimatesNotice:
      'ANALYTICAL CAVEAT: All pricing tiers, LTV:CAC ratios, budget allocations, and Markov-chain cohort projections are student case-competition estimates and proposed team recommendations—not realised company outcomes.',
    individualContribution: {
      isSupplied: false,
      heading: 'INDIVIDUAL CONTRIBUTION (HIDDEN UNTIL CONFIRMED)',
      text: '[Editable in src/data/portfolioData.ts: Add your confirmed individual contribution to the FanCode case competition deck and set isSupplied: true to display]',
    },
    pdfSrc: '/assets/case-decks/fancode.pdf',
    downloadFilename: 'fancode.pdf',
  },
];

export interface WisprFlowScreenshot {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface WisprFlowCaseDemo {
  id: string;
  trackId: string;
  caseNumber: string;
  title: string;
  context: string;
  videoSrc: string;
  beforeImage: WisprFlowScreenshot;
  afterImage: WisprFlowScreenshot;
}

export const WISPR_FLOW_DATA = {
  title: 'WISPR FLOW — FROM THOUGHT TO EXECUTION',
  subtitle: 'Product-in-Practice Case Study · Personal Voice-to-Text Workflow Evidence',
  problemToSolve:
    'When drafting complex project briefs, case study outlines, or structured reflections, typing from a blank page often triggers premature self-editing—slowing down raw idea capture and losing the natural cadence of an argument.',
  howIUseVoiceInput:
    'I use Wispr Flow as the first-pass capture layer: speaking structured thoughts aloud while pacing or reviewing reference notes, letting Flow handle initial transcription and formatting, and then performing a deliberate editorial pass to tighten precision.',
  demonstrations: [
    {
      id: 'wispr-case-01-ep-biocomposites',
      trackId: 'wispr-video-ep-biocomposites',
      caseNumber: '01',
      title: 'CASE 01 — EP BIOCOMPOSITES',
      context:
        'Demonstrate how I use voice input to explain a case problem and turn my initial thoughts into a structured problem statement.',
      videoSrc: '/assets/wispr-flow/videos/demo-case-proposal.mp4',
      beforeImage: {
        id: 'ep-case-before',
        label: 'BEFORE — INITIAL TEXT',
        src: '/assets/wispr-flow/screenshots/case-before.png',
        alt: 'EP Biocomposites — Before — Initial Text',
      },
      afterImage: {
        id: 'ep-case-after',
        label: 'AFTER — MY EDITED VERSION',
        src: '/assets/wispr-flow/screenshots/case-after.png',
        alt: 'EP Biocomposites — After — My Edited Version',
      },
    },
    {
      id: 'wispr-case-02-thesisos',
      trackId: 'wispr-video-thesisos',
      caseNumber: '02',
      title: 'CASE 02 — THESISOS',
      context:
        'Demonstrate how I use voice input to communicate a product observation and explain a requirement for making valuation assumptions more transparent.',
      videoSrc: '/assets/wispr-flow/videos/demo-thesisos.mp4',
      beforeImage: {
        id: 'thesisos-before',
        label: 'BEFORE — INITIAL TEXT',
        src: '/assets/wispr-flow/screenshots/thesisos-before.png',
        alt: 'ThesisOS — Before — Initial Text',
      },
      afterImage: {
        id: 'thesisos-after',
        label: 'AFTER — MY EDITED VERSION',
        src: '/assets/wispr-flow/screenshots/thesisos-after.png',
        alt: 'ThesisOS — After — My Edited Version',
      },
    },
  ] as WisprFlowCaseDemo[],
  closingStatement: {
    paragraphs: [
      "I don't expect a voice tool to do my thinking for me. I still verify facts, challenge assumptions, restructure arguments and decide what makes it into the final version.",
      'For me, the value of Wispr Flow is reducing the friction between having an idea and having something tangible to work with.',
    ],
    tagline: 'CAPTURE THE THOUGHT. KEEP THE JUDGEMENT.',
  },
};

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
    locationNote:
      "Available for internships and founder's office opportunities across growth, strategy, operations, consulting and research.",
  },
};
