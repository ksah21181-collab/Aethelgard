import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="archive" className="w-full border-t border-stone-800/80 bg-stone-950 py-12 text-stone-400 font-sans text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-serif text-sm font-medium tracking-widest text-stone-200">
              AETHELGARD CEREMONIAL ARTS &amp; CONSERVATORY
            </span>
            <span className="text-[11px] text-stone-400">
              Atmospheric Physics &amp; Stage Environment Control Suite
            </span>
          </div>

          <div className="flex items-center gap-6 text-stone-400">
            <a href="#controls" className="hover:text-stone-200 transition-colors">
              Atmosphere Controls
            </a>
            <span aria-hidden="true" className="text-stone-800">·</span>
            <a href="#mechanics" className="hover:text-stone-200 transition-colors">
              Kinetic Principles
            </a>
            <span aria-hidden="true" className="text-stone-800">·</span>
            <a href="#galas" className="hover:text-stone-200 transition-colors">
              Staging Protocols
            </a>
          </div>

          <div className="text-[11px] text-stone-400">
            &copy; 2026 Aethelgard. Precision Atmospheric Simulation.
          </div>
        </div>
      </div>
    </footer>
  );
};
