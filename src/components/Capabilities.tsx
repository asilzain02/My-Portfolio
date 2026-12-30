import React from 'react';
import { CAPABILITIES, TECHNICAL_ARSENAL } from '../data/portfolioData';
import { ScrollReveal } from './ui/MotionPrimitives';

const Capabilities: React.FC = () => {
  return (
    <section id="capabilities" className="bg-obsidian text-ink-dark py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
            <div>
              <span className="type-label text-accent-soft block mb-4">
                03 / Capabilities
              </span>
              <h2 className="type-section font-semibold text-ink-dark">
                Engineering Depth
              </h2>
            </div>
            <p className="text-base sm:text-lg text-ink-muted max-w-md leading-relaxed">
              Practical product engineering across backend architecture, full-stack
              delivery, AI integration, and system design.
            </p>
          </div>
        </ScrollReveal>

        {/* Capabilities Grid */}
        <div className="mt-14 grid gap-px bg-white/[0.08] border border-white/[0.08] rounded-panel overflow-hidden md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <ScrollReveal key={cap.index} delayMs={(idx % 3) * 50}>
              <div className="h-full bg-surface p-8 hover:bg-elevated transition-colors duration-300 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs text-accent-soft block mb-4">
                    {cap.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink-dark mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                <p className="font-mono text-[11px] text-white/45 pt-4 border-t border-white/[0.06]">
                  {cap.stack}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Technical Arsenal Matrix (no fake proficiency bars) */}
        <div className="mt-24">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
              <div>
                <span className="type-label text-accent-soft block mb-3">
                  04 / Technical Arsenal
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ink-dark">
                  Stack &amp; Tooling
                </h3>
              </div>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-white/[0.08]">
            {TECHNICAL_ARSENAL.map((row) => (
              <div
                key={row.group}
                className="py-6 grid gap-4 md:grid-cols-12 md:items-center"
              >
                <span className="md:col-span-3 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {row.group}
                </span>
                <div className="md:col-span-9 flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-ink-dark/90 hover:border-accent-soft/40 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;

