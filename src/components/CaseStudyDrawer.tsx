import React, { useEffect } from 'react';
import { ArrowUpRight, Github, Layers, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { PROJECT_ASSETS } from '../data/projectAssets';
import { SkeletonImage, handleOriginMove } from './ui/MotionPrimitives';

interface CaseStudyDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const asset = PROJECT_ASSETS[project.slug]?.coverImage;
  const isPortraitOrIcon = project.slug === 'drape' || project.slug === 'mall-smash';

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 h-full w-full max-w-2xl overflow-y-auto bg-obsidian border-l border-white/10 shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-obsidian/90 backdrop-blur-md px-6 sm:px-8 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="type-label text-accent-soft truncate">{project.role}</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span className="hidden sm:inline type-label text-white/45 truncate">
              Case Study
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="toggle-squash inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-ink-dark hover:bg-white hover:text-obsidian transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-8 space-y-8">
          {/* Title & Meta */}
          <div>
            <p className="type-label text-ink-muted mb-3">{project.type}</p>
            <h2 className="type-project font-semibold text-ink-dark mb-4">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Primary Visual */}
          <div className="rounded-panel overflow-hidden border border-white/10 bg-surface">
            <SkeletonImage
              src={asset?.src}
              alt={asset?.alt || `${project.title} preview`}
              aspectClass="aspect-[16/10]"
              className={
                isPortraitOrIcon
                  ? 'w-full h-full object-contain bg-[#0F1014] p-6'
                  : 'w-full h-full object-cover object-top'
              }
              fallbackLabel={project.title}
            />
            {asset?.description && (
              <p className="border-t border-white/[0.06] px-4 py-2.5 font-mono text-[10px] text-white/45">
                {asset.description}
              </p>
            )}
          </div>

          {/* Actions */}
          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleOriginMove}
                  className="origin-glow toggle-squash inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-obsidian hover:bg-stone transition-colors"
                >
                  <span>Visit Live Product</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="toggle-squash inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-dark hover:border-white/35 transition-colors"
                >
                  <Github size={15} />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          )}

          {/* Key Highlights */}
          <div>
            <h3 className="type-label text-white/50 mb-4">Key Capabilities &amp; Ownership</h3>
            <ul className="space-y-3 border-l border-white/15 pl-4">
              {project.highlights.map((item) => (
                <li key={item} className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-4 rounded-editorial border border-white/[0.08] bg-white/[0.02] px-4 py-3 font-mono text-xs text-white/55 leading-relaxed">
                {project.note}
              </p>
            )}
          </div>

          {/* Exploded Architecture Layers */}
          {project.explodedView && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layers size={15} className="text-accent-soft" />
                <h3 className="type-label text-accent-soft">
                  {project.explodedView.title}
                </h3>
              </div>
              <div className="space-y-3">
                {project.explodedView.layers.map((layer) => (
                  <div
                    key={layer.index}
                    className="rounded-editorial border border-white/[0.08] bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className="font-mono text-xs text-accent-soft">
                        L{layer.index} — {layer.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/45 shrink-0">
                        {layer.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stack */}
          <div className="pt-4 border-t border-white/[0.08]">
            <h3 className="type-label text-white/50 mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CaseStudyDrawer;

