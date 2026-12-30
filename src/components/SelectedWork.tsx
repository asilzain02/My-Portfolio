import React, { useState } from 'react';
import { ArrowUpRight, Layers, ChevronDown } from 'lucide-react';
import { PortfolioProject, PROJECTS } from '../data/portfolioData';
import { PROJECT_ASSETS } from '../data/projectAssets';
import { ScrollReveal, SkeletonImage, handleOriginMove } from './ui/MotionPrimitives';

interface SelectedWorkProps {
  onOpenCaseStudy: (project: PortfolioProject) => void;
}

const SelectedWork: React.FC<SelectedWorkProps> = ({ onOpenCaseStudy }) => {
  const featured = PROJECTS.filter((project) => project.featured);
  const [expandedSlug, setExpandedSlug] = useState<string | null>('system-design-play');

  const toggleExploded = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section id="selected-work" className="relative bg-obsidian py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
            <div>
              <span className="type-label text-accent-soft block mb-4">01 / Selected Work</span>
              <h2 className="type-section font-semibold text-ink-dark">
                Flagship Products
              </h2>
            </div>
            <p className="text-base sm:text-lg text-ink-muted max-w-md leading-relaxed">
              Four primary projects spanning SaaS architecture, hyperlocal platforms,
              3D mobile game development, and integrated AI mobile applications.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32">
          {featured.map((project, idx) => {
            const asset = PROJECT_ASSETS[project.slug]?.coverImage;
            const isReversed = idx % 2 === 1;
            const isExploded = expandedSlug === project.slug;
            const indexLabel = `0${idx + 1}`;
            const isPortraitOrIcon = project.slug === 'drape' || project.slug === 'mall-smash';

            return (
              <ScrollReveal key={project.slug}>
                <article className="relative">
                  {/* Oversized Scene Number (Type in the Scene) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display font-bold text-white/[0.03] leading-none absolute -top-10 sm:-top-14 left-0"
                    style={{ fontSize: 'clamp(5rem, 12vw, 9.5rem)' }}
                  >
                    {indexLabel}
                  </div>

                  <div
                    className={`relative grid gap-10 lg:gap-14 lg:grid-cols-12 items-center ${
                      isReversed ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Visual Stage */}
                    <div className="lg:col-span-7 relative group">
                      {/* Ambient Light behind project visual */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 blur-2xl"
                        style={{
                          background:
                            idx % 2 === 0
                              ? 'radial-gradient(circle at 30% 40%, rgba(59,130,246,0.16), transparent 68%)'
                              : 'radial-gradient(circle at 70% 50%, rgba(148,163,184,0.12), transparent 68%)',
                        }}
                      />

                      <div
                        onClick={() => onOpenCaseStudy(project)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${project.title} case study`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenCaseStudy(project);
                          }
                        }}
                        className="relative cursor-pointer rounded-panel overflow-hidden border border-white/10 bg-surface shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
                      >
                        <SkeletonImage
                          src={asset?.src}
                          alt={asset?.alt || `${project.title} preview`}
                          aspectClass="aspect-[16/10]"
                          className={
                            isPortraitOrIcon
                              ? 'w-full h-full object-contain bg-[#0F1014] p-6 transition-transform duration-700 ease-cinematic group-hover:scale-[1.03]'
                              : 'w-full h-full object-cover object-top transition-transform duration-700 ease-cinematic group-hover:scale-[1.03]'
                          }
                          fallbackLabel={project.title}
                        />

                        {/* Selective Glass Metadata Overlay */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                          <span className="glass-panel rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-dark">
                            {project.role}
                          </span>
                          <span className="glass-panel rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-ink-muted">
                            {indexLabel} / 04
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Editorial Copy */}
                    <div className="lg:col-span-5 space-y-6">
                      <div>
                        <p className="type-label text-accent-soft mb-3">{project.type}</p>
                        <h3 className="type-project font-semibold text-ink-dark">
                          {project.title}
                        </h3>
                      </div>

                      <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                        {project.summary}
                      </p>

                      <ul className="space-y-2.5 border-l border-white/10 pl-4">
                        {project.highlights.map((item) => (
                          <li key={item} className="text-sm text-white/80 leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>

                      {project.note && (
                        <p className="text-xs font-mono text-white/45 leading-relaxed">
                          {project.note}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project)}
                          onMouseMove={handleOriginMove}
                          className="origin-glow toggle-squash inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-obsidian hover:bg-stone transition-colors"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight size={15} />
                        </button>

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseMove={handleOriginMove}
                            className="origin-glow toggle-squash inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-dark hover:border-white/35 transition-colors"
                          >
                            <span>Visit Live</span>
                            <ArrowUpRight size={15} />
                          </a>
                        )}

                        {project.explodedView && (
                          <button
                            type="button"
                            onClick={() => toggleExploded(project.slug)}
                            aria-expanded={isExploded}
                            className="toggle-squash inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-dark hover:border-white/35 transition-colors"
                          >
                            <Layers size={15} className="text-accent-soft" />
                            <span>{isExploded ? 'Hide Architecture' : 'Exploded View'}</span>
                            <ChevronDown
                              size={15}
                              className={`transition-transform duration-300 ${
                                isExploded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Exploded View Panel */}
                  {project.explodedView && isExploded && (
                    <div className="mt-10 rounded-panel border border-white/10 bg-surface/90 p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <span className="type-label text-accent-soft">
                          Exploded View — {project.explodedView.title}
                        </span>
                        <span className="type-label text-white/40">
                          {project.explodedView.layers.length} Layers
                        </span>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {project.explodedView.layers.map((layer) => (
                          <div
                            key={layer.index}
                            className="layer-card rounded-editorial border border-white/[0.08] bg-obsidian/70 p-5 hover:border-accent-soft/40 hover:-translate-y-1"
                          >
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-mono text-xs text-accent-soft">
                                L{layer.index}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/45">
                                {layer.tag}
                              </span>
                            </div>
                            <h4 className="font-display text-base font-semibold text-ink-dark mb-2">
                              {layer.name}
                            </h4>
                            <p className="text-xs text-ink-muted leading-relaxed">
                              {layer.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;

