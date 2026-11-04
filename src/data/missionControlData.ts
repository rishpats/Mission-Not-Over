/**
 * MISSION CONTROL DATA — CHAPTERS 06 & 07
 * ---------------------------------------------------------------------------
 * Deterministic, pre-written content and decision structures for:
 * - Chapter 06: PROJECT WINGMAN (Conceptual Personal AI Flight Deck)
 * - Chapter 07: THE NEXT MISSION (48-Hour Execution Challenge Simulation)
 *
 * Zero external AI calls, zero fabricated metrics, zero backend dependencies.
 */

export type EvidenceClassificationId =
  | 'untested-assumption'
  | 'evidence-backed'
  | 'missing-evidence';

export interface EvidenceLedgerSampleState {
  id: EvidenceClassificationId;
  buttonLabel: string;
  statusBadge: string;
  statusTone: 'amber' | 'olive' | 'stone';
  claimText: string;
  sourceAttachment: string;
  confidenceReadout: string;
  requiredNextStep: string;
  humanVerificationNote: string;
}

export interface DebriefIllustrativeEntry {
  id: string;
  categoryCode: string;
  categoryLabel: string;
  statusTag: string;
  summaryText: string;
  nextDayCalibration: string;
  ownerCheck: string;
}

export interface WingmanModuleBlueprint {
  id: 'module-01' | 'module-02' | 'module-03';
  number: '01' | '02' | '03';
  code: string;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  telemetryTag: string;
  architectureRole: string;
  inputs: string[];
  proposedProcess: string[];
  expectedOutputIntro?: string;
  expectedOutputs: string[];
  humanCheck: string;
}

