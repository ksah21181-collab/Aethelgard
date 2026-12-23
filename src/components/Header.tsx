import React from 'react';
import { Volume2, VolumeX, Maximize2, Minimize2, Sparkles } from 'lucide-react';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-stone-800/80 bg-stone-950/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single Text Element Wordmark */}
        <a
          href="#"
          className="font-serif text-xl font-medium tracking-[0.2em] text-stone-100 hover:text-amber-200 transition-colors whitespace-nowrap"
        >
          AETHELGARD
        </a>

        {/* Zone 2: Clean 4-6 Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-stone-400 font-sans">
          <a
            href="#controls"
            className="hover:text-stone-100 transition-colors hover:underline underline-offset-8"
          >
            Atmosphere Staging
          </a>
          <a
            href="#mechanics"
            className="hover:text-stone-100 transition-colors hover:underline underline-offset-8"
          >
            Kinetic Calibrations
          </a>
          <a
            href="#galas"
            className="hover:text-stone-100 transition-colors hover:underline underline-offset-8"
          >
            Ceremonial Suites
          </a>
          <a
            href="#archive"
            className="hover:text-stone-100 transition-colors hover:underline underline-offset-8"
          >
            Institutional Archive
          </a>
        </nav>

        {/* Zone 3: 1-2 Primary Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSound}
            type="button"
            className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium tracking-wide transition-all border ${
              soundEnabled
                ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                : 'border-stone-800 bg-stone-900/60 text-stone-400 hover:text-stone-200 hover:border-stone-700'
            }`}
            title={soundEnabled ? 'Chamber acoustic chimes enabled' : 'Chamber acoustic chimes muted'}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Acoustics Active' : 'Chamber Muted'}
            </span>
          </button>

          <button
            onClick={onToggleFullscreen}
            type="button"
            className="flex items-center gap-2 rounded-md border border-stone-800 bg-stone-900/60 px-3 py-1.5 text-xs font-medium tracking-wide text-stone-300 hover:border-stone-700 hover:text-stone-100 transition-all"
            title="Toggle immersive ceremonial mode"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Exit Immersion' : 'Full Immersion'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
