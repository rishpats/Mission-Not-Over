import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Copy,
  Download,
  RotateCcw,
  FileCheck,
  AlertTriangle,
  Compass,
  Layers,
  Check,
} from 'lucide-react';
import {
  MISSION_SIMULATION_DATA,
  MissionScenarioData,
  MissionOptionCode,
  buildScenarioDebriefSynthesis,
  formatMissionDebriefText,
} from '../data/missionControlData';

type SimulationViewMode = 'selection' | 'active-phase' | 'debrief';

interface PhaseSelections {
  1: MissionOptionCode | null;
  2: MissionOptionCode | null;
  3: MissionOptionCode | null;
}

export function Challenge48Hour() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<
    MissionScenarioData['id'] | null
  >(null);
  const [viewMode, setViewMode] = useState<SimulationViewMode>('selection');
  const [currentPhaseNumber, setCurrentPhaseNumber] = useState<1 | 2 | 3>(1);
  const [selections, setSelections] = useState<PhaseSelections>({
    1: null,
    2: null,
    3: null,
  });
  const [confirmedPhases, setConfirmedPhases] = useState<{
    1: boolean;
    2: boolean;
    3: boolean;
  }>({
    1: false,
    2: false,
    3: false,
  });
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const activeScenario =
    MISSION_SIMULATION_DATA.scenarios.find(
      (s) => s.id === selectedScenarioId
    ) || null;

  const handleSelectScenario = (scenarioId: MissionScenarioData['id']) => {
    setSelectedScenarioId(scenarioId);
    setCurrentPhaseNumber(1);
    setSelections({ 1: null, 2: null, 3: null });
    setConfirmedPhases({ 1: false, 2: false, 3: false });
    setCopyStatus('idle');
    setViewMode('active-phase');
  };

  const handleChooseAnotherMission = () => {
    setSelectedScenarioId(null);
    setCurrentPhaseNumber(1);
    setSelections({ 1: null, 2: null, 3: null });
    setConfirmedPhases({ 1: false, 2: false, 3: false });
    setCopyStatus('idle');
    setViewMode('selection');
  };

  const handleSelectOption = (
    phaseNum: 1 | 2 | 3,
    optionCode: MissionOptionCode
  ) => {
    setSelections((prev) => ({
      ...prev,
      [phaseNum]: optionCode,
    }));
  };

  const handleConfirmDecision = () => {
    if (!selections[currentPhaseNumber]) return;

    setConfirmedPhases((prev) => ({
      ...prev,
      [currentPhaseNumber]: true,
    }));

    if (currentPhaseNumber === 1) {
      setCurrentPhaseNumber(2);
    } else if (currentPhaseNumber === 2) {
      setCurrentPhaseNumber(3);
    } else {
      setViewMode('debrief');
    }
  };

  const handleNavigateToPhase = (targetPhase: 1 | 2 | 3) => {
    // Allow moving backwards freely or moving to any phase where prior phases have selections
    if (targetPhase === 1) {
      setCurrentPhaseNumber(1);
      setViewMode('active-phase');
    } else if (targetPhase === 2 && selections[1]) {
      setCurrentPhaseNumber(2);
      setViewMode('active-phase');
    } else if (targetPhase === 3 && selections[1] && selections[2]) {
      setCurrentPhaseNumber(3);
      setViewMode('active-phase');
    }
  };

  const handleReviewDecisions = () => {
    setCurrentPhaseNumber(1);
    setViewMode('active-phase');
  };

  const handleCopyMissionReport = async (reportText: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(reportText);
        setCopyStatus('copied');
        window.setTimeout(() => setCopyStatus('idle'), 3000);
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textArea = document.createElement('textarea');
      textArea.value = reportText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (!succeeded) {
        throw new Error('execCommand copy returned false');
      }
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      window.setTimeout(() => setCopyStatus('idle'), 4000);
    }
  };

  const handleDownloadDebrief = (
    scenario: MissionScenarioData,
    reportText: string
  ) => {
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mission-debrief-${scenario.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      {/* =====================================================================
          4.1 SIMULATION OPENING HEADER & MISSION SELECTION SCREEN
      ====================================================================== */}
      <div className="bg-[#252F28]/45 border border-[#778568]/40 p-4 sm:p-8 lg:p-10 space-y-8">
        <div className="pb-6 border-b border-[#778568]/30 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
              {MISSION_SIMULATION_DATA.chapterMetadata}
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E7E6D9] leading-tight">
              {MISSION_SIMULATION_DATA.supportingTitle}
            </h3>
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#111614] border border-[#C38A42]/70 font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                <span className="w-2 h-2 bg-[#C38A42] inline-block" />
                <span>{MISSION_SIMULATION_DATA.staticSimulationBadge}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#111614] border border-[#778568]/35 p-5 sm:p-6 space-y-3">
            <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.16em]">
              OPERATIONAL BRIEFING · 48-HOUR PLANNING FRAMEWORK
            </div>
            {MISSION_SIMULATION_DATA.introParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={`font-sans leading-relaxed ${
                  idx === 0
                    ? 'text-base font-semibold text-[#E7E6D9]'
                    : 'text-sm text-[#A9AA9D]'
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Mission Selector Cards */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
              SELECT AN OPERATIONAL MISSION TO BEGIN THE 3-STAGE DECISION ENGINE
            </div>
            {activeScenario && (
              <button
                type="button"
                onClick={handleChooseAnotherMission}
                className="min-h-[42px] inline-flex items-center gap-1.5 font-mono text-xs text-[#A9AA9D] hover:text-[#C38A42] transition-colors cursor-pointer self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET / CHANGE MISSION</span>
              </button>
            )}
          </div>

          <div
            role="region"
            aria-label="Selectable 48-Hour Operational Missions"
            className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          >
            {MISSION_SIMULATION_DATA.scenarios.map((scenario) => {
              const isSelected = activeScenario?.id === scenario.id;
              return (
                <div
                  key={scenario.id}
                  className={`flex flex-col justify-between p-5 sm:p-6 border transition-colors ${
                    isSelected
                      ? 'bg-[#111614] border-[#C38A42] shadow-lg'
                      : 'bg-[#111614]/80 border-[#778568]/35 hover:border-[#778568]/70'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#778568]/25 font-mono text-[10px] tracking-[0.14em]">
                      <span className="text-[#C38A42]">{scenario.code}</span>
                      <span className="text-[#A9AA9D]">3 STAGES · 48 HRS</span>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-1">
                        {scenario.domainTag}
                      </div>
                      <h4 className="font-serif text-2xl text-[#E7E6D9] leading-snug">
                        {scenario.fullTitle}
                      </h4>
                    </div>

                    <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                      {scenario.supportingDescription}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#778568]/25">
                    <button
                      type="button"
                      onClick={() => handleSelectScenario(scenario.id)}
                      className={`min-h-[46px] w-full py-3 px-4 font-mono text-xs tracking-[0.16em] flex items-center justify-between border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                        isSelected
                          ? 'bg-[#C38A42] border-[#C38A42] text-[#111614] font-semibold'
                          : 'bg-[#252F28]/60 border-[#778568]/50 text-[#E7E6D9] hover:border-[#C38A42] hover:text-[#C38A42]'
                      }`}
                    >
                      <span>
                        {isSelected
                          ? 'MISSION ACTIVE · RESTART BRIEF'
                          : 'SELECT MISSION BRIEF'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          PART 5 & PART 6 — ACTIVE SCENARIO BRIEFING & 3-STAGE DECISION ENGINE
      ====================================================================== */}
      {activeScenario && viewMode === 'active-phase' && (
        <div
          aria-live="polite"
          className="bg-[#111614] border border-[#C38A42]/60 p-4 sm:p-8 lg:p-10 space-y-8 shadow-2xl"
        >
          {/* Scenario Briefing Header */}
          <div className="pb-6 border-b border-[#778568]/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#252F28]/70 border border-[#C38A42]/50 font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                <Compass className="w-3.5 h-3.5" />
                <span>{activeScenario.illustrativeLabel}</span>
              </div>

              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
                MISSION ID: {activeScenario.code} ·{' '}
                <span className="text-[#C38A42]">
                  DECISION 0{currentPhaseNumber} / 03
                </span>
              </div>
            </div>

            <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
              {activeScenario.fullTitle}
            </h4>

            <div className="bg-[#252F28]/35 border border-[#778568]/35 p-5 space-y-2.5">
              <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.16em]">
                MISSION SITUATION BRIEFING
              </div>
              {activeScenario.briefingParagraphs.map((para, index) => (
                <p
                  key={index}
                  className="font-sans text-sm sm:text-[15px] text-[#E7E6D9]/90 leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Aviation Mission Stage Progress Rail */}
          <div
            role="navigation"
            aria-label="Mission Decision Stages"
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {activeScenario.phases.map((phase) => {
              const isCurrent = phase.phaseNumber === currentPhaseNumber;
              const chosenCode = selections[phase.phaseNumber];
              const isUnlocked =
                phase.phaseNumber === 1 ||
                (phase.phaseNumber === 2 && selections[1] !== null) ||
                (phase.phaseNumber === 3 &&
                  selections[1] !== null &&
                  selections[2] !== null);

              return (
                <button
                  key={phase.phaseNumber}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => handleNavigateToPhase(phase.phaseNumber)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`text-left p-4 border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                    isCurrent
                      ? 'bg-[#252F28] border-[#C38A42] text-[#E7E6D9]'
                      : isUnlocked
                      ? 'bg-[#111614] border-[#778568]/40 text-[#E7E6D9] hover:border-[#C38A42]/60 cursor-pointer'
                      : 'bg-[#111614]/50 border-[#778568]/20 text-[#A9AA9D]/50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] mb-1">
                    <span className="text-[#C38A42]">{phase.decisionCode}</span>
                    <span>{phase.timeWindow}</span>
                  </div>
                  <div className="font-serif text-xl text-[#E7E6D9]">
                    PHASE 0{phase.phaseNumber} · {phase.phaseTitle}
                  </div>
                  <div className="font-mono text-[11px] mt-1.5 text-[#A9AA9D]">
                    {chosenCode
                      ? `SELECTED: OPTION ${chosenCode}`
                      : isCurrent
                      ? 'AWAITING SELECTION'
                      : 'LOCKED UNTIL PRIOR STAGE'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Decision Interface */}
          {(() => {
            const currentPhase =
              activeScenario.phases[currentPhaseNumber - 1];
            const selectedOptionCode = selections[currentPhaseNumber];
            const selectedOptionObj =
              currentPhase.options.find(
                (opt) => opt.code === selectedOptionCode
              ) || null;

            return (
              <div className="space-y-6 pt-2">
                {/* Phase Objective & Question */}
                <div className="bg-[#252F28]/45 border border-[#778568]/35 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                      {currentPhase.phaseCode} · {currentPhase.phaseTitle}
                    </div>
                    <h5 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                      {currentPhase.question}
                    </h5>
                    <p className="font-sans text-sm text-[#A9AA9D]">
                      Objective: {currentPhase.immediateObjective}
                    </p>
                  </div>

                  <div className="font-mono text-xs text-[#E7E6D9] bg-[#111614] border border-[#778568]/40 px-4 py-2.5 shrink-0 self-start lg:self-center">
                    {currentPhase.decisionCode}
                  </div>
                </div>

                {/* Three Selectable Options */}
                <div
                  role="radiogroup"
                  aria-label={currentPhase.question}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
                >
                  {currentPhase.options.map((option) => {
                    const isSelected = selectedOptionCode === option.code;

                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() =>
                          handleSelectOption(currentPhaseNumber, option.code)
                        }
                        className={`text-left p-6 border flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                          isSelected
                            ? 'bg-[#252F28]/80 border-2 border-[#C38A42] shadow-lg'
                            : 'bg-[#111614] border-[#778568]/35 hover:border-[#778568]/75'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between pb-3 border-b border-[#778568]/25 font-mono text-xs">
                            <span className="text-[#C38A42] tracking-[0.14em] font-semibold">
                              OPTION {option.code}
                            </span>
                            <span
                              className={`text-[10px] px-2 py-0.5 border tracking-[0.12em] ${
                                isSelected
                                  ? 'border-[#C38A42] bg-[#C38A42] text-[#111614] font-semibold'
                                  : 'border-[#778568]/40 text-[#A9AA9D]'
                              }`}
                            >
                              {isSelected ? 'SELECTED' : 'SELECT APPROACH'}
                            </span>
                          </div>

                          <h6 className="font-serif text-2xl text-[#E7E6D9] leading-snug">
                            {option.title}
                          </h6>

                          <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                            {option.explanation}
                          </p>
                        </div>

                        <div className="space-y-3 pt-5 mt-5 border-t border-[#778568]/25">
                          <div className="bg-[#111614] border border-[#778568]/30 p-3 space-y-1">
                            <div className="font-mono text-[10px] text-[#778568] tracking-[0.14em]">
                              LIKELY ADVANTAGE
                            </div>
                            <p className="font-sans text-xs text-[#E7E6D9]/90 leading-relaxed">
                              {option.advantage}
                            </p>
                          </div>

                          <div
                            className={`p-3 border space-y-1 ${
                              isSelected
                                ? 'bg-[#111614] border-[#C38A42]/60'
                                : 'bg-[#111614]/70 border-[#778568]/25'
                            }`}
                          >
                            <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
                              TRADE-OFF OR RISK
                            </div>
                            <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                              {option.tradeOff}
                            </p>
                          </div>

                          {/* Phase 03 Deliverable Details */}
                          {option.deliverableDetails && (
                            <div className="bg-[#111614] border border-[#778568]/30 p-3.5 space-y-2 text-xs">
                              <div>
                                <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.12em]">
                                  WHAT THE DELIVERABLE CONTAINS:
                                </span>
                                <span className="text-[#E7E6D9]/90">
                                  {option.deliverableDetails.contains}
                                </span>
                              </div>
                              <div>
                                <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.12em]">
                                  WHO SHOULD USE IT:
                                </span>
                                <span className="text-[#E7E6D9]/90">
                                  {option.deliverableDetails.intendedUser}
                                </span>
                              </div>
                              <div>
                                <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.12em]">
                                  WHAT REMAINS UNCERTAIN:
                                </span>
                                <span className="text-[#A9AA9D]">
                                  {option.deliverableDetails.remainsUncertain}
                                </span>
                              </div>
                              <div>
                                <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.12em]">
                                  IMMEDIATE NEXT STEP:
                                </span>
                                <span className="text-[#E7E6D9]">
                                  {option.deliverableDetails.nextStep}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Option Trade-Off Highlight & Confirmation Bar */}
                <div className="bg-[#252F28]/60 border border-[#C38A42]/50 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  {selectedOptionObj ? (
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex items-center gap-2 font-mono text-xs text-[#C38A42] tracking-[0.14em]">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>
                          SELECTED: {selectedOptionObj.title} · TRADE-OFF EVALUATION
                        </span>
                      </div>
                      <p className="font-sans text-sm text-[#E7E6D9]">
                        <span className="text-[#A9AA9D]">Advantage: </span>
                        {selectedOptionObj.advantage}{' '}
                        <span className="text-[#C38A42]">Trade-off: </span>
                        {selectedOptionObj.tradeOff}
                      </p>
                    </div>
                  ) : (
                    <div className="font-mono text-xs text-[#A9AA9D] tracking-[0.14em]">
                      SELECT ONE OF THE THREE APPROACHES ABOVE TO EVALUATE ITS TRADE-OFF AND CONFIRM YOUR DECISION.
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto shrink-0">
                    {currentPhaseNumber > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          handleNavigateToPhase(
                            (currentPhaseNumber - 1) as 1 | 2
                          )
                        }
                        className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-3 bg-[#111614] border border-[#778568]/50 font-mono text-xs text-[#E7E6D9] hover:border-[#C38A42] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>PREVIOUS STAGE</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={!selectedOptionObj}
                      onClick={handleConfirmDecision}
                      className={`min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3 font-mono text-xs tracking-[0.16em] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#E7E6D9] ${
                        selectedOptionObj
                          ? 'bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] cursor-pointer'
                          : 'bg-[#252F28] text-[#A9AA9D]/50 border border-[#778568]/30 cursor-not-allowed'
                      }`}
                    >
                      <span>CONFIRM DECISION</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* =====================================================================
          PART 7 — THE MISSION DEBRIEF EXPERIENCE
      ====================================================================== */}
      {activeScenario &&
        viewMode === 'debrief' &&
        selections[1] &&
        selections[2] &&
        selections[3] &&
        (() => {
          const p1Choice =
            activeScenario.phases[0].options.find(
              (o) => o.code === selections[1]
            ) || activeScenario.phases[0].options[0];
          const p2Choice =
            activeScenario.phases[1].options.find(
              (o) => o.code === selections[2]
            ) || activeScenario.phases[1].options[0];
          const p3Choice =
            activeScenario.phases[2].options.find(
              (o) => o.code === selections[3]
            ) || activeScenario.phases[2].options[0];

          const synthesis = buildScenarioDebriefSynthesis(
            activeScenario,
            p1Choice,
            p2Choice,
            p3Choice
          );
          const formattedReportText = formatMissionDebriefText(
            activeScenario,
            p1Choice,
            p2Choice,
            p3Choice
          );

          return (
            <div
              aria-live="polite"
              className="bg-[#111614] border-2 border-[#C38A42] p-4 sm:p-8 lg:p-10 space-y-10 shadow-2xl"
            >
              {/* Debrief Header & Stamp */}
              <div className="pb-6 border-b border-[#778568]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em]">
                    <span className="text-[#C38A42]">
                      {activeScenario.code} · ROUTE {synthesis.routeCode}
                    </span>
                    <span className="text-[#778568]">·</span>
                    <span className="text-[#A9AA9D]">
                      {activeScenario.illustrativeLabel}
                    </span>
                  </div>
                  <h4 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E7E6D9]">
                    MISSION DEBRIEF FILED
                  </h4>
                  <p className="font-mono text-xs sm:text-sm text-[#C38A42] tracking-[0.18em]">
                    YOUR 48-HOUR EXECUTION REPORT · {activeScenario.title}
                  </p>
                </div>

                {/* Simulation Complete Stamp */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#252F28] border-2 border-[#C38A42] font-mono text-xs text-[#C38A42] tracking-[0.18em] font-semibold self-start lg:self-center">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>SIMULATION COMPLETE</span>
                </div>
              </div>

              {/* Three Completed Stages Summary Cards (01, 02, 03) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 01 — INITIAL DIAGNOSIS */}
                <div className="bg-[#252F28]/40 border border-[#778568]/40 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2.5 border-b border-[#778568]/30">
                      <span>01 — INITIAL DIAGNOSIS</span>
                      <span>HOURS 00–12</span>
                    </div>
                    <h5 className="font-serif text-2xl text-[#E7E6D9]">
                      {p1Choice.title}
                    </h5>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {p1Choice.explanation}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#778568]/25 text-xs">
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        WHY IT MATTERS:
                      </span>
                      <span className="text-[#A9AA9D]">
                        {p1Choice.whyItMatters}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        STAGE TRADE-OFF:
                      </span>
                      <span className="text-[#E7E6D9]/90">
                        {p1Choice.tradeOff}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 02 — BUILD APPROACH */}
                <div className="bg-[#252F28]/40 border border-[#778568]/40 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2.5 border-b border-[#778568]/30">
                      <span>02 — BUILD APPROACH</span>
                      <span>HOURS 12–36</span>
                    </div>
                    <h5 className="font-serif text-2xl text-[#E7E6D9]">
                      {p2Choice.title}
                    </h5>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {p2Choice.explanation}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#778568]/25 text-xs">
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        WHY IT MATTERS:
                      </span>
                      <span className="text-[#A9AA9D]">
                        {p2Choice.whyItMatters}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        EXECUTION TRADE-OFF:
                      </span>
                      <span className="text-[#E7E6D9]/90">
                        {p2Choice.tradeOff}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 03 — FINAL HANDOFF */}
                <div className="bg-[#252F28]/40 border border-[#C38A42]/50 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#C38A42] tracking-[0.16em] pb-2.5 border-b border-[#778568]/30">
                      <span>03 — FINAL HANDOFF</span>
                      <span>HOURS 36–48</span>
                    </div>
                    <h5 className="font-serif text-2xl text-[#E7E6D9]">
                      {p3Choice.title}
                    </h5>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {p3Choice.deliverableDetails?.contains ||
                        p3Choice.explanation}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#778568]/25 text-xs">
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        INTENDED USER:
                      </span>
                      <span className="text-[#E7E6D9]">
                        {p3Choice.deliverableDetails?.intendedUser}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#C38A42] block tracking-[0.14em]">
                        WHAT REMAINS UNCERTAIN:
                      </span>
                      <span className="text-[#A9AA9D]">
                        {synthesis.whatRemainsToValidate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 04 — DECISION TRADE-OFFS & SCENARIO-SPECIFIC SYNTHESIS + 05 — NEXT ACTION */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-[#252F28]/35 border border-[#778568]/35 p-6 space-y-4">
                  <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                    04 — DECISION TRADE-OFFS & HOW YOUR CHOICES CONNECT
                  </div>

                  <div className="space-y-3 font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                    <p>
                      <strong className="text-[#E7E6D9] font-semibold">
                        Initial Problem Framing:{' '}
                      </strong>
                      {synthesis.initialProblemFraming}
                    </p>
                    <p>
                      <strong className="text-[#E7E6D9] font-semibold">
                        Diagnostic &amp; Execution Connection:{' '}
                      </strong>
                      {synthesis.connectionSummary}{' '}
                      {synthesis.executionSystemAnalysis}
                    </p>
                    <p className="text-[#A9AA9D]">
                      <strong className="text-[#C38A42] font-semibold">
                        Cumulative Trade-Off Profile:{' '}
                      </strong>
                      {synthesis.primaryTradeOffSummary}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#252F28]/55 border border-[#C38A42]/60 p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                      05 — NEXT ACTION
                    </div>
                    <h5 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                      Immediate Post-48-Hour Follow-Up
                    </h5>
                    <p className="font-sans text-sm sm:text-base text-[#E7E6D9] leading-relaxed">
                      {synthesis.firstFollowUpAction}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#778568]/30 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                      VALIDATION REQUIREMENT
                    </div>
                    <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                      {synthesis.whatRemainsToValidate}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scenario 03 Original Target Sequence Reference (kept visible per instructions) */}
              {activeScenario.referenceTargetSequence && (
                <div className="bg-[#252F28]/30 border border-[#778568]/35 p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#778568]/25">
                    <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                      REFERENCE BENCHMARK · ORIGINAL 48-HOUR OPERATIONS TARGET SEQUENCE
                    </div>
                    <span className="font-mono text-[10px] text-[#A9AA9D]">
                      BASELINE COMPARISON
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {activeScenario.referenceTargetSequence.map((item) => (
                      <div
                        key={item.window}
                        className="bg-[#111614] border border-[#778568]/30 p-4 space-y-1.5"
                      >
                        <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                          {item.window} · {item.stage}
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-[#E7E6D9]/90 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Working Debrief Action Controls */}
              <div className="pt-6 border-t border-[#778568]/35 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyMissionReport(formattedReportText)
                    }
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 bg-[#C38A42] text-[#111614] font-mono text-xs font-semibold tracking-[0.14em] hover:bg-[#d49b52] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>MISSION REPORT COPIED</span>
                      </>
                    ) : copyStatus === 'error' ? (
                      <>
                        <AlertTriangle className="w-4 h-4" />
                        <span>COPY BLOCKED · USE DOWNLOAD DEBRIEF</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>COPY MISSION REPORT</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadDebrief(
                        activeScenario,
                        formattedReportText
                      )
                    }
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 bg-[#252F28] border border-[#C38A42]/60 text-[#E7E6D9] hover:border-[#C38A42] hover:text-[#C38A42] font-mono text-xs tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD DEBRIEF</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReviewDecisions}
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-3 bg-[#111614] border border-[#778568]/50 text-[#E7E6D9] hover:border-[#C38A42] font-mono text-xs tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <FileCheck className="w-4 h-4 text-[#C38A42]" />
                    <span>REVIEW DECISIONS</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleChooseAnotherMission}
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-3 bg-[#111614] border border-[#778568]/50 text-[#A9AA9D] hover:text-[#E7E6D9] hover:border-[#C38A42] font-mono text-xs tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>CHOOSE ANOTHER MISSION</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