export const PROJECT_WINGMAN_BLUEPRINT = {
  chapterMetadata: 'CHAPTER 06 / SYSTEMS DESIGN / CONCEPTUAL BLUEPRINT',
  missionBanner: 'MISSION CONTROL · EXPLORE THE SYSTEM. TAKE THE CONTROLS. MAKE THE CALL.',
  title: 'PROJECT WINGMAN',
  subtitle: 'PROPOSED PERSONAL AI FLIGHT DECK & DECISION SUPPORT ARCHITECTURE',
  statusStamp: 'CONCEPTUAL PROPOSAL · NOT AN EXISTING PRODUCT',
  narrativeParagraphs: [
    'Project Wingman is an architectural proposal for a personal AI Flight Deck—designed to unify daily briefing context, active project checklists, and research threads into a single restrained interface.',
    'It is presented here as a system design proposal, not a deployed software product.',
  ],
  technicalMetadata: [
    { label: 'SYSTEM TYPE', value: 'Personal AI Flight Deck' },
    { label: 'STATUS', value: 'Conceptual Architecture' },
    { label: 'MODULES', value: '03' },
    { label: 'LIVE INTEGRATIONS', value: 'None' },
    { label: 'DEPLOYMENT STATUS', value: 'Not deployed' },
  ],
  explorerHeadline: 'SYSTEM CONFIGURATION BLUEPRINT',
  explorerSupportingCopy: 'Three proposed modules. One connected execution architecture.',
  modules: [
    {
      id: 'module-01',
      number: '01',
      code: 'MODULE 01 — PRE-FLIGHT BRIEFING',
      shortTitle: 'PRE-FLIGHT BRIEFING',
      title: 'MODULE 01 — PRE-FLIGHT BRIEFING',
      category: 'CONTEXT AGGREGATION WITHOUT NOISE',
      description:
        'A proposed morning synthesis layer that pulls open tasks, pending follow-ups, and active reading notes into a single one-page briefing sheet rather than scattered notifications.',
      telemetryTag: 'STAGE 01 · INGEST & SYNTHESIS',
      architectureRole: 'Context entering the system is consolidated into a single daily operational brief.',
      inputs: [
        'Open tasks.',
        'Pending follow-ups.',
        'Active reading notes.',
        'Relevant project updates.',
      ],
      proposedProcess: [
        'Group information by active project.',
        'Identify outstanding actions.',
        'Separate pending tasks from completed work.',
        'Organise information into a concise briefing.',
      ],
      expectedOutputIntro: 'A proposed one-page briefing containing:',
      expectedOutputs: [
        "Today's priorities.",
        'Outstanding follow-ups.',
        'Active research threads.',
        'Potential blockers.',
        'Next actions.',
      ],
      humanCheck:
        'The user verifies priorities, removes outdated context and decides what deserves attention.',
    },
    {
      id: 'module-02',
      number: '02',
      code: 'MODULE 02 — INSTRUMENT CROSS-CHECK',
      shortTitle: 'INSTRUMENT CROSS-CHECK',
      title: 'MODULE 02 — INSTRUMENT CROSS-CHECK',
      category: 'ASSUMPTION & EVIDENCE LEDGER',
      description:
        'A proposed checklist mechanism where any strategic claim in a draft memo must be linked to a verified source document or explicitly flagged as an untested assumption.',
      telemetryTag: 'STAGE 02 · EVIDENCE VERIFICATION',
      architectureRole: 'Strategic claims are cross-checked against primary sources and evidence status tags.',
      inputs: [
        'Research notes.',
        'Draft memos.',
        'Strategic claims.',
        'Source documents.',
        'Supporting evidence.',
      ],
      proposedProcess: [
        'Evidence-backed.',
        'Untested assumption.',
        'Missing evidence.',
        'Requires verification.',
      ],
      expectedOutputs: [
        'An assumption and evidence ledger that makes the distinction between facts, assumptions and research gaps visible.',
      ],
      humanCheck:
        'The user checks source relevance, dates, reliability and whether the claim is genuinely supported.',
    },
    {
      id: 'module-03',
      number: '03',
      code: 'MODULE 03 — POST-FLIGHT DEBRIEF',
      shortTitle: 'POST-FLIGHT DEBRIEF',
      title: 'MODULE 03 — POST-FLIGHT DEBRIEF',
      category: 'END-OF-DAY EXECUTION LOG',
      description:
        'A structured voice-and-text log capturing what shipped, where friction occurred, and what requires recalibration tomorrow.',
      telemetryTag: 'STAGE 03 · EXECUTION RECALIBRATION',
      architectureRole: 'Completed actions and operational friction are logged to calibrate tomorrow’s pre-flight brief.',
      inputs: [
        'Work completed.',
        'Outstanding activities.',
        'Project blockers.',
        'Voice or text notes.',
        'Lessons from the day.',
      ],
      proposedProcess: [
        'What shipped.',
        'What remains in development.',
        'Where friction occurred.',
        'What needs attention tomorrow.',
      ],
      expectedOutputs: [
        'A structured execution log and prioritised next-day action list.',
      ],
      humanCheck:
        "The user reviews the log, corrects the interpretation and decides the next day's priorities.",
    },
  ] as WingmanModuleBlueprint[],
  evidenceLedgerSamples: {
    'untested-assumption': {
      id: 'untested-assumption',
      buttonLabel: 'Untested assumption',
      statusBadge: 'UNVERIFIED ASSUMPTION',
      statusTone: 'amber',
      claimText: 'Customer demand is increasing.',
      sourceAttachment: 'No primary source linked in draft memo.',
      confidenceReadout: 'FLAGGED · REQUIRES QUALIFICATION OR SOURCE',
      requiredNextStep: 'Attach a relevant source or qualify the claim.',
      humanVerificationNote:
        'Do not present as an established fact until supported by verified demand data or scoped as a working hypothesis.',
    },
    'evidence-backed': {
      id: 'evidence-backed',
      buttonLabel: 'Evidence-backed',
      statusBadge: 'EVIDENCE-BACKED',
      statusTone: 'olive',
      claimText: 'Customer demand is increasing.',
      sourceAttachment: 'Linked: Primary industry filing & verified cohort inquiry log (Q3 reference).',
      confidenceReadout: 'SOURCE LINKED · SUBJECT TO HUMAN REVIEW',
      requiredNextStep: 'Verify source date, sample scope, and direct relevance to the target segment.',
      humanVerificationNote:
        'Confirm that the linked source measures actual purchase intent rather than broad category curiosity.',
    },
    'missing-evidence': {
      id: 'missing-evidence',
      buttonLabel: 'Missing evidence',
      statusBadge: 'MISSING EVIDENCE',
      statusTone: 'stone',
      claimText: 'Customer demand is increasing.',
      sourceAttachment: 'Gap detected: Zero quantitative or qualitative records attached.',
      confidenceReadout: 'RESEARCH GAP · HOLD CLAIM FROM FINAL BRIEF',
      requiredNextStep: 'Assign a targeted research task or remove the claim from the recommendation memo.',
      humanVerificationNote:
        'Log as an open investigation item for the next research cycle before making downstream commitments.',
    },
  } as Record<EvidenceClassificationId, EvidenceLedgerSampleState>,
  debriefIllustrativeEntries: [
    {
      id: 'debrief-shipped',
      categoryCode: 'LOG FIELD 01',
      categoryLabel: 'WHAT SHIPPED',
      statusTag: 'RECORDED · ILLUSTRATIVE',
      summaryText:
        'Completed comparative problem-statement draft and structured three-tier segmentation table for team review.',
      nextDayCalibration: 'Lock final slide narrative after verifying source citations.',
      ownerCheck: 'Confirmed against actual deliverable files.',
    },
    {
      id: 'debrief-in-dev',
      categoryCode: 'LOG FIELD 02',
      categoryLabel: 'WHAT REMAINS IN DEVELOPMENT',
      statusTag: 'OPEN WORKSTREAM · ILLUSTRATIVE',
      summaryText:
        'Sensitivity range checks and unit-economics assumptions table still require source cross-checking.',
      nextDayCalibration: 'Carry forward to tomorrow’s Pre-Flight Briefing as Priority 01.',
      ownerCheck: 'Scoped for morning analytical block.',
    },
    {
      id: 'debrief-friction',
      categoryCode: 'LOG FIELD 03',
      categoryLabel: 'WHERE FRICTION OCCURRED',
      statusTag: 'FRICTION POINT · ILLUSTRATIVE',
      summaryText:
        'Research notes were split across two separate document threads, slowing down assumption verification.',
      nextDayCalibration: 'Consolidate active source links into the single Assumption & Evidence Ledger.',
      ownerCheck: 'Workflow adjustment noted by operator.',
    },
    {
      id: 'debrief-tomorrow',
      categoryCode: 'LOG FIELD 04',
      categoryLabel: 'WHAT NEEDS ATTENTION TOMORROW',
      statusTag: 'NEXT-DAY PRIORITY · ILLUSTRATIVE',
      summaryText:
        'Resolve two unverified market assumptions before finalising the strategic recommendation section.',
      nextDayCalibration: 'Queue directly into Module 01 (Pre-Flight Briefing) for next morning.',
      ownerCheck: 'Human priority sign-off required.',
    },
  ] as DebriefIllustrativeEntry[],
  flightDeckBuild: {
    sectionKicker: 'THE FLIGHT DECK BUILD',
    mainHeadline: '$3,000',
    supportingHeadline: "HOW I'D PUT IT TO WORK.",
    copy:
      'The proposed $3,000 would help me create a focused personal AI Flight Deck: a multi-screen workspace for research and execution, supported by AI tooling, voice capture and the equipment needed to test and refine specialist workflows.',
    fundsDisclosure: 'PROPOSED USE OF FUNDS · NOT ACTUAL EXPENDITURE',
    conceptDisclosure: 'CONCEPTUAL PROPOSAL · NOT AN EXISTING PRODUCT',
    sections: [
      {
        code: '01',
        title: '01 — BUILD THE WORKSPACE',
        description:
          'Create a multi-screen environment for research, financial analysis, project management and execution.',
      },
      {
        code: '02',
        title: '02 — EQUIP THE SYSTEM',
        description:
          'Set up the hardware, AI tools, voice capture and supporting software needed to experiment with specialist research and execution workflows.',
      },
      {
        code: '03',
        title: '03 — TEST, LEARN & ITERATE',
        description:
          'Keep room for prototypes, controlled experiments, integrations and practical improvements as the architecture develops.',
      },
    ],
  },
};

