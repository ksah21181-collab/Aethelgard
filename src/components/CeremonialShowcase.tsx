import React from 'react';
import { Snowflake, Award, Compass, Wind, Layers, ShieldCheck } from 'lucide-react';

interface CeremonialShowcaseProps {
  onQuickSnowflakes: () => void;
  onQuickBalloons: () => void;
}

export const CeremonialShowcase: React.FC<CeremonialShowcaseProps> = ({
  onQuickSnowflakes,
  onQuickBalloons,
}) => {
  return (
    <section id="mechanics" className="w-full py-16 border-t border-stone-800/80 bg-stone-950/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Curatorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-800/80">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-amber-400 font-sans mb-2">
              Atmospheric Calibration
            </div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-stone-100">
              Technical Specifications &amp; Kinetic Principles
            </h2>
          </div>
          <div className="text-xs text-stone-400 max-w-sm font-sans leading-relaxed">
            Every atmospheric sequence adheres to strict volumetric parameters, ensuring optimal visibility and dignified staging presence across high-ceiling ceremonial halls.
          </div>
        </div>

        {/* 3-Column Architectural Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          
          <div className="rounded-xl border border-stone-800/80 bg-stone-900/30 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-400 mb-4">
                <span>01. Morphology</span>
                <span className="font-mono text-cyan-300">32px – 44px</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-100 mb-2">
                Medium Snowflake Crystals
              </h3>
              <p className="text-xs text-stone-400 font-sans leading-relaxed">
                Rendered with six-fold hexagonal dendritic symmetry. Calibrated to medium scale so that individual fernlike crystalline facets and ice-rim highlights remain clearly discernible against any backdrop.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800/60 flex items-center justify-between">
              <span className="text-[11px] text-stone-500 font-sans">Descent Vector: Zenith to Nadir</span>
              <button
                type="button"
                onClick={onQuickSnowflakes}
                className="text-xs text-cyan-300 hover:text-cyan-200 font-medium transition-colors"
              >
                Trigger →
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-stone-800/80 bg-stone-900/30 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-400 mb-4">
                <span>02. Aerodynamics</span>
                <span className="font-mono text-amber-300">44px – 54px</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-100 mb-2">
                Medium Buoyant Balloons
              </h3>
              <p className="text-xs text-stone-400 font-sans leading-relaxed">
                Sculpted with realistic latex specular curves, tied knot collars, and responsive weighted dangling strings. Ascends upward through laminar thermal drafts at 140 to 220 pixels per second.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800/60 flex items-center justify-between">
              <span className="text-[11px] text-stone-500 font-sans">Ascent Vector: Floor to Vault</span>
              <button
                type="button"
                onClick={onQuickBalloons}
                className="text-xs text-amber-300 hover:text-amber-200 font-medium transition-colors"
              >
                Trigger →
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-stone-800/80 bg-stone-900/30 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-400 mb-4">
                <span>03. Chronometry</span>
                <span className="font-mono text-stone-300">5.000 Seconds</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-100 mb-2">
                Calibrated Temporal Discharge
              </h3>
              <p className="text-xs text-stone-400 font-sans leading-relaxed">
                Each interaction engages a precise five-second dispersion window. Existing in-flight particles complete their full ceremonial trajectory naturally past screen horizons without abrupt disappearance.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800/60 flex items-center justify-between">
              <span className="text-[11px] text-stone-500 font-sans">Precision Clock: 60 FPS</span>
              <span className="text-xs text-stone-400 font-mono">5.0s Strict</span>
            </div>
          </div>

        </div>

        {/* Ceremonial Staging Protocols Section */}
        <div id="galas" className="mt-16 rounded-2xl border border-stone-800/70 bg-gradient-to-r from-stone-900/60 via-stone-900/40 to-stone-950/60 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400/90 font-sans mb-3">
                <Compass className="h-3.5 w-3.5" />
                <span>Ceremonial Protocol</span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-stone-100 mb-3">
                Orchestrating Grand Formal Gatherings
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-sans leading-relaxed mb-4">
                Designed for institutional ceremonies, symphonic winter galas, diplomatic convocations, and inaugurations. The controls allow staging directors to release either crystalline snow or festive helium arrays at moments of programmatic culmination.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Fluid Motion Acceleration</span>
                </div>
                <span aria-hidden="true" className="text-stone-700">·</span>
                <div className="flex items-center gap-1.5">
                  <Wind className="h-4 w-4 text-cyan-400" />
                  <span>Sinusoidal Sway Physics</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="p-4 rounded-xl border border-stone-800 bg-stone-900/80">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-serif text-stone-200">The Winter Symphony</span>
                  <span className="text-[10px] text-cyan-300 font-mono uppercase">Zenith Fall</span>
                </div>
                <p className="text-[11px] text-stone-400 font-sans">
                  Best suited for quiet overtures, choral performances, and holiday evening galas.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-stone-800 bg-stone-900/80">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-serif text-stone-200">The Inaugural Ribbon</span>
                  <span className="text-[10px] text-amber-300 font-mono uppercase">Nadir Rise</span>
                </div>
                <p className="text-[11px] text-stone-400 font-sans">
                  Best suited for honorary proclamations, awards presentations, and midnight toasts.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
