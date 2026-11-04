import React, { useState } from 'react';
import {
  Compass,
  CheckCircle2,
  Plus,
  Minus,
  ShieldCheck,
  FileText,
  Sliders,
  UserCheck,
  ArrowDown,
  ArrowRight,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import {
  PROJECT_WINGMAN_BLUEPRINT,
  EvidenceClassificationId,
  WingmanModuleBlueprint,
} from '../data/missionControlData';

export function ProjectWingmanSection() {
  // Expanded module in the Interactive Architecture Explorer
  const [activeModuleId, setActiveModuleId] = useState<
    WingmanModuleBlueprint['id']
  >('module-01');

  // Module 02 interactive sample ledger state (defaults to 'untested-assumption' -> UNVERIFIED ASSUMPTION)
  const [evidenceState, setEvidenceState] =
    useState<EvidenceClassificationId>('untested-assumption');

  // Module 03 illustrative debrief interactive state
  const [selectedDebriefFieldId, setSelectedDebriefFieldId] =
    useState<string>('debrief-shipped');
  const [illustrativeNoteDraft, setIllustrativeNoteDraft] = useState<string>(
    'Verify unit-economics citation on Slide 09 before locking tomorrow’s priority list.'
  );

  // 3.3 Flight Deck Configuration state (MODULES CONFIGURED: 0 / 3 .. 3 / 3)
  const [configuredModules, setConfiguredModules] = useState<
    WingmanModuleBlueprint['id'][]
  >([]);

  const activeModule =
    PROJECT_WINGMAN_BLUEPRINT.modules.find((m) => m.id === activeModuleId) ||
    PROJECT_WINGMAN_BLUEPRINT.modules[0];

  const activeLedgerSample =
    PROJECT_WINGMAN_BLUEPRINT.evidenceLedgerSamples[evidenceState];

  const activeDebriefField =
    PROJECT_WINGMAN_BLUEPRINT.debriefIllustrativeEntries.find(
      (f) => f.id === selectedDebriefFieldId
    ) || PROJECT_WINGMAN_BLUEPRINT.debriefIllustrativeEntries[0];

  const toggleModuleConfiguration = (id: WingmanModuleBlueprint['id']) => {
    setConfiguredModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const configureAllModules = () => {
    setConfiguredModules(['module-01', 'module-02', 'module-03']);
  };

  const resetConfiguration = () => {
    setConfiguredModules([]);
  };

  const allThreeConfigured = configuredModules.length === 3;

  return (
    <section
      id="project-wingman"
      aria-labelledby="project-wingman-heading"
      className="scroll-mt-24 py-20 sm:py-28 border-b border-[#778568]/30 relative overflow-hidden"
    >
      {/* Restrained technical grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E7E6D9 1px, transparent 1px), linear-gradient(to bottom, #E7E6D9 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 relative">
        {/* ===================================================================
            MISSION CONTROL BANNER + 3.1 CHAPTER OPENING
        ==================================================================== */}
        <div className="mb-14 sm:mb-16 pb-8 border-b border-[#778568]/35 space-y-8">
          {/* Mission Control Overline Banner */}
          <div className="bg-[#252F28]/60 border border-[#C38A42]/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
              <Compass className="w-4 h-4 shrink-0" />
              <span>MISSION CONTROL · CHAPTERS 06 & 07 INTERACTIVE DECK</span>
            </div>
            <div className="font-mono text-[11px] text-[#E7E6D9] tracking-[0.16em]">
              EXPLORE THE SYSTEM. TAKE THE CONTROLS. MAKE THE CALL.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
                {PROJECT_WINGMAN_BLUEPRINT.chapterMetadata}
              </div>

              <h2
                id="project-wingman-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] text-[#E7E6D9] tracking-tight"
              >
                {PROJECT_WINGMAN_BLUEPRINT.title}
              </h2>

              <p className="font-mono text-xs sm:text-sm text-[#A9AA9D] tracking-[0.14em]">
                {PROJECT_WINGMAN_BLUEPRINT.subtitle}
              </p>

              {/* Unmistakable Conceptual Proposal Stamp */}
              <div className="pt-1">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#111614] border border-[#C38A42]/70 font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                  <span className="w-2 h-2 bg-[#C38A42] inline-block" />
                  <span>{PROJECT_WINGMAN_BLUEPRINT.statusStamp}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7 space-y-4">
              <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.16em]">
                ARCHITECTURAL BRIEF · SYSTEM DESIGN PROPOSAL
              </div>
              {PROJECT_WINGMAN_BLUEPRINT.narrativeParagraphs.map(
                (paragraph, index) => (
                  <p
                    key={index}
                    className="font-sans text-sm sm:text-[15px] text-[#E7E6D9]/90 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </div>

          {/* Technical Metadata Row */}
          <div
            aria-label="Project Wingman Technical Metadata"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 pt-2"
          >
            {PROJECT_WINGMAN_BLUEPRINT.technicalMetadata.map((item) => (
              <div
                key={item.label}
                className="bg-[#111614] border border-[#778568]/30 px-4 py-3"
              >
                <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-1">
                  {item.label}
                </div>
                <div className="font-mono text-xs sm:text-sm text-[#E7E6D9] font-medium">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===================================================================
            3.2 INTERACTIVE ARCHITECTURE EXPLORER
        ==================================================================== */}
        <div className="space-y-10 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
                INTERACTIVE ARCHITECTURE EXPLORER · CLICK ANY MODULE TO INSPECT
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                {PROJECT_WINGMAN_BLUEPRINT.explorerHeadline}
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#A9AA9D] mt-1">
                {PROJECT_WINGMAN_BLUEPRINT.explorerSupportingCopy}
              </p>
            </div>

            <div className="font-mono text-[11px] text-[#A9AA9D] border border-[#778568]/30 bg-[#111614] px-3.5 py-2">
              ACTIVE INSPECTION:{' '}
              <span className="text-[#C38A42]">{activeModule.code}</span>
            </div>
          </div>

          {/* Three Interactive Instrument Modules */}
          <div
            role="region"
            aria-label="Project Wingman Proposed Modules"
            className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          >
            {PROJECT_WINGMAN_BLUEPRINT.modules.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              const isConfigured = configuredModules.includes(mod.id);

              return (
                <div
                  key={mod.id}
                  className={`flex flex-col justify-between border transition-colors ${
                    isSelected
                      ? 'bg-[#252F28]/70 border-[#C38A42] shadow-lg'
                      : 'bg-[#111614]/90 border-[#778568]/35 hover:border-[#778568]/70'
                  }`}
                >
                  {/* Clickable Module Selector Button */}
                  <button
                    type="button"
                    id={`wingman-tab-${mod.id}`}
                    aria-expanded={isSelected}
                    aria-controls={`wingman-panel-${mod.id}`}
                    onClick={() => setActiveModuleId(mod.id)}
                    className="w-full text-left p-5 sm:p-6 space-y-4 flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#778568]/25">
                      <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                        {mod.telemetryTag}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 border tracking-[0.12em] ${
                          isConfigured
                            ? 'border-[#C38A42]/70 bg-[#C38A42]/15 text-[#C38A42]'
                            : 'border-[#778568]/35 text-[#A9AA9D]'
                        }`}
                      >
                        {isConfigured ? 'CONFIGURED' : 'PROPOSED'}
                      </span>
                    </div>

                    <div>
                      <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em] mb-1">
                        {mod.category}
                      </div>
                      <h4 className="font-serif text-2xl sm:text-[26px] text-[#E7E6D9] leading-tight">
                        {mod.title}
                      </h4>
                    </div>

                    <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between font-mono text-[11px]">
                      <span
                        className={
                          isSelected ? 'text-[#C38A42]' : 'text-[#E7E6D9]/80'
                        }
                      >
                        {isSelected
                          ? '● INSPECTING BLUEPRINT'
                          : '○ OPEN INSPECTION PANEL'}
                      </span>
                      <span className="text-[#A9AA9D]">4 LAYERS</span>
                    </div>
                  </button>

                  {/* Quick Flight Deck Add/Remove Action Footer */}
                  <div className="px-5 sm:px-6 py-3.5 bg-[#111614] border-t border-[#778568]/25 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                      FLIGHT DECK SLOT {mod.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleModuleConfiguration(mod.id)}
                      className={`min-h-[42px] inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] tracking-[0.12em] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                        isConfigured
                          ? 'bg-[#252F28] border-[#C38A42] text-[#E7E6D9] hover:border-[#E7E6D9]'
                          : 'bg-[#111614] border-[#778568]/50 text-[#C38A42] hover:border-[#C38A42]'
                      }`}
                    >
                      {isConfigured ? (
                        <>
                          <Minus className="w-3.5 h-3.5" />
                          <span>REMOVE MODULE</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>ADD TO FLIGHT DECK</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Module Inspection Panel */}
          <div
            role="region"
            id={`wingman-panel-${activeModule.id}`}
            aria-labelledby={`wingman-tab-${activeModule.id}`}
            className="bg-[#252F28]/50 border border-[#C38A42]/50 p-5 sm:p-8 lg:p-10 space-y-8"
          >
            {/* Panel Header */}
            <div className="pb-6 border-b border-[#778568]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.16em]">
                  <span className="text-[#C38A42]">
                    MODULE INSPECTION PANEL
                  </span>
                  <span className="text-[#778568]">·</span>
                  <span className="text-[#A9AA9D]">{activeModule.category}</span>
                </div>
                <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  {activeModule.title}
                </h4>
                <p className="font-sans text-sm text-[#A9AA9D] max-w-3xl">
                  {activeModule.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <span className="font-mono text-[10px] text-[#A9AA9D] border border-[#778568]/40 bg-[#111614] px-3 py-2 tracking-[0.14em]">
                  CONCEPTUAL SPECIFICATION · NOT DEPLOYED
                </span>
                <button
                  type="button"
                  onClick={() => toggleModuleConfiguration(activeModule.id)}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 font-mono text-xs tracking-[0.12em] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                    configuredModules.includes(activeModule.id)
                      ? 'bg-[#111614] border-[#C38A42] text-[#C38A42]'
                      : 'bg-[#C38A42] border-[#C38A42] text-[#111614] font-semibold'
                  }`}
                >
                  {configuredModules.includes(activeModule.id) ? (
                    <>
                      <Minus className="w-3.5 h-3.5" />
                      <span>REMOVE MODULE</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>ADD TO FLIGHT DECK</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Four Architectural Layers: INPUT / PROPOSED PROCESS / EXPECTED OUTPUT / HUMAN CHECK */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Layer 1: INPUT */}
              <div className="bg-[#111614] border border-[#778568]/35 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2 border-b border-[#778568]/25">
                    <span>01 · INPUT</span>
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <ul className="space-y-2.5">
                    {activeModule.inputs.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-sm text-[#E7E6D9]/90 flex items-start gap-2"
                      >
                        <span className="font-mono text-xs text-[#C38A42] mt-0.5">
                          ›
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="font-mono text-[10px] text-[#A9AA9D] pt-2 border-t border-[#778568]/20">
                  RAW SIGNALS & SOURCE CONTEXT
                </div>
              </div>

              {/* Layer 2: PROPOSED PROCESS */}
              <div className="bg-[#111614] border border-[#778568]/35 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2 border-b border-[#778568]/25">
                    <span>02 · PROPOSED PROCESS</span>
                    <Sliders className="w-3.5 h-3.5" />
                  </div>
                  {activeModule.id === 'module-02' && (
                    <p className="font-mono text-[11px] text-[#A9AA9D]">
                      Classify each relevant claim into:
                    </p>
                  )}
                  {activeModule.id === 'module-03' && (
                    <p className="font-mono text-[11px] text-[#A9AA9D]">
                      Organise the day&apos;s information into:
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {activeModule.proposedProcess.map((step) => (
                      <li
                        key={step}
                        className="font-sans text-sm text-[#E7E6D9]/90 flex items-start gap-2"
                      >
                        <span className="font-mono text-xs text-[#C38A42] mt-0.5">
                          ›
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="font-mono text-[10px] text-[#A9AA9D] pt-2 border-t border-[#778568]/20">
                  PROPOSED STRUCTURING LOGIC
                </div>
              </div>

              {/* Layer 3: EXPECTED OUTPUT */}
              <div className="bg-[#111614] border border-[#778568]/35 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2 border-b border-[#778568]/25">
                    <span>03 · EXPECTED OUTPUT</span>
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  {activeModule.expectedOutputIntro && (
                    <p className="font-mono text-[11px] text-[#A9AA9D]">
                      {activeModule.expectedOutputIntro}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {activeModule.expectedOutputs.map((out) => (
                      <li
                        key={out}
                        className="font-sans text-sm text-[#E7E6D9]/90 flex items-start gap-2"
                      >
                        <span className="font-mono text-xs text-[#C38A42] mt-0.5">
                          ›
                        </span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="font-mono text-[10px] text-[#A9AA9D] pt-2 border-t border-[#778568]/20">
                  PROPOSED DECISION ARTEFACT
                </div>
              </div>

              {/* Layer 4: HUMAN CHECK */}
              <div className="bg-[#111614] border border-[#C38A42]/50 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2 border-b border-[#C38A42]/30">
                    <span>04 · HUMAN CHECK</span>
                    <UserCheck className="w-3.5 h-3.5 text-[#C38A42]" />
                  </div>
                  <p className="font-sans text-sm text-[#E7E6D9] leading-relaxed">
                    {activeModule.humanCheck}
                  </p>
                </div>
                <div className="font-mono text-[10px] text-[#C38A42] pt-2 border-t border-[#C38A42]/25">
                  MANDATORY HUMAN ACCOUNTABILITY
                </div>
              </div>
            </div>

            {/* ===============================================================
                MODULE-SPECIFIC INTERACTIVE / VISUAL INSTRUMENT SCHEMATICS
            ================================================================ */}
            {activeModule.id === 'module-01' && (
              <div className="bg-[#111614] border border-[#778568]/35 p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#778568]/25">
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                    SIGNAL CONVERGENCE SCHEMATIC · SCATTERED INPUTS TO ONE-PAGE BRIEFING
                  </div>
                  <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                    ILLUSTRATIVE SYSTEM DIAGRAM · NOT LIVE DATA
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left: Scattered Inputs */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-2">
                      FRAGMENTED MORNING SIGNALS
                    </div>
                    {activeModule.inputs.map((inp, idx) => (
                      <div
                        key={inp}
                        className="bg-[#252F28]/40 border border-[#778568]/35 px-3.5 py-2.5 flex items-center justify-between font-mono text-xs text-[#E7E6D9]"
                      >
                        <span>{inp.replace(/\.$/, '')}</span>
                        <span className="text-[10px] text-[#A9AA9D]">
                          CH-0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Middle: Synthesis Funnel SVG / Connector */}
                  <div className="lg:col-span-3 flex flex-col items-center justify-center py-2">
                    <div className="bg-[#252F28]/60 border border-[#C38A42]/50 px-4 py-3 text-center space-y-1 w-full">
                      <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
                        SYNTHESIS FILTER
                      </div>
                      <div className="font-sans text-xs text-[#E7E6D9]">
                        Group by active project & strip noise
                      </div>
                    </div>
                    <div className="my-2 text-[#C38A42] font-mono text-xs flex items-center gap-1">
                      <ArrowRight className="w-4 h-4 hidden lg:inline" />
                      <ArrowDown className="w-4 h-4 lg:hidden" />
                      <span>HUMAN PRIORITY CHECK</span>
                    </div>
                  </div>

                  {/* Right: Proposed One-Page Briefing Sheet */}
                  <div className="lg:col-span-5 bg-[#252F28]/35 border border-[#C38A42]/50 p-5 space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#778568]/30 font-mono text-[11px]">
                      <span className="text-[#C38A42] tracking-[0.14em]">
                        PROPOSED ONE-PAGE BRIEFING SHEET
                      </span>
                      <span className="text-[#A9AA9D]">08:00 LOCAL</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeModule.expectedOutputs.map((out, idx) => (
                        <div
                          key={out}
                          className="bg-[#111614] border border-[#778568]/30 px-3 py-2 font-mono text-xs text-[#E7E6D9]"
                        >
                          <span className="text-[#C38A42] mr-1.5">
                            0{idx + 1}.
                          </span>
                          {out.replace(/\.$/, '')}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule.id === 'module-02' && (
              <div className="bg-[#111614] border border-[#C38A42]/50 p-6 sm:p-7 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#778568]/25">
                  <div>
                    <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                      INTERACTIVE EXAMPLE · ASSUMPTION & EVIDENCE LEDGER
                    </div>
                    <p className="font-sans text-xs text-[#A9AA9D] mt-0.5">
                      Switch classification states below to inspect how the proposed ledger treats a draft claim.
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#C38A42] border border-[#C38A42]/40 px-2.5 py-1 tracking-[0.14em] self-start sm:self-auto">
                    ILLUSTRATIVE INTERACTION · NOT AN OPERATIONAL FACT-CHECKING ENGINE
                  </span>
                </div>

                {/* Classification State Switcher */}
                <div className="space-y-2">
                  <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
                    SELECT EVIDENCE CLASSIFICATION STATE:
                  </div>
                  <div
                    role="group"
                    aria-label="Switch sample claim evidence classification"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    {(
                      [
                        'evidence-backed',
                        'untested-assumption',
                        'missing-evidence',
                      ] as EvidenceClassificationId[]
                    ).map((stateKey) => {
                      const sample =
                        PROJECT_WINGMAN_BLUEPRINT.evidenceLedgerSamples[
                          stateKey
                        ];
                      const isActive = evidenceState === stateKey;
                      return (
                        <button
                          key={stateKey}
                          type="button"
                          onClick={() => setEvidenceState(stateKey)}
                          aria-pressed={isActive}
                          className={`px-4 py-3 text-left border font-mono text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                            isActive
                              ? 'bg-[#252F28] border-[#C38A42] text-[#E7E6D9]'
                              : 'bg-[#111614] border-[#778568]/35 text-[#A9AA9D] hover:text-[#E7E6D9] hover:border-[#778568]/60'
                          }`}
                        >
                          <div className="text-[10px] text-[#C38A42] tracking-[0.14em] mb-0.5">
                            {isActive ? '● ACTIVE STATE' : '○ SWITCH STATE'}
                          </div>
                          <div className="font-semibold">
                            {sample.buttonLabel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sample Ledger Readout */}
                <div className="bg-[#252F28]/40 border border-[#778568]/40 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div>
                      <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-1">
                        DRAFT MEMO CLAIM
                      </div>
                      <div className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] bg-[#111614] border border-[#778568]/35 px-4 py-3">
                        &ldquo;{activeLedgerSample.claimText}&rdquo;
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-1.5">
                        EVIDENCE STATUS
                      </div>
                      <div
                        className={`inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs tracking-[0.16em] border ${
                          activeLedgerSample.statusTone === 'amber'
                            ? 'bg-[#C38A42]/15 border-[#C38A42] text-[#C38A42]'
                            : activeLedgerSample.statusTone === 'olive'
                            ? 'bg-[#252F28] border-[#778568] text-[#E7E6D9]'
                            : 'bg-[#111614] border-[#A9AA9D]/60 text-[#A9AA9D]'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>{activeLedgerSample.statusBadge}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="bg-[#111614] border border-[#778568]/35 p-4 space-y-1.5">
                      <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
                        REQUIRED NEXT STEP
                      </div>
                      <p className="font-sans text-sm text-[#E7E6D9] font-medium">
                        &ldquo;{activeLedgerSample.requiredNextStep}&rdquo;
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-[#111614] border border-[#778568]/30 p-3.5 space-y-1">
                        <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                          SOURCE RECORD STATUS
                        </div>
                        <p className="font-sans text-xs text-[#E7E6D9]/90 leading-relaxed">
                          {activeLedgerSample.sourceAttachment}
                        </p>
                      </div>

                      <div className="bg-[#111614] border border-[#778568]/30 p-3.5 space-y-1">
                        <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                          HUMAN VERIFICATION PROTOCOL
                        </div>
                        <p className="font-sans text-xs text-[#E7E6D9]/90 leading-relaxed">
                          {activeLedgerSample.humanVerificationNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule.id === 'module-03' && (
              <div className="bg-[#111614] border border-[#778568]/40 p-6 sm:p-7 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#778568]/25">
                  <div>
                    <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                      EXAMPLE DEBRIEF INTERFACE · END-OF-DAY EXECUTION LOG
                    </div>
                    <p className="font-sans text-xs text-[#A9AA9D] mt-0.5">
                      Inspect the four structured debrief fields below or test editing the illustrative operator calibration note.
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#C38A42] border border-[#C38A42]/40 px-2.5 py-1 tracking-[0.14em]">
                    ILLUSTRATIVE INTERFACE PREVIEW · NOT A LIVE SERVICE
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: 4 Selectable Illustrative Debrief Fields */}
                  <div className="lg:col-span-5 space-y-2.5">
                    {PROJECT_WINGMAN_BLUEPRINT.debriefIllustrativeEntries.map(
                      (entry) => {
                        const isSelected = entry.id === activeDebriefField.id;
                        return (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => setSelectedDebriefFieldId(entry.id)}
                            className={`w-full text-left p-3.5 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                              isSelected
                                ? 'bg-[#252F28] border-[#C38A42] text-[#E7E6D9]'
                                : 'bg-[#111614] border-[#778568]/30 text-[#A9AA9D] hover:text-[#E7E6D9]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                              <span className="text-[#C38A42]">
                                {entry.categoryCode}
                              </span>
                              <span>{entry.statusTag}</span>
                            </div>
                            <div className="font-mono text-xs font-semibold text-[#E7E6D9]">
                              {entry.categoryLabel}
                            </div>
                          </button>
                        );
                      }
                    )}
                  </div>

                  {/* Right: Selected Field Readout + Illustrative Editable Calibration Field */}
                  <div className="lg:col-span-7 bg-[#252F28]/35 border border-[#778568]/35 p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#778568]/25 font-mono text-xs">
                      <span className="text-[#C38A42]">
                        {activeDebriefField.categoryLabel}
                      </span>
                      <span className="text-[#A9AA9D]">
                        {activeDebriefField.ownerCheck}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                        CAPTURED LOG ENTRY (ILLUSTRATIVE)
                      </div>
                      <p className="font-sans text-sm text-[#E7E6D9] bg-[#111614] border border-[#778568]/30 p-3.5">
                        {activeDebriefField.summaryText}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                        PROPOSED NEXT-DAY ROUTING
                      </div>
                      <p className="font-sans text-xs text-[#C38A42] bg-[#111614] border border-[#778568]/30 p-3">
                        {activeDebriefField.nextDayCalibration}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <label
                        htmlFor="illustrative-operator-note"
                        className="block font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]"
                      >
                        OPERATOR HUMAN-CHECK CALIBRATION NOTE (LOCAL ILLUSTRATIVE INPUT):
                      </label>
                      <input
                        id="illustrative-operator-note"
                        type="text"
                        value={illustrativeNoteDraft}
                        onChange={(e) =>
                          setIllustrativeNoteDraft(e.target.value)
                        }
                        className="w-full bg-[#111614] border border-[#778568]/50 focus:border-[#C38A42] px-3.5 py-2.5 font-mono text-xs text-[#E7E6D9] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================
            3.3 INTERACTIVE FLIGHT DECK CONFIGURATION & ARCHITECTURE DIAGRAM
        ==================================================================== */}
        <div className="bg-[#252F28]/40 border border-[#778568]/40 p-6 sm:p-8 lg:p-10 space-y-10">
          {/* Configuration Header & Indicator */}
          <div className="pb-6 border-b border-[#778568]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                INTERACTIVE SYSTEM CONFIGURATION · CONCEPTUAL ASSEMBLY
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                ASSEMBLE THE PROPOSED SYSTEM
              </h3>
              <p className="font-sans text-sm text-[#A9AA9D] max-w-2xl">
                Add or remove the three proposed modules below to inspect how context, evidence verification, and end-of-day debriefing connect around human judgement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Configuration Counter */}
              <div
                aria-live="polite"
                className="px-4 py-2.5 bg-[#111614] border border-[#C38A42]/60 font-mono text-xs tracking-[0.16em] text-[#E7E6D9]"
              >
                MODULES CONFIGURED:{' '}
                <span className="text-[#C38A42] font-semibold">
                  {configuredModules.length} / 3
                </span>
              </div>

              {configuredModules.length < 3 ? (
                <button
                  type="button"
                  onClick={configureAllModules}
                  className="min-h-[44px] px-4 py-2.5 bg-[#C38A42] text-[#111614] font-mono text-xs font-semibold tracking-[0.14em] hover:bg-[#d49b52] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
                >
                  CONFIGURE ALL 03
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetConfiguration}
                  className="min-h-[44px] px-4 py-2.5 bg-[#111614] border border-[#778568]/50 text-[#A9AA9D] hover:text-[#E7E6D9] font-mono text-xs tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  RESET CONFIGURATION
                </button>
              )}
            </div>
          </div>

          {/* Module Toggle Controls Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECT_WINGMAN_BLUEPRINT.modules.map((mod) => {
              const isConfigured = configuredModules.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  className={`p-4 border transition-colors flex flex-col justify-between gap-4 ${
                    isConfigured
                      ? 'bg-[#111614] border-[#C38A42]'
                      : 'bg-[#111614]/60 border-[#778568]/30'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
                      <span className="text-[#A9AA9D]">MODULE {mod.number}</span>
                      <span
                        className={
                          isConfigured ? 'text-[#C38A42]' : 'text-[#A9AA9D]'
                        }
                      >
                        STATUS: {isConfigured ? 'CONFIGURED' : 'STANDBY'}
                      </span>
                    </div>
                    <div className="font-serif text-xl text-[#E7E6D9]">
                      {mod.shortTitle}
                    </div>
                    <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                      {mod.architectureRole}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleModuleConfiguration(mod.id)}
                    className={`min-h-[44px] w-full py-2.5 px-3 font-mono text-xs tracking-[0.14em] border flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                      isConfigured
                        ? 'bg-[#252F28] border-[#C38A42] text-[#E7E6D9] hover:bg-[#111614]'
                        : 'bg-[#111614] border-[#778568]/50 text-[#C38A42] hover:border-[#C38A42]'
                    }`}
                  >
                    {isConfigured ? (
                      <>
                        <Minus className="w-3.5 h-3.5" />
                        <span>REMOVE MODULE</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>ADD TO FLIGHT DECK</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Assembled Status Banner when all 3 modules are selected */}
          {allThreeConfigured && (
            <div
              role="status"
              className="bg-[#111614] border-2 border-[#C38A42] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-[#C38A42] tracking-[0.18em] font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>PROPOSED FLIGHT DECK ASSEMBLED</span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#E7E6D9]/90">
                  All three conceptual modules are linked in the blueprint diagram below. This is an interactive architectural representation—it does not activate software, deploy an AI agent, or connect to external services.
                </p>
              </div>
              <div className="font-mono text-[10px] text-[#C38A42] border border-[#C38A42]/50 px-3 py-1.5 tracking-[0.16em] shrink-0 self-start md:self-center">
                CONCEPTUAL BLUEPRINT COMPLETE
              </div>
            </div>
          )}

          {/* Conceptual System Architecture Diagram */}
          <div className="bg-[#111614] border border-[#778568]/35 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#778568]/25">
              <div>
                <div className="font-mono text-xs text-[#C38A42] tracking-[0.18em] font-semibold">
                  CONCEPTUAL SYSTEM ARCHITECTURE
                </div>
                <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em] mt-0.5">
                  PROPOSED WORKFLOW · HUMAN-VERIFIED · NOT DEPLOYED
                </div>
              </div>
              <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                {configuredModules.length === 0
                  ? 'SELECT MODULES ABOVE TO ILLUMINATE PATHWAYS'
                  : `${configuredModules.length} OF 3 SYSTEM NODES ACTIVE IN DIAGRAM`}
              </div>
            </div>

            {/* Connected Systems-Flow Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 8 Columns: Vertical / Connected 3-Stage Pipeline */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
                {/* Node 1: PRE-FLIGHT BRIEFING */}
                {(() => {
                  const m1Active = configuredModules.includes('module-01');
                  const m2Active = configuredModules.includes('module-02');
                  const m3Active = configuredModules.includes('module-03');

                  return (
                    <>
                      <div
                        className={`p-4 sm:p-5 border transition-colors ${
                          m1Active
                            ? 'bg-[#252F28]/60 border-[#C38A42]'
                            : 'bg-[#111614] border-[#778568]/30 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] mb-1">
                          <span className="text-[#C38A42]">
                            STAGE 01 · CONTEXT INGESTION
                          </span>
                          <span
                            className={
                              m1Active ? 'text-[#C38A42]' : 'text-[#A9AA9D]'
                            }
                          >
                            {m1Active ? '● CONFIGURED' : '○ NOT CONFIGURED'}
                          </span>
                        </div>
                        <div className="font-serif text-xl sm:text-2xl text-[#E7E6D9]">
                          PRE-FLIGHT BRIEFING
                        </div>
                        <p className="font-sans text-xs text-[#A9AA9D] mt-1">
                          Context entering the system: open tasks, pending follow-ups, and active reading notes consolidated into a single daily brief.
                        </p>
                      </div>

                      {/* Flow Connector 1 -> 2 */}
                      <div className="flex items-center justify-center py-0.5">
                        <div
                          className={`flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] px-3 py-1 border ${
                            m1Active && m2Active
                              ? 'border-[#C38A42]/60 text-[#C38A42] bg-[#252F28]/40'
                              : 'border-[#778568]/25 text-[#A9AA9D]'
                          }`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                          <span>CONTEXT PASSED TO EVIDENCE LEDGER</span>
                        </div>
                      </div>

                      {/* Node 2: INSTRUMENT CROSS-CHECK */}
                      <div
                        className={`p-4 sm:p-5 border transition-colors ${
                          m2Active
                            ? 'bg-[#252F28]/60 border-[#C38A42]'
                            : 'bg-[#111614] border-[#778568]/30 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] mb-1">
                          <span className="text-[#C38A42]">
                            STAGE 02 · CLAIM VERIFICATION
                          </span>
                          <span
                            className={
                              m2Active ? 'text-[#C38A42]' : 'text-[#A9AA9D]'
                            }
                          >
                            {m2Active ? '● CONFIGURED' : '○ NOT CONFIGURED'}
                          </span>
                        </div>
                        <div className="font-serif text-xl sm:text-2xl text-[#E7E6D9]">
                          INSTRUMENT CROSS-CHECK
                        </div>
                        <p className="font-sans text-xs text-[#A9AA9D] mt-1">
                          Information checked against evidence: strategic claims separated into evidence-backed facts, untested assumptions, and research gaps.
                        </p>
                      </div>

                      {/* Flow Connector 2 -> 3 */}
                      <div className="flex items-center justify-center py-0.5">
                        <div
                          className={`flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] px-3 py-1 border ${
                            m2Active && m3Active
                              ? 'border-[#C38A42]/60 text-[#C38A42] bg-[#252F28]/40'
                              : 'border-[#778568]/25 text-[#A9AA9D]'
                          }`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                          <span>VERIFIED WORKSTREAMS LOGGED AT EOD</span>
                        </div>
                      </div>

                      {/* Node 3: POST-FLIGHT DEBRIEF */}
                      <div
                        className={`p-4 sm:p-5 border transition-colors ${
                          m3Active
                            ? 'bg-[#252F28]/60 border-[#C38A42]'
                            : 'bg-[#111614] border-[#778568]/30 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] mb-1">
                          <span className="text-[#C38A42]">
                            STAGE 03 · EXECUTION CAPTURE
                          </span>
                          <span
                            className={
                              m3Active ? 'text-[#C38A42]' : 'text-[#A9AA9D]'
                            }
                          >
                            {m3Active ? '● CONFIGURED' : '○ NOT CONFIGURED'}
                          </span>
                        </div>
                        <div className="font-serif text-xl sm:text-2xl text-[#E7E6D9]">
                          POST-FLIGHT DEBRIEF
                        </div>
                        <p className="font-sans text-xs text-[#A9AA9D] mt-1">
                          Execution captured for future action: shipped work, active blockers, and next-day priorities structured for tomorrow&apos;s pre-flight brief.
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Right 5 Columns: Central Human Decision-Maker Governance Hub */}
              <div className="lg:col-span-5 bg-[#252F28]/45 border border-[#C38A42]/60 p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>CENTRAL AUTHORITY · HUMAN-IN-THE-LOOP</span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                    HUMAN DECISION-MAKER
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[#E7E6D9]/90 leading-relaxed">
                    Every stage of the proposed Project Wingman architecture terminates in human judgement. The system structures context and flags unverified claims, but never makes autonomous strategic commitments.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#778568]/30">
                  <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                    HUMAN VERIFICATION GATES ACROSS MODULES:
                  </div>

                  <div
                    className={`p-3 border font-mono text-xs ${
                      configuredModules.includes('module-01')
                        ? 'bg-[#111614] border-[#C38A42]/60 text-[#E7E6D9]'
                        : 'bg-[#111614]/50 border-[#778568]/25 text-[#A9AA9D]'
                    }`}
                  >
                    <span className="text-[#C38A42] mr-1.5">GATE 01:</span>
                    Approve daily priority order & discard stale context
                  </div>

                  <div
                    className={`p-3 border font-mono text-xs ${
                      configuredModules.includes('module-02')
                        ? 'bg-[#111614] border-[#C38A42]/60 text-[#E7E6D9]'
                        : 'bg-[#111614]/50 border-[#778568]/25 text-[#A9AA9D]'
                    }`}
                  >
                    <span className="text-[#C38A42] mr-1.5">GATE 02:</span>
                    Inspect source reliability & qualify unverified assumptions
                  </div>

                  <div
                    className={`p-3 border font-mono text-xs ${
                      configuredModules.includes('module-03')
                        ? 'bg-[#111614] border-[#C38A42]/60 text-[#E7E6D9]'
                        : 'bg-[#111614]/50 border-[#778568]/25 text-[#A9AA9D]'
                    }`}
                  >
                    <span className="text-[#C38A42] mr-1.5">GATE 03:</span>
                    Review end-of-day log & lock tomorrow&apos;s action list
                  </div>
                </div>

                <div className="pt-3 border-t border-[#778568]/30 flex items-center justify-between font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
                  <span>PROPOSED WORKFLOW · HUMAN-VERIFIED</span>
                  <span>NOT DEPLOYED</span>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              3.4 THE FLIGHT DECK BUILD ($3,000 EDITORIAL SECTION)
          ================================================================== */}
          <div className="relative bg-[#111614] border border-[#C38A42]/55 p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Subtle Aviation Coordinate Grid Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #778568 1px, transparent 1px), linear-gradient(to bottom, #778568 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div className="relative z-10 space-y-8 sm:space-y-10">
              {/* Top Kicker & Dual Status Disclosures */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#778568]/30">
                <div className="font-mono text-xs text-[#C38A42] tracking-[0.2em] font-semibold">
                  {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.sectionKicker}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#252F28]/70 border border-[#C38A42]/65 font-mono text-[10px] sm:text-[11px] text-[#C38A42] tracking-[0.15em]">
                    <span className="w-1.5 h-1.5 bg-[#C38A42] inline-block" />
                    <span>
                      {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.fundsDisclosure}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#111614] border border-[#778568]/45 font-mono text-[10px] sm:text-[11px] text-[#A9AA9D] tracking-[0.15em]">
                    <span>
                      {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.conceptDisclosure}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Visual Anchor: $3,000 + HOW I'D PUT IT TO WORK. + Lead Editorial Copy */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div className="lg:col-span-5 space-y-2">
                  <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.18em]">
                    PROPOSED RESOURCE ANCHOR
                  </div>
                  <div className="font-serif text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] text-[#C38A42] tracking-tight tabular-nums">
                    {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.mainHeadline}
                  </div>
                  <h3 className="font-serif italic text-2xl sm:text-3xl text-[#E7E6D9] pt-1">
                    {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.supportingHeadline}
                  </h3>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#778568]/30 lg:pl-10">
                  <p className="font-sans text-base sm:text-[17px] text-[#E7E6D9]/90 leading-[1.75] max-w-[60ch]">
                    {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.copy}
                  </p>
                </div>
              </div>

              {/* Three Editorial Pillars (01, 02, 03) */}
              <div className="pt-6 border-t border-[#778568]/30 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {PROJECT_WINGMAN_BLUEPRINT.flightDeckBuild.sections.map(
                  (pillar) => (
                    <div
                      key={pillar.code}
                      className="bg-[#252F28]/35 border border-[#778568]/35 p-5 sm:p-6 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] pb-2.5 border-b border-[#778568]/25">
                          <span className="text-[#C38A42]">
                            STAGE {pillar.code}
                          </span>
                          <span className="text-[#A9AA9D]">
                            PROPOSED ALLOCATION PILLAR
                          </span>
                        </div>
                        <h4 className="font-serif text-xl sm:text-2xl text-[#E7E6D9] leading-snug">
                          {pillar.title}
                        </h4>
                        <p className="font-sans text-sm text-[#A9AA9D] leading-[1.7]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
