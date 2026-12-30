import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'selected-work', label: 'Work' },
  { id: 'archive', label: 'Projects' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [active, setActive] = useState('selected-work');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0);
      const scrollPos = window.scrollY + 240;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(item.id);
          return;
        }
      }
      setActive('selected-work');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const activeEl = btnRefs.current[active];
    const pill = pillRef.current;
    if (!activeEl || !pill) return;
    pill.style.width = `${activeEl.offsetWidth}px`;
    pill.style.transform = `translateX(${activeEl.offsetLeft}px)`;
  }, [active]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`relative overflow-hidden mx-auto max-w-6xl pointer-events-auto flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ease-cinematic ${
          scrolled ? 'glass-panel shadow-2xl shadow-black/40' : 'bg-obsidian/40 backdrop-blur-md border border-white/[0.06]'
        }`}
      >
        {/* Hairline Scroll Progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-white/[0.04]"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-accent/60 via-accent-soft to-white/80 transition-transform duration-75"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus-visible:rounded-full"
          aria-label="Asil Zain T A home"
        >
          <span className="h-2 w-2 rounded-full bg-accent-emerald transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-ink-dark">
            Asil Zain T A
          </span>
        </a>

        {/* Desktop Nav with Tap Pill Glide */}
        <div className="hidden md:flex relative items-center gap-1 rounded-full p-1 bg-white/[0.03] border border-white/[0.06]">
          <div
            ref={pillRef}
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-0 rounded-full bg-white/10 transition-all duration-300 ease-cinematic"
            style={{ width: 0, transform: 'translateX(0px)' }}
          />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                btnRefs.current[item.id] = el;
              }}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              className={`relative z-10 px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                active === item.id ? 'text-white' : 'text-ink-muted hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`${import.meta.env.BASE_URL}Latest_CV_with_hyperlink.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="toggle-squash rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dark hover:bg-white hover:text-obsidian transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden toggle-squash inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink-dark"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden pointer-events-auto mx-auto mt-2 max-w-6xl glass-panel rounded-2xl p-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                setActive(item.id);
                setMenuOpen(false);
              }}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-white/10 text-white'
                  : 'text-ink-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}Latest_CV_with_hyperlink.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 rounded-xl bg-white text-obsidian text-center text-sm font-medium"
          >
            View Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
