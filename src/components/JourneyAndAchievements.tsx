import React from 'react';
import { ACHIEVEMENTS, JOURNEY_MILESTONES } from '../data/portfolioData';
import { ScrollReveal } from './ui/MotionPrimitives';

const JourneyAndAchievements: React.FC = () => {
  return (
    <section id="journey" className="bg-stone text-ink-light py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Professional Journey */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <span className="type-label text-ink-lightMuted block mb-4">
                05 / Professional Journey
              </span>
              <h2 className="type-section font-semibold text-ink-light mb-12">
                Selected Milestones
              </h2>
            </ScrollReveal>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <ScrollReveal key={milestone.title} delayMs={idx * 40}>
                  <div className="py-6 grid gap-2 sm:grid-cols-12 sm:gap-6">
                    <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.1em] text-accent pt-1">
                      {milestone.label}
                    </span>
                    <div className="sm:col-span-8">
                      <h3 className="font-display text-lg font-semibold text-ink-light mb-1.5">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-ink-lightMuted leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <span className="type-label text-ink-lightMuted block mb-4">
                06 / Recognition
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-light mb-12">
                Verified Achievements
              </h2>
            </ScrollReveal>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((item, idx) => (
                <ScrollReveal key={item.title} delayMs={idx * 50}>
                  <div className="rounded-panel bg-white border border-black/[0.08] p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent block mb-2">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink-light mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-lightMuted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyAndAchievements;

