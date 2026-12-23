import React from 'react';
import { Snowflake, PartyPopper, RotateCcw, Clock, Sparkles } from 'lucide-react';
import { ActiveEffectState } from '../types';

interface AtmosphereControlsProps {
  onTriggerSnowflakes: () => void;
  onTriggerBalloons: () => void;
  onClearAtmosphere: () => void;
  snowflakesState: ActiveEffectState;
  balloonsState: ActiveEffectState;
  snowflakeCount: number;
  balloonCount: number;
}

export const AtmosphereControls: React.FC<AtmosphereControlsProps> = ({
  onTriggerSnowflakes,
  onTriggerBalloons,
  onClearAtmosphere,
  snowflakesState,
  balloonsState,
  snowflakeCount,
  balloonCount,
}) => {
  const snowflakeRemainingSec = (snowflakesState.remainingMs / 1000).toFixed(1);
  const balloonRemainingSec = (balloonsState.remainingMs / 1000).toFixed(1);

  const snowflakeProgressPct = Math.max(
    0,
    Math.min(100, (snowflakesState.remainingMs / snowflakesState.durationMs) * 100)
  );
  const balloonProgressPct = Math.max(
    0,
    Math.min(100, (balloonsState.remainingMs / balloonsState.durationMs) * 100)
  );

  return (
    <section id="controls" className="relative w-full py-12 md:py-16">
      {/* Decorative hairline backdrop frame */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading Lockup */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-[0.25em] text-amber-300/80 font-sans mb-3">
            <span>Orchestrated Physics</span>
            <span aria-hidden="true" className="text-amber-500/40">·</span>
            <span>5.0-Second Calibrated Release</span>
            <span aria-hidden="true" className="text-amber-500/40">·</span>
            <span>Medium Particle Scale</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-stone-100 max-w-3xl mx-auto leading-tight">
            Ceremonial Atmosphere &amp; Kinetic Staging
          </h1>

          <p className="mt-4 text-stone-400 text-sm sm:text-base max-w-2xl mx-auto font-sans font-light leading-relaxed">
            Select an atmospheric element to commence an orchestrated five-second kinetic sequence across the ceremonial hall.
          </p>
        </div>

        {/* Master Staging Frame */}
        <div className="relative rounded-2xl border border-stone-800/90 bg-stone-900/40 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          {/* Top Status & Telemetry Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-800/80 text-xs text-stone-400 font-sans">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="tracking-wider uppercase text-stone-300 font-medium">Console Online</span>
              <span aria-hidden="true" className="text-stone-600">|</span>
              <span>Chamber Temperature: 18.5°C</span>
              <span aria-hidden="true" className="text-stone-600">|</span>
              <span>Laminar Flow: Calibrated</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="font-serif text-stone-400">Active Crystals:</span>
                <span className="font-mono text-amber-200 tabular-nums font-semibold">{snowflakeCount}</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-300">
                <span className="font-serif text-stone-400">Active Balloons:</span>
                <span className="font-mono text-amber-200 tabular-nums font-semibold">{balloonCount}</span>
              </div>
            </div>
          </div>

          {/* The Two Main Formal Buttons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            {/* BUTTON 1: SNOWFLAKES */}
            <div className="relative group">
              <button
                type="button"
                onClick={onTriggerSnowflakes}
                className={`relative w-full overflow-hidden rounded-xl border text-left p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                  snowflakesState.isActive
                    ? 'border-cyan-400/80 bg-gradient-to-br from-cyan-950/50 via-stone-900/90 to-stone-900 shadow-[0_0_35px_rgba(34,211,238,0.18)] scale-[1.01]'
                    : 'border-stone-800 bg-stone-900/70 hover:border-cyan-500/40 hover:bg-stone-800/60 shadow-lg'
                }`}
              >
                {/* Visual Accent Glow */}
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

                <div className="flex items-start justify-between">
                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/40 p-3.5 text-cyan-200 shadow-inner">
                    <Snowflake className={`h-7 w-7 transition-transform duration-700 ${snowflakesState.isActive ? 'animate-spin' : 'group-hover:rotate-12'}`} />
                  </div>

                  {snowflakesState.isActive ? (
                    <div className="flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-950/80 px-3 py-1 text-xs text-cyan-200 font-mono tabular-nums">
                      <Clock className="h-3 w-3 text-cyan-400 animate-pulse" />
                      <span>{snowflakeRemainingSec}s remaining</span>
                    </div>
                  ) : (
                    <span className="text-[11px] uppercase tracking-widest text-stone-400 border border-stone-800 rounded px-2.5 py-1">
                      5.0s Descending
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-stone-100 group-hover:text-cyan-100 transition-colors">
                      Snowflakes
                    </h2>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-stone-400 font-sans leading-relaxed">
                    Initiates a 5-second descent of medium-scale crystalline snowflakes falling gracefully from the zenith of the screen to the ground.
                  </p>
                </div>

                {/* Progress bar for 5-second release */}
                <div className="mt-6 pt-4 border-t border-stone-800/80">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-stone-400 font-sans">
                      {snowflakesState.isActive ? 'Dispensing Crystalline Stream...' : 'Ready for Descent'}
                    </span>
                    <span className="font-mono text-cyan-300 font-medium tabular-nums">
                      {snowflakesState.isActive ? `${snowflakeRemainingSec}s` : '5.0s'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-sky-200 transition-all duration-100 ease-linear"
                      style={{
                        width: snowflakesState.isActive
                          ? `${snowflakeProgressPct}%`
                          : '0%',
                      }}
                    />
                  </div>
                </div>

                {/* Action CTA indicator */}
                <div className="mt-5 flex items-center justify-between text-xs text-stone-300 font-medium">
                  <span className="inline-flex items-center gap-1.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                    {snowflakesState.isActive ? 'Currently Active · Click to Prolong' : 'Commence Snowfall →'}
                  </span>
                  <span className="text-[11px] text-stone-400 font-mono">Medium Scale (32–44px)</span>
                </div>
              </button>
            </div>

            {/* BUTTON 2: BALLOONS */}
            <div className="relative group">
              <button
                type="button"
                onClick={onTriggerBalloons}
                className={`relative w-full overflow-hidden rounded-xl border text-left p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                  balloonsState.isActive
                    ? 'border-amber-400/80 bg-gradient-to-br from-amber-950/50 via-stone-900/90 to-stone-900 shadow-[0_0_35px_rgba(251,191,36,0.18)] scale-[1.01]'
                    : 'border-stone-800 bg-stone-900/70 hover:border-amber-500/40 hover:bg-stone-800/60 shadow-lg'
                }`}
              >
                {/* Visual Accent Glow */}
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />

                <div className="flex items-start justify-between">
                  <div className="rounded-lg border border-amber-500/30 bg-amber-950/40 p-3.5 text-amber-200 shadow-inner">
                    <PartyPopper className={`h-7 w-7 transition-transform duration-500 ${balloonsState.isActive ? 'scale-110 -rotate-12' : 'group-hover:-rotate-12'}`} />
                  </div>

                  {balloonsState.isActive ? (
                    <div className="flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-950/80 px-3 py-1 text-xs text-amber-200 font-mono tabular-nums">
                      <Clock className="h-3 w-3 text-amber-400 animate-pulse" />
                      <span>{balloonRemainingSec}s remaining</span>
                    </div>
                  ) : (
                    <span className="text-[11px] uppercase tracking-widest text-stone-400 border border-stone-800 rounded px-2.5 py-1">
                      5.0s Ascending
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-stone-100 group-hover:text-amber-100 transition-colors">
                      Balloons
                    </h2>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-stone-400 font-sans leading-relaxed">
                    Initiates a 5-second release of medium-scale gala balloons floating with gentle buoyancy from the floor upward into the vaulted ceiling.
                  </p>
                </div>

                {/* Progress bar for 5-second release */}
                <div className="mt-6 pt-4 border-t border-stone-800/80">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-stone-400 font-sans">
                      {balloonsState.isActive ? 'Releasing Helium Bouquets...' : 'Ready for Ascent'}
                    </span>
                    <span className="font-mono text-amber-300 font-medium tabular-nums">
                      {balloonsState.isActive ? `${balloonRemainingSec}s` : '5.0s'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-rose-300 transition-all duration-100 ease-linear"
                      style={{
                        width: balloonsState.isActive
                          ? `${balloonProgressPct}%`
                          : '0%',
                      }}
                    />
                  </div>
                </div>

                {/* Action CTA indicator */}
                <div className="mt-5 flex items-center justify-between text-xs text-stone-300 font-medium">
                  <span className="inline-flex items-center gap-1.5 text-amber-400 group-hover:translate-x-0.5 transition-transform">
                    {balloonsState.isActive ? 'Currently Active · Click to Prolong' : 'Commence Ascension →'}
                  </span>
                  <span className="text-[11px] text-stone-400 font-mono">Medium Scale (44–54px)</span>
                </div>
              </button>
            </div>

          </div>

          {/* Secondary Formal Actions Ribbon */}
          <div className="mt-8 pt-6 border-t border-stone-800/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-stone-400">
              <Sparkles className="h-4 w-4 text-amber-400/70" />
              <span>Simultaneous execution supported: both sequences may harmonize synchronously.</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearAtmosphere}
                disabled={snowflakeCount === 0 && balloonCount === 0}
                className="flex items-center gap-2 rounded-lg border border-stone-800 bg-stone-900/60 px-4 py-2 text-xs font-medium text-stone-300 hover:text-stone-100 hover:border-stone-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                title="Clears all active particles from the view"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Chamber View</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
