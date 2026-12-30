import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { CATEGORIES, CategoryId, EXPLORATION_TOPICS, PortfolioProject, PROJECTS } from '../data/portfolioData';
import { PROJECT_ASSETS } from '../data/projectAssets';
import { ScrollReveal, SkeletonImage } from './ui/MotionPrimitives';

interface ProjectCategoriesProps {
  onOpenCaseStudy: (project: PortfolioProject) => void;
}

const ProjectCategories: React.FC<ProjectCategoriesProps> = ({ onOpenCaseStudy }) => {
  const [selected, setSelected] = useState<CategoryId>('all');
  const pillRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const updatePill = () => {
      const btn = btnRefs.current[selected];
      const pill = pillRef.current;
      if (!btn || !pill) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [selected]);

  const activeCategory = CATEGORIES.find((c) => c.id === selected);
  const visibleProjects =
    selected === 'all'
      ? PROJECTS
      : selected === 'exploration'
        ? []
        : PROJECTS.filter((p) => p.category === selected);

  return (
    <section id="archive" className="bg-stone text-ink-light py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10">
            <div>
              <span className="type-label text-ink-lightMuted block mb-4">
                02 / Project Index
              </span>
              <h2 className="type-section font-semibold text-ink-light">
                Four Focus Areas
              </h2>
            </div>
            <p className="text-base sm:text-lg text-ink-lightMuted max-w-md leading-relaxed">
              {activeCategory?.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Tap Pill Glide Filter */}
        <div className="mt-10 overflow-x-auto pb-2">
          <div
            role="tablist"
            aria-label="Project categories"
            className="relative inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 border border-black/[0.08] whitespace-nowrap"
          >
            <div
              ref={pillRef}
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-0 rounded-full bg-ink-light shadow-sm transition-all duration-300 ease-cinematic"
              style={{ width: 0, transform: 'translateX(0px)' }}
            />
            {CATEGORIES.map((category) => {
              const isActive = selected === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    btnRefs.current[category.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(category.id)}
                  className={`relative z-10 toggle-squash px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-lightMuted hover:text-ink-light'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {selected !== 'exploration' && (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => {
              const asset = PROJECT_ASSETS[project.slug]?.coverImage;
              const isPortraitOrIcon =
                project.slug === 'drape' || project.slug === 'mall-smash';
              return (
                <ScrollReveal key={project.slug} delayMs={(idx % 3) * 60}>
                  <article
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
                    className="group cursor-pointer h-full flex flex-col rounded-panel bg-white border border-black/[0.08] overflow-hidden shadow-[0_20px_50px_-28px_rgba(17,17,20,0.18)] hover:border-black/20 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative">
                      <SkeletonImage
                        src={asset?.src}
                        alt={asset?.alt || `${project.title} preview`}
                        aspectClass="aspect-[16/10]"
                        lightSurface
                        className={
                          isPortraitOrIcon
                            ? 'w-full h-full object-contain bg-[#111114] p-4 transition-transform duration-500 ease-cinematic group-hover:scale-[1.03]'
                            : 'w-full h-full object-cover object-top transition-transform duration-500 ease-cinematic group-hover:scale-[1.03]'
                        }
                        fallbackLabel={project.title}
                      />
                      {project.isIllustrativeCover && (
                        <span className="absolute top-3 right-3 rounded-full bg-ink-light/75 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/90">
                          Concept Art
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                          {project.role}
                        </span>
                        <div className="flex items-center gap-2">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-ink-light hover:bg-ink-light hover:text-white transition-colors"
                            >
                              <Github size={14} />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} live website`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-ink-light hover:bg-ink-light hover:text-white transition-colors"
                            >
                              <ArrowUpRight size={14} />
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-ink-light mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-lightMuted leading-relaxed mb-5 flex-1">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/[0.06]">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-stone px-2.5 py-1 font-mono text-[10px] text-ink-lightMuted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Engineering & Exploration Band */}
        {(selected === 'all' || selected === 'exploration') && (
          <ScrollReveal>
            <div
              className={`${
                selected === 'all' ? 'mt-16' : 'mt-10'
              } rounded-panel border border-black/10 bg-white p-8 sm:p-10`}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="type-label text-accent block mb-2">
                    04 / Engineering &amp; Exploration
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
                    Ongoing Technical Investigations
                  </h3>
                </div>
                <p className="text-sm text-ink-lightMuted max-w-md">
                  Focused experiments kept distinct from flagship products.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {EXPLORATION_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-black/10 bg-stone px-4 py-2 text-xs font-mono text-ink-light"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default ProjectCategories;

