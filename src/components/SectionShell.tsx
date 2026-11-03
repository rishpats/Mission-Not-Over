import React from 'react';

interface SectionShellProps {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  technicalAnnotation?: string;
  children: React.ReactNode;
}

/**
 * Reusable section shell with scroll-mt-24 offset so the fixed top telemetry bar
 * never overlaps section headings when jumping via anchor links.
 */
export function SectionShell({
  id,
  index,
  title,
  subtitle,
  technicalAnnotation,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 py-16 sm:py-24 border-b border-[#778568]/30"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-[#778568]/25 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-[#C38A42] tracking-wider mb-2">
              SECTION {index} {technicalAnnotation ? `· ${technicalAnnotation}` : ''}
            </div>
            <h2
              id={`${id}-heading`}
              className="font-serif text-3xl sm:text-4xl text-[#E7E6D9] tracking-tight text-balance"
            >
              {index}. {title}
            </h2>
          </div>
          <p className="text-sm text-[#A9AA9D] max-w-md md:text-right leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Section Body */}
        <div>{children}</div>
      </div>
    </section>
  );
}
