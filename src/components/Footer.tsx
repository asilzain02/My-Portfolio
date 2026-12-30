import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian border-t border-white/[0.08] py-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-semibold text-ink-dark">
            ASIL ZAIN T A
          </p>
          <p className="type-label text-white/40 mt-1">
            Building products. Engineering possibilities.
          </p>
        </div>

        <p className="type-label text-white/40">
          © {new Date().getFullYear()} Asil Zain T A
        </p>
      </div>
    </footer>
  );
};

export default Footer;