// ============================================================================
// CHAPTER 07 — THE NEXT MISSION (48-HOUR EXECUTION CHALLENGE SIMULATION)
// ============================================================================

export type MissionOptionCode = 'A' | 'B' | 'C';

export interface PhaseOptionDeliverableDetails {
  contains: string;
  intendedUser: string;
  remainsUncertain: string;
  nextStep: string;
}

export interface MissionPhaseOption {
  code: MissionOptionCode;
  title: string;
  explanation: string;
  advantage: string;
  tradeOff: string;
  whyItMatters: string;
  deliverableDetails?: PhaseOptionDeliverableDetails;
}

export interface MissionPhase {
  phaseNumber: 1 | 2 | 3;
  decisionCode: 'DECISION 01 / 03' | 'DECISION 02 / 03' | 'DECISION 03 / 03';
  phaseCode: string;
  timeWindow: string;
  phaseTitle: 'DIAGNOSIS' | 'BUILD & SYNTHESIS' | 'VERIFIED HANDOFF';
  immediateObjective: string;
  question: string;
  options: MissionPhaseOption[];
}

export interface ReferenceSequenceStep {
  window: string;
  stage: string;
  description: string;
}

export interface MissionScenarioData {
  id: 'scenario-01' | 'scenario-02' | 'scenario-03';
  code: 'SCENARIO 01' | 'SCENARIO 02' | 'SCENARIO 03';
  title: string;
  fullTitle: string;
  supportingDescription: string;
  domainTag: string;
  illustrativeLabel: string;
  briefingParagraphs: string[];
  initialProblemFraming: string;
  phases: [MissionPhase, MissionPhase, MissionPhase];
  referenceTargetSequence?: ReferenceSequenceStep[];
}

