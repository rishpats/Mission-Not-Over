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
 * Uses Instrument Serif for generous editorial headings, Manrope for lead descriptions,
 * and IBM Plex Mono for small technical labels.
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
      className="scroll-mt-24 py-20 sm:py-28 border-b border-[#778568]/30"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
        {/* Editorial Chapter Header */}
        <div className="mb-14 sm:mb-16 pb-8 border-b border-[#778568]/30 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.18em] mb-3">
              CHAPTER {index} {technicalAnnotation ? `· ${technicalAnnotation}` : ''}
            </div>
            <h2
              id={`${id}-heading`}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.04] text-[#E7E6D9] tracking-tight text-balance"
            >
              {title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg: flex lg:justify-end">
            <p className="font-sans text-sm sm:text-[15px] text-[#A9AA9D] max-w-md leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Section Content */}
        <div>{children}</div>
      </div>
    </section>
  );
}
