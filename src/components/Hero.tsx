import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, FileText, Loader2 } from 'lucide-react';
import { handleOriginMove } from './ui/MotionPrimitives';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [resumeState, setResumeState] = useState<'idle' | 'loading' | 'complete'>('idle');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleResumeOpen = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (resumeState === 'loading') return;
    setResumeState('loading');
    const url = `${import.meta.env.BASE_URL}Latest_CV_with_hyperlink.pdf`;
    try {
      const response = await fetch(url, { method: 'HEAD' });
      if (response.ok) {
        setResumeState('complete');
        window.open(url, '_blank', 'noopener,noreferrer');
        setTimeout(() => setResumeState('idle'), 2000);
      } else {
        setResumeState('idle');
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } catch {
      setResumeState('idle');
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-obsidian pt-24 pb-8 sm:pb-10"
    >
      {/* Atmospheric Depth-of-Field Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid"
        style={{ transform: `translate3d(0, ${scrollY * 0.14}px, 0)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-12%] h-[580px] w-[580px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(17,17,20,0) 70%)',
          transform: `translate3d(0, ${scrollY * 0.22}px, 0)`,
        }}
      />

      {/* Subtle Layered Background Type positioned clear of CTAs */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-20 right-[-2%] hidden lg:block font-display font-bold tracking-tighter text-white/[0.02] leading-none"
        style={{
          fontSize: 'clamp(7rem, 13vw, 13rem)',
          transform: `translate3d(${scrollY * -0.05}px, 0, 0)`,
        }}
      >
        BUILD
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 my-auto pt-4">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left: Headline & CTAs */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5">
              <span className="inline-flex items-center gap-2 type-label text-accent-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                Asil Zain T A
              </span>
              <span className="hidden sm:inline h-px w-8 bg-white/15" aria-hidden="true" />
              <span className="type-label text-ink-muted">
                Software Engineer · Product Builder
              </span>
            </div>

            <h1
              className="font-display font-bold uppercase text-ink-dark leading-[0.94] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.75rem)' }}
            >
              Building
              <br />
              Products.
              <span className="block text-white/45">
                Engineering
                <br />
                Possibilities.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed font-light">
              Software Engineer working across scalable platforms, AI-powered applications,
              and interactive digital experiences.
            </p>
            <p className="mt-3 type-label text-white/45">
              Backend Engineering · AI Systems · Full-Stack Development
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#selected-work"
                onMouseMove={handleOriginMove}
                className="origin-glow toggle-squash inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-obsidian hover:bg-stone transition-colors"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={16} />
              </a>

              <button
                type="button"
                onClick={handleResumeOpen}
                onMouseMove={handleOriginMove}
                className="origin-glow toggle-squash inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-ink-dark hover:border-white/35 transition-colors"
              >
                {resumeState === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-accent-soft" />
                    <span>Opening…</span>
                  </>
                ) : resumeState === 'complete' ? (
                  <>
                    <Check size={16} className="text-accent-emerald" />
                    <span>Opened</span>
                  </>
                ) : (
                  <>
                    <FileText size={16} />
                    <span>View Resume</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Restrained Leadership / Product Index Card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="glass-panel rounded-panel p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="type-label text-white/50">Active Focus</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                  Building
                </span>
              </div>

              <div className="space-y-3">
                <a
                  href="https://systemdesignplay.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-editorial p-2.5 -mx-2.5 hover:bg-white/[0.04] transition-colors"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-ink-dark">
                      System Design Play
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent-soft mt-0.5">
                      Founder · SaaS
                    </p>
                  </div>
                  <ArrowUpRight size={14} className="text-white/35 group-hover:text-white mt-0.5 transition-colors" />
                </a>

                <a
                  href="https://zungal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-editorial p-2.5 -mx-2.5 hover:bg-white/[0.04] transition-colors"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-ink-dark">
                      Zungal
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent-soft mt-0.5">
                      Co-Founder &amp; Tech Lead
                    </p>
                  </div>
                  <ArrowUpRight size={14} className="text-white/35 group-hover:text-white mt-0.5 transition-colors" />
                </a>

                <div className="p-2.5 -mx-2.5">
                  <p className="font-display text-sm font-semibold text-ink-dark">
                    Drapé
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted mt-0.5">
                    AI Fashion Mobile App
                  </p>
                </div>

                <div className="p-2.5 -mx-2.5">
                  <p className="font-display text-sm font-semibold text-ink-dark">
                    Mall Smash
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted mt-0.5">
                    3D Game · Godot 4.8
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Meta Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/[0.08] mt-8">
        <div className="flex flex-wrap gap-x-8 gap-y-2 type-label text-white/50">
          <span>Founder · System Design Play</span>
          <span>Co-Founder &amp; Tech Lead · Zungal</span>
        </div>
        <div className="type-label text-white/40">
          VIT Vellore · India
        </div>
      </div>
    </section>
  );
};

export default Hero;