export const MISSION_SIMULATION_DATA: {
  chapterMetadata: string;
  mainTitle: string;
  supportingTitle: string;
  staticSimulationBadge: string;
  introParagraphs: string[];
  scenarios: MissionScenarioData[];
} = {
  chapterMetadata: 'CHAPTER 07 / INTERACTIVE MODULE / STATIC SIMULATION',
  mainTitle: 'THE NEXT MISSION',
  supportingTitle: 'HOW I APPROACH A 48-HOUR OPERATIONAL BRIEF',
  staticSimulationBadge: 'STATIC PRE-WRITTEN SIMULATION · NO EXTERNAL AI',
  introParagraphs: [
    'You have 48 hours.',
    'A business problem has landed on your desk. You have limited time, incomplete information and a team waiting for direction.',
    'How would you approach it?',
  ],
  scenarios: [
    // ========================================================================
    // SCENARIO 01 — D2C BRAND & CONTENT POSITIONING
    // ========================================================================
    {
      id: 'scenario-01',
      code: 'SCENARIO 01',
      title: 'D2C BRAND & CONTENT POSITIONING',
      fullTitle: 'SCENARIO 01 — D2C BRAND & CONTENT POSITIONING',
      supportingDescription:
        'Diagnose a positioning problem and create a more coherent content strategy.',
      domainTag: 'BRAND STRATEGY · POSITIONING · CONTENT SYSTEM',
      illustrativeLabel: 'ILLUSTRATIVE BUSINESS SCENARIO · NOT A REAL CLIENT ENGAGEMENT',
      briefingParagraphs: [
        'A fictional D2C brand is publishing content regularly, but its positioning is inconsistent. Individual posts look disconnected, and the team is unsure which messages are attracting the right audience.',
        'The team wants more content. The actual problem may be clarity, differentiation or the absence of a structured content system.',
        'You have 48 hours to investigate and propose a practical response.',
      ],
      initialProblemFraming:
        'High publishing activity was masking a deeper strategic ambiguity: without a clear positioning anchor, increasing content volume only amplifies mixed signals.',
      phases: [
        {
          phaseNumber: 1,
          decisionCode: 'DECISION 01 / 03',
          phaseCode: 'PHASE 01 — HOURS 00–12',
          timeWindow: 'HOURS 00–12',
          phaseTitle: 'DIAGNOSIS',
          immediateObjective:
            'Isolate why current brand messages feel disconnected before producing another wave of posts.',
          question: 'What do you investigate first?',
          options: [
            {
              code: 'A',
              title: 'A — AUDIENCE & PURCHASE MOTIVATION',
              explanation:
                'Understand who the brand is trying to reach, what problems matter to them and why they might choose the product.',
              advantage: 'Starts with customer understanding.',
              tradeOff:
                'Requires careful synthesis and may take longer before a visible creative output emerges.',
              whyItMatters:
                'Grounds the positioning diagnosis in real buyer motivations and purchase hesitations rather than internal creative preferences.',
            },
            {
              code: 'B',
              title: 'B — CONTENT & MESSAGE AUDIT',
              explanation:
                'Review existing posts, product messaging, recurring themes and inconsistencies.',
              advantage: 'Quickly identifies obvious communication gaps.',
              tradeOff: 'Existing content alone may not explain customer motivation.',
              whyItMatters:
                'Exposes where visual tone, product claims, and call-to-action language contradict each other across active channels.',
            },
            {
              code: 'C',
              title: 'C — CATEGORY & COMPETITOR REVIEW',
              explanation:
                'Study how competing brands communicate, position products and differentiate their messaging.',
              advantage: 'Creates a useful category reference.',
              tradeOff:
                'Risks copying category conventions instead of finding a differentiated brand position.',
              whyItMatters:
                'Maps the surrounding category noise so the brand avoids repeating generic claims that prospective customers already ignore.',
            },
          ],
        },
        {
          phaseNumber: 2,
          decisionCode: 'DECISION 02 / 03',
          phaseCode: 'PHASE 02 — HOURS 12–36',
          timeWindow: 'HOURS 12–36',
          phaseTitle: 'BUILD & SYNTHESIS',
          immediateObjective:
            'Translate diagnostic observations into a coherent, repeatable content architecture.',
          question: 'How do you turn your findings into a usable content direction?',
          options: [
            {
              code: 'A',
              title: 'A — POSITIONING & CONTENT PILLARS',
              explanation:
                'Develop a concise positioning statement and three distinct content pillars.',
              advantage: 'Establishes a common strategic direction.',
              tradeOff:
                'Requires the team to translate the pillars into creative execution.',
              whyItMatters:
                'Gives every future post a clear job to do—linking product truth, audience need, and brand voice under three disciplined themes.',
            },
            {
              code: 'B',
              title: 'B — CREATIVE EXPERIMENT BACKLOG',
              explanation:
                'Build a structured list of creative experiments with different hooks, formats and message angles.',
              advantage: 'Encourages practical testing.',
              tradeOff:
                'Experiments without a coherent position can become disconnected.',
              whyItMatters:
                'Replaces ad-hoc posting with structured hypotheses so the team can test which value propositions actually resonate.',
            },
            {
              code: 'C',
              title: 'C — TWO-WEEK CONTENT SYSTEM',
              explanation:
                'Build a two-week content calendar with platform, format, message, owner and objective.',
              advantage: 'Creates an immediately usable publishing plan.',
              tradeOff:
                'A calendar is only useful if the underlying positioning is sound.',
              whyItMatters:
                'Converts strategy directly into a concrete two-week publishing sequence with explicit ownership and message discipline.',
            },
          ],
        },
        {
          phaseNumber: 3,
          decisionCode: 'DECISION 03 / 03',
          phaseCode: 'PHASE 03 — HOURS 36–48',
          timeWindow: 'HOURS 36–48',
          phaseTitle: 'VERIFIED HANDOFF',
          immediateObjective:
            'Package the 48-hour intervention so the brand team can execute coherently and evaluate what works.',
          question: 'What do you hand over at the end of the 48 hours?',
          options: [
            {
              code: 'A',
              title: 'A — POSITIONING PLAYBOOK',
              explanation:
                'Deliver the audience hypothesis, positioning, message hierarchy and content pillars.',
              advantage:
                'Provides a durable strategic compass for all future brand and creative decisions.',
              tradeOff:
                'Still requires operational translation into weekly production schedules and asset briefs.',
              whyItMatters:
                'Aligns founders, marketers, and designers around a single message hierarchy before scaling creative production.',
              deliverableDetails: {
                contains:
                  'Target audience hypothesis, core positioning statement, primary/secondary message hierarchy, and three defined content pillars with guardrails.',
                intendedUser:
                  'Brand Lead, Founder, and Creative Direction team.',
                remainsUncertain:
                  'Which specific creative hooks and visual formats will drive the strongest audience response in live publishing.',
                nextStep:
                  'Translate each of the three pillars into two concrete post briefs for the upcoming week and review audience questions after publishing.',
              },
            },
            {
              code: 'B',
              title: 'B — CONTENT EXECUTION CALENDAR',
              explanation:
                'Deliver a structured two-week calendar, creative briefs and clear publishing ownership.',
              advantage:
                'Eliminates immediate production ambiguity and gives the team a ready-to-run schedule.',
              tradeOff:
                'Can become a mechanical checklist if the team does not review qualitative audience feedback after each post.',
              whyItMatters:
                'Moves the team from debating abstract ideas to shipping a disciplined two-week sequence of aligned content.',
              deliverableDetails: {
                contains:
                  '14-day publishing schedule, asset format specifications, single-minded message per post, assigned owner, and review checkpoints.',
                intendedUser:
                  'Social Media Manager, Content Creators, and Production Coordinator.',
                remainsUncertain:
                  'Longer-term brand differentiation once the initial two-week sprint concludes.',
                nextStep:
                  'Brief the creative team on Week 1 assets immediately and schedule a Day 7 review of comment-section questions and saves.',
              },
            },
            {
              code: 'C',
              title: 'C — TESTING & MEASUREMENT PLAN',
              explanation:
                'Deliver an experiment backlog, evaluation criteria and a review process for learning from the content.',
              advantage:
                'Creates an evidence-led learning loop rather than relying on subjective creative opinions.',
              tradeOff:
                'Requires disciplined tracking and patience before drawing firm positioning conclusions.',
              whyItMatters:
                'Ensures that every piece of published content tests a specific positioning assumption against real audience signals.',
              deliverableDetails: {
                contains:
                  'Prioritised message-testing backlog, qualitative and quantitative evaluation criteria, and a bi-weekly review protocol.',
                intendedUser:
                  'Growth Lead, Brand Strategist, and Content Operations Owner.',
                remainsUncertain:
                  'Whether early engagement signals reflect genuine purchase conviction or surface-level curiosity.',
                nextStep:
                  'Launch the first three message-angle tests across comparable formats and audit qualitative audience replies after 10 days.',
              },
            },
          ],
        },
      ],
    },

    // ========================================================================
    // SCENARIO 02 — PRODUCT & STRATEGIC CASE TEARDOWN
    // ========================================================================
    {
      id: 'scenario-02',
      code: 'SCENARIO 02',
      title: 'PRODUCT & STRATEGIC CASE TEARDOWN',
      fullTitle: 'SCENARIO 02 — PRODUCT & STRATEGIC CASE TEARDOWN',
      supportingDescription:
        'Break down a product or business problem, identify the real constraint and develop a structured recommendation.',
      domainTag: 'PRODUCT STRATEGY · PROBLEM FRAMING · DECISION MEMO',
      illustrativeLabel: 'ILLUSTRATIVE BUSINESS SCENARIO · NOT A REAL CLIENT ENGAGEMENT',
      briefingParagraphs: [
        'A fictional digital product has an active growth agenda, but its leadership team is debating what to build next. Product discussions are driven by individual opinions, while the underlying user journey and business problem have not been clearly established.',
        'Your task is to separate symptoms from the actual problem, identify what needs investigation and propose a practical next step.',
      ],
      initialProblemFraming:
        'Competing feature requests were being debated without first establishing where user value breaks down or which assumptions are backed by evidence.',
      phases: [
        {
          phaseNumber: 1,
          decisionCode: 'DECISION 01 / 03',
          phaseCode: 'PHASE 01 — HOURS 00–12',
          timeWindow: 'HOURS 00–12',
          phaseTitle: 'DIAGNOSIS',
          immediateObjective:
            'Separate surface-level symptoms and internal opinions from the underlying user or business constraint.',
          question: 'Where do you start your teardown?',
          options: [
            {
              code: 'A',
              title: 'A — USER JOURNEY REVIEW',
              explanation:
                'Map the journey from discovery to onboarding and meaningful product use.',
              advantage: 'Reveals where users may experience friction.',
              tradeOff: 'Requires suitable user and product evidence.',
              whyItMatters:
                'Pinpoints the exact step where prospective users drop off or fail to reach the product’s core value moment.',
            },
            {
              code: 'B',
              title: 'B — BUSINESS MODEL & VALUE PROPOSITION',
              explanation:
                'Understand who the product serves, what problem it solves and how value is created.',
              advantage: 'Tests whether the product is solving a meaningful problem.',
              tradeOff:
                'Broad strategic analysis may not immediately identify a specific product issue.',
              whyItMatters:
                'Clarifies whether the bottleneck is an execution flaw in the interface or a deeper mismatch in the value proposition.',
            },
            {
              code: 'C',
              title: 'C — EVIDENCE & DATA AUDIT',
              explanation:
                'Identify available metrics, user feedback, research gaps and the reliability of existing assumptions.',
              advantage: 'Separates known facts from opinions.',
              tradeOff:
                'Investigation can take time before a recommendation emerges.',
              whyItMatters:
                'Establishes an honest baseline of what leadership actually knows versus what is being assumed in roadmap debates.',
            },
          ],
        },
        {
          phaseNumber: 2,
          decisionCode: 'DECISION 02 / 03',
          phaseCode: 'PHASE 02 — HOURS 12–36',
          timeWindow: 'HOURS 12–36',
          phaseTitle: 'BUILD & SYNTHESIS',
          immediateObjective:
            'Structure the teardown findings so competing product options can be evaluated rigorously.',
          question: 'What is your core analytical approach?',
          options: [
            {
              code: 'A',
              title: 'A — PROBLEM TREE & PRIORITISATION',
              explanation:
                'Break the central problem into drivers, identify dependencies and prioritise the most important questions.',
              advantage:
                'Converts an ambiguous issue into structured investigation.',
              tradeOff:
                'The quality depends on how accurately the original problem is framed.',
              whyItMatters:
                'Deconstructs a noisy leadership debate into mutually distinct root causes that can be inspected one by one.',
            },
            {
              code: 'B',
              title: 'B — CUSTOMER SEGMENTATION & USE CASES',
              explanation:
                'Compare user groups, their needs and the product value each group receives.',
              advantage:
                'Helps identify where the product proposition is strongest.',
              tradeOff:
                'Requires reliable information about user behaviour and needs.',
              whyItMatters:
                'Prevents building for an "average user" by isolating which specific cohort experiences the highest urgency and retention potential.',
            },
            {
              code: 'C',
              title: 'C — OPTION & TRADE-OFF MATRIX',
              explanation:
                'Compare possible strategic or product interventions against impact, feasibility, risk and evidence requirements.',
              advantage: 'Makes competing options easier to evaluate.',
              tradeOff:
                'A comparison matrix cannot compensate for weak assumptions.',
              whyItMatters:
                'Makes opportunity costs explicit—showing leadership what must be deprioritised and what evidence each option requires.',
            },
          ],
        },
        {
          phaseNumber: 3,
          decisionCode: 'DECISION 03 / 03',
          phaseCode: 'PHASE 03 — HOURS 36–48',
          timeWindow: 'HOURS 36–48',
          phaseTitle: 'VERIFIED HANDOFF',
          immediateObjective:
            'Deliver a clear decision artefact that separates verified findings from untested assumptions.',
          question: 'What should leadership receive?',
          options: [
            {
              code: 'A',
              title: 'A — STRATEGIC RECOMMENDATION MEMO',
              explanation:
                'Deliver the problem definition, key findings, recommendation, assumptions and risks.',
              advantage:
                'Forces clarity of thought and gives leadership a structured decision document.',
              tradeOff:
                'Requires follow-through to translate the memo into engineering and design tasks.',
              whyItMatters:
                'Reframes the leadership conversation around a written problem definition, explicit risks, and a bounded recommendation.',
              deliverableDetails: {
                contains:
                  'Problem statement, symptom-vs-root-cause breakdown, primary recommendation, explicit assumption ledger, and key implementation risks.',
                intendedUser:
                  'Founders, Product Leadership, and Strategy Team.',
                remainsUncertain:
                  'How quickly user behaviour will shift once the recommended intervention is shipped in production.',
                nextStep:
                  'Conduct a 30-minute decision review with leadership to sign off on the problem definition and validate the top two flagged assumptions.',
              },
            },
            {
              code: 'B',
              title: 'B — PRODUCT PRIORITY ROADMAP',
              explanation:
                'Deliver prioritised opportunities, dependencies, proposed experiments and decision owners.',
              advantage:
                'Connects strategic priorities directly to sequence, dependencies, and ownership.',
              tradeOff:
                'Can create premature commitment if underlying assumptions are not re-checked during execution.',
              whyItMatters:
                'Turns strategic alignment into an ordered sequence of product bets with clear owners and decision gates.',
              deliverableDetails: {
                contains:
                  'Sequenced product opportunities, technical/operational dependencies, scoped validation experiments, and named decision owners.',
                intendedUser:
                  'Product Managers, Engineering Leads, and Design Leads.',
                remainsUncertain:
                  'Exact implementation effort and edge-case friction until initial user testing begins.',
                nextStep:
                  'Scope the first validation experiment with Product and Engineering and define the go/no-go evidence threshold.',
              },
            },
            {
              code: 'C',
              title: 'C — VALIDATION PLAN',
              explanation:
                'Deliver the most important unanswered questions, data requirements and a sequence of tests.',
              advantage:
                'Prevents expensive engineering builds on top of unverified assumptions.',
              tradeOff:
                'Delays full feature commitment until initial validation evidence is gathered.',
              whyItMatters:
                'Protects engineering capacity by specifying the fastest way to test the riskiest product assumptions first.',
              deliverableDetails: {
                contains:
                  'Ranked list of critical unanswered questions, required qualitative/quantitative data, and a 2-week test sequence.',
                intendedUser:
                  'Product Research, Growth Product Manager, and Analytics Lead.',
                remainsUncertain:
                  'Which strategic option will win until the first round of user and data validation completes.',
                nextStep:
                  'Execute the highest-priority user and funnel diagnostic test within the next 5 business days before locking the quarterly build.',
              },
            },
          ],
        },
      ],
    },

    // ========================================================================
    // SCENARIO 03 — WORKFLOW & OPERATIONS SETUP
    // ========================================================================
    {
      id: 'scenario-03',
      code: 'SCENARIO 03',
      title: 'WORKFLOW & OPERATIONS SETUP',
      fullTitle: 'SCENARIO 03 — WORKFLOW & OPERATIONS SETUP',
      supportingDescription:
        'Turn scattered research and team updates into a single source of truth in 48 hours.',
      domainTag: 'OPERATIONS · SINGLE SOURCE OF TRUTH · EXECUTION CADENCE',
      illustrativeLabel: 'ILLUSTRATIVE BUSINESS SCENARIO · NOT A REAL CLIENT ENGAGEMENT',
      briefingParagraphs: [
        'A fast-moving project is losing momentum because research notes, content drafts, and task statuses are fragmented across chat threads and ad-hoc documents.',
        "Different people have different versions of the project's status.",
        'There is no reliable single source of truth.',
        'You have 48 hours to establish a lightweight execution system.',
      ],
      initialProblemFraming:
        'Operational fragmentation was causing duplicate effort and stalled handoffs because workstreams, statuses, and source documents lacked a unified structure.',
      referenceTargetSequence: [
        {
          window: 'HOURS 00–12',
          stage: 'DIAGNOSIS',
          description:
            'Inventory all active workstreams and classify items into: Working / Shipped, In Development or Planned.',
        },
        {
          window: 'HOURS 12–36',
          stage: 'BUILD & SYNTHESIS',
          description:
            'Set up a lightweight, zero-bloat tracking workspace and establish a voice-to-structured-note capture habit.',
        },
        {
          window: 'HOURS 36–48',
          stage: 'VERIFIED HANDOFF',
          description:
            'Publish the unified tracker with clear ownership, file-path conventions and a five-minute asynchronous audio/video walkthrough for stakeholders.',
        },
      ],
      phases: [
        {
          phaseNumber: 1,
          decisionCode: 'DECISION 01 / 03',
          phaseCode: 'PHASE 01 — HOURS 00–12 — DIAGNOSIS',
          timeWindow: 'HOURS 00–12',
          phaseTitle: 'DIAGNOSIS',
          immediateObjective:
            'Establish an accurate inventory of active workstreams and where status visibility is breaking down.',
          question: 'What do you do first?',
          options: [
            {
              code: 'A',
              title: 'A — MAP EVERY ACTIVE WORKSTREAM',
              explanation:
                'Inventory the work, consolidate the current information and classify each activity into three states: Working / Shipped, In Development, or Planned.',
              advantage:
                'Establishes visibility before introducing another tool.',
              tradeOff:
                'Requires initial coordination and careful data consolidation.',
              whyItMatters:
                'Creates immediate operational clarity by sorting every scattered item into Working / Shipped, In Development, or Planned.',
            },
            {
              code: 'B',
              title: 'B — BUILD A CENTRAL TRACKER IMMEDIATELY',
              explanation:
                'Create a shared workspace with tasks, owners, deadlines and statuses.',
              advantage: 'Gives the team a common place to work.',
              tradeOff:
                'Risks transferring fragmented information into a new tool without fixing the underlying process.',
              whyItMatters:
                'Stands up a visible central workspace quickly, though it requires disciplined cleanup so stale tasks do not clutter the board.',
            },
            {
              code: 'C',
              title: 'C — INTERVIEW THE TEAM FIRST',
              explanation:
                'Speak to stakeholders to understand where information gets lost and why updates are inconsistent.',
              advantage:
                'Reveals the human and coordination problems behind the fragmentation.',
              tradeOff:
                'May delay the first visible operational deliverable.',
              whyItMatters:
                'Uncovers why previous trackers failed—ensuring the new workflow solves real handoff friction rather than adding administrative overhead.',
            },
          ],
        },
        {
          phaseNumber: 2,
          decisionCode: 'DECISION 02 / 03',
          phaseCode: 'PHASE 02 — HOURS 12–36 — BUILD & SYNTHESIS',
          timeWindow: 'HOURS 12–36',
          phaseTitle: 'BUILD & SYNTHESIS',
          immediateObjective:
            'Build a zero-bloat operating structure that keeps tasks, research notes, and statuses synchronised.',
          question: 'How do you create a lightweight operating system?',
          options: [
            {
              code: 'A',
              title: 'A — STRUCTURED MASTER TRACKER',
              explanation:
                'Create one master tracker with workstream, task, owner, status, deadline, priority and source-file link.',
              advantage: 'Creates a clear reference point.',
              tradeOff: 'Depends on disciplined updates and ownership.',
              whyItMatters:
                'Links every task directly to its owner, strict status state, and canonical file path in one zero-bloat view.',
            },
            {
              code: 'B',
              title: 'B — UPDATE & HANDOFF PROTOCOL',
              explanation:
                'Create a simple update format, clear status definitions and a lightweight review cadence.',
              advantage:
                'Improves the quality and consistency of team communication.',
              tradeOff:
                'A protocol is ineffective unless supported by a usable workspace.',
              whyItMatters:
                'Standardises how progress and blockers are reported so team members never interpret status labels differently.',
            },
            {
              code: 'C',
              title: 'C — VOICE-TO-STRUCTURED-NOTE WORKFLOW',
              explanation:
                'Establish a workflow in which informal voice or text updates are reviewed and converted into structured task records.',
              advantage: 'Reduces friction in capturing updates.',
              tradeOff:
                'Captured notes still require human validation and ownership assignment.',
              whyItMatters:
                'Makes capturing rapid research observations and status updates effortless while keeping human review before records are committed.',
            },
          ],
        },
        {
          phaseNumber: 3,
          decisionCode: 'DECISION 03 / 03',
          phaseCode: 'PHASE 03 — HOURS 36–48 — VERIFIED HANDOFF',
          timeWindow: 'HOURS 36–48',
          phaseTitle: 'VERIFIED HANDOFF',
          immediateObjective:
            'Hand over the unified operating system so stakeholders adopt it immediately without confusion.',
          question: 'What does the finished handoff look like?',
          options: [
            {
              code: 'A',
              title: 'A — PUBLISH THE MASTER TRACKER',
              explanation:
                'Deliver a central tracker with clear ownership, status definitions and file-path conventions.',
              advantage:
                'Establishes an immediate, inspectable single source of truth for all workstreams.',
              tradeOff:
                'Requires active onboarding so contributors follow the file-path and status conventions consistently.',
              whyItMatters:
                'Gives every stakeholder a single canonical link showing what is Working / Shipped, In Development, or Planned.',
              deliverableDetails: {
                contains:
                  'Unified master tracker, three-state status taxonomy (Working / Shipped, In Development, Planned), named task owners, and canonical file-path conventions.',
                intendedUser:
                  'Project Lead, Functional Contributors, and Cross-Functional Stakeholders.',
                remainsUncertain:
                  'Whether team members will consistently update statuses during high-pressure delivery sprints without a scheduled check-in.',
                nextStep:
                  'Archive duplicate ad-hoc status sheets and run the first 15-minute stand-up directly from the published master tracker.',
              },
            },
            {
              code: 'B',
              title: 'B — ESTABLISH THE OPERATING SOP',
              explanation:
                'Deliver the update process, ownership rules, review cadence and handoff protocol.',
              advantage:
                'Codifies clear rules of engagement for how work moves from Planned to Shipped.',
              tradeOff:
                'Must stay concise so the team reads and applies it rather than treating it as bureaucracy.',
              whyItMatters:
                'Prevents operational drift by defining exactly when and how updates, blockers, and handoffs are verified.',
              deliverableDetails: {
                contains:
                  'One-page Operating SOP covering status definitions, ownership rules, voice/text update capture standards, and daily/weekly review cadence.',
                intendedUser:
                  'Operations Lead, Team Managers, and Project Contributors.',
                remainsUncertain:
                  'Which specific handoff step will still experience friction once real project volume increases.',
                nextStep:
                  'Walk the team through the one-page SOP and audit adherence after the first 72 hours of live project updates.',
              },
            },
            {
              code: 'C',
              title: 'C — COMPLETE A DOCUMENTED WALKTHROUGH',
              explanation:
                'Deliver the workspace alongside a five-minute asynchronous audio/video walkthrough explaining how stakeholders should use it.',
              advantage:
                'Combines the live workspace with a clear, asynchronous briefing that anyone can replay.',
              tradeOff:
                'Still requires explicit enforcement so contributors do not revert to scattered chat updates.',
              whyItMatters:
                'Accelerates team adoption by pairing the unified tracker and file conventions with a 5-minute walkthrough.',
              deliverableDetails: {
                contains:
                  'Configured tracking workspace, file-path conventions, and a 5-minute asynchronous audio/video walkthrough demonstrating daily usage.',
                intendedUser:
                  'All Project Stakeholders, Founders, and Asynchronous Collaborators.',
                remainsUncertain:
                  'Which edge-case project updates will need refinement after the first week of team usage.',
                nextStep:
                  'Pin the workspace link and 5-minute walkthrough in the primary project channel and confirm every owner has verified their assigned items.',
              },
            },
          ],
        },
      ],
    },
  ],
};

