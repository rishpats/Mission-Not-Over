import React, { useState } from 'react';
import { CHALLENGE_48_HOUR_SCENARIOS } from '../data/portfolioData';

/**
 * Static 48-Hour Challenge interactive feature with three business scenarios
 * and pre-written problem-solving responses. Zero external or paid AI APIs.
 */
export function Challenge48Hour() {
  const [selectedId, setSelectedId] = useState<string>(
    CHALLENGE_48_HOUR_SCENARIOS[0].id
  );

  const activeScenario =
    CHALLENGE_48_HOUR_SCENARIOS.find((s) => s.id === selectedId) ||
    CHALLENGE_48_HOUR_SCENARIOS[0];

  return (
    <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8">
      <div className="mb-6 pb-5 border-b border-[#778568]/25 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
            INTERACTIVE MODULE · STATIC 48-HOUR EXECUTION CHALLENGE
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
            How I Approach a 48-Hour Operational Brief
          </h3>
        </div>
        <p className="text-[11px] font-mono text-[#A9AA9D] tracking-wider">
          SELECT ONE OF THREE PRE-WRITTEN BUSINESS SCENARIOS
        </p>
      </div>

      {/* Scenario Selector Tabs */}
      <div
        role="tablist"
        aria-label="48-Hour Challenge Business Scenarios"
        className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6"
      >
        {CHALLENGE_48_HOUR_SCENARIOS.map((scenario) => {
          const isSelected = scenario.id === activeScenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${scenario.id}`}
              id={`tab-${scenario.id}`}
              onClick={() => setSelectedId(scenario.id)}
              className={`text-left p-4 border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                isSelected
                  ? 'bg-[#111614] border-[#C38A42] text-[#E7E6D9]'
                  : 'bg-[#111614]/50 border-[#778568]/30 text-[#A9AA9D] hover:text-[#E7E6D9] hover:border-[#778568]/60'
              }`}
            >
              <div className="font-mono text-[11px] text-[#C38A42] tracking-wider mb-1">
                {scenario.code}
              </div>
              <div className="font-sans font-semibold text-sm text-[#E7E6D9]">
                {scenario.domain}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Scenario Breakdown */}
      <div
        role="tabpanel"
        id={`panel-${activeScenario.id}`}
        aria-labelledby={`tab-${activeScenario.id}`}
        className="bg-[#111614] border border-[#778568]/30 p-5 sm:p-7 space-y-6"
      >
        <div>
          <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em] mb-1">
            {activeScenario.code} · {activeScenario.domain.toUpperCase()}
          </div>
          <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-2">
            {activeScenario.promptTitle}
          </h4>
          <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed max-w-3xl">
            {activeScenario.scenarioBrief}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-[#778568]/25">
          <div className="space-y-2">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-wider">
              HOURS 00–12 · DIAGNOSIS
            </div>
            <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
              {activeScenario.first12Hours}
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-wider">
              HOURS 12–36 · BUILD & SYNTHESIS
            </div>
            <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
              {activeScenario.hours12To36}
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-wider">
              HOURS 36–48 · VERIFIED HANDOFF
            </div>
            <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
              {activeScenario.final12HoursDeliverable}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#778568]/20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A9AA9D]">
          <span>OPERATING CONSTRAINT: {activeScenario.keyConstraintCheck}</span>
          <span>STATIC PRE-WRITTEN RESPONSE · NO EXTERNAL AI</span>
        </div>
      </div>
    </div>
  );
}