/**
 * Generates a deterministic, scenario-specific editorial synthesis explaining
 * how the visitor's three selected decisions connect across the 48-hour brief.
 */
export function buildScenarioDebriefSynthesis(
  scenario: MissionScenarioData,
  p1Choice: MissionPhaseOption,
  p2Choice: MissionPhaseOption,
  p3Choice: MissionPhaseOption
) {
  const routeCode = `${p1Choice.code}-${p2Choice.code}-${p3Choice.code}`;

  const connectionSummary = `Your selected trajectory (${routeCode}) began in Hours 00–12 with ${p1Choice.title.replace(/^[A-C] — /, '')}, moved into Hours 12–36 via ${p2Choice.title.replace(/^[A-C] — /, '')}, and concluded in Hours 36–48 by delivering ${p3Choice.title.replace(/^[A-C] — /, '')}.`;

  const diagnosticRouteAnalysis = `${p1Choice.explanation} By prioritising this in Phase 01, your diagnosis anchored on ${p1Choice.advantage.toLowerCase().replace(/\.$/, '')}—while accepting the trade-off that ${p1Choice.tradeOff.charAt(0).toLowerCase() + p1Choice.tradeOff.slice(1)}`;

  const executionSystemAnalysis = `In Phase 02, ${p2Choice.title.replace(/^[A-C] — /, '')} translated those diagnostic findings into structure: ${p2Choice.whyItMatters} In Phase 03, ${p3Choice.title.replace(/^[A-C] — /, '')} ensured the team received a concrete artefact (${p3Choice.deliverableDetails?.contains || p3Choice.explanation}) tailored for ${p3Choice.deliverableDetails?.intendedUser || 'key stakeholders'}.`;

  const primaryTradeOffSummary = `Across this three-stage path, the central tension to manage is balancing ${p1Choice.advantage.toLowerCase().replace(/\.$/, '')} and ${p2Choice.advantage.toLowerCase().replace(/\.$/, '')} against three known constraints: (1) ${p1Choice.tradeOff} (2) ${p2Choice.tradeOff} (3) ${p3Choice.tradeOff}`;

  const firstFollowUpAction =
    p3Choice.deliverableDetails?.nextStep ||
    'Review the handoff artefact with decision owners and validate the highest-risk assumption before scaling execution.';

  const whatRemainsToValidate =
    p3Choice.deliverableDetails?.remainsUncertain ||
    'Real-world adoption and assumption validity once the team applies the framework in live operations.';

  return {
    routeCode,
    initialProblemFraming: scenario.initialProblemFraming,
    connectionSummary,
    diagnosticRouteAnalysis,
    executionSystemAnalysis,
    primaryTradeOffSummary,
    firstFollowUpAction,
    whatRemainsToValidate,
  };
}

/**
 * Formats the complete Mission Debrief as a clean, human-readable plain-text
 * document for COPY MISSION REPORT and DOWNLOAD DEBRIEF (.txt).
 */
export function formatMissionDebriefText(
  scenario: MissionScenarioData,
  p1Choice: MissionPhaseOption,
  p2Choice: MissionPhaseOption,
  p3Choice: MissionPhaseOption
): string {
  const synthesis = buildScenarioDebriefSynthesis(
    scenario,
    p1Choice,
    p2Choice,
    p3Choice
  );

  const lines: string[] = [
    '========================================================================',
    'MISSION DEBRIEF FILED — YOUR 48-HOUR EXECUTION REPORT',
    'PORTFOLIO: MISSION NOT OVER — THE FLIGHT RECORDER (RISHIT PATHANIA)',
    'STATUS: SIMULATION COMPLETE · STATIC PRE-WRITTEN SIMULATION · NO EXTERNAL AI',
    '========================================================================',
    '',
    `MISSION: ${scenario.fullTitle}`,
    `CLASSIFICATION: ${scenario.illustrativeLabel}`,
    `SELECTED DECISION PATH: ${synthesis.routeCode}`,
    '',
    '------------------------------------------------------------------------',
    '01 — INITIAL DIAGNOSIS (HOURS 00–12)',
    '------------------------------------------------------------------------',
    `Selected Option: ${p1Choice.title}`,
    `Approach: ${p1Choice.explanation}`,
    `Why It Matters: ${p1Choice.whyItMatters}`,
    `Advantage: ${p1Choice.advantage}`,
    `Trade-Off: ${p1Choice.tradeOff}`,
    '',
    '------------------------------------------------------------------------',
    '02 — BUILD APPROACH (HOURS 12–36)',
    '------------------------------------------------------------------------',
    `Selected Option: ${p2Choice.title}`,
    `Approach: ${p2Choice.explanation}`,
    `Why It Matters: ${p2Choice.whyItMatters}`,
    `Advantage: ${p2Choice.advantage}`,
    `Trade-Off: ${p2Choice.tradeOff}`,
    '',
    '------------------------------------------------------------------------',
    '03 — FINAL HANDOFF (HOURS 36–48)',
    '------------------------------------------------------------------------',
    `Selected Deliverable: ${p3Choice.title}`,
    `Summary: ${p3Choice.explanation}`,
    `Deliverable Contains: ${p3Choice.deliverableDetails?.contains || p3Choice.explanation}`,
    `Intended User: ${p3Choice.deliverableDetails?.intendedUser || 'Project Stakeholders'}`,
    `What Remains Uncertain: ${synthesis.whatRemainsToValidate}`,
    '',
    '------------------------------------------------------------------------',
    '04 — DECISION TRADE-OFFS & HOW YOUR CHOICES CONNECT',
    '------------------------------------------------------------------------',
    `Initial Problem Framing: ${synthesis.initialProblemFraming}`,
    `Path Synthesis: ${synthesis.connectionSummary}`,
    `Trade-Off Summary: ${synthesis.primaryTradeOffSummary}`,
    '',
    '------------------------------------------------------------------------',
    '05 — NEXT ACTION',
    '------------------------------------------------------------------------',
    `Immediate Follow-Up: ${synthesis.firstFollowUpAction}`,
  ];

  if (scenario.referenceTargetSequence) {
    lines.push(
      '',
      '------------------------------------------------------------------------',
      'TARGET 48-HOUR OPERATIONAL REFERENCE SEQUENCE',
      '------------------------------------------------------------------------'
    );
    scenario.referenceTargetSequence.forEach((step) => {
      lines.push(`${step.window} · ${step.stage}: ${step.description}`);
    });
  }

  lines.push(
    '',
    '========================================================================',
    'END OF TRANSMISSION · MISSION NOT OVER.',
    '========================================================================'
  );

  return lines.join('\n');
}
