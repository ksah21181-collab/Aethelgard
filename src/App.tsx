import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { AtmosphereControls } from './components/AtmosphereControls';
import { CeremonialShowcase } from './components/CeremonialShowcase';
import { Footer } from './components/Footer';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { ceremonialAudio } from './utils/audio';
import { ActiveEffectState } from './types';

export default function App() {
  const [snowflakesState, setSnowflakesState] = useState<ActiveEffectState>({
    isActive: false,
    startTime: 0,
    durationMs: 5000,
    remainingMs: 0,
  });

  const [balloonsState, setBalloonsState] = useState<ActiveEffectState>({
    isActive: false,
    startTime: 0,
    durationMs: 5000,
    remainingMs: 0,
  });

  const [snowflakeCount, setSnowflakeCount] = useState<number>(0);
  const [balloonCount, setBalloonCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [clearTrigger, setClearTrigger] = useState<number>(0);

  // Toggle sound
  const handleToggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    ceremonialAudio.enabled = nextVal;
  };

  // Toggle fullscreen
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // TRIGGER SNOWFLAKES (Falls from top to bottom for 5 seconds)
  const triggerSnowflakes = useCallback(() => {
    ceremonialAudio.playSnowflakeChime();
    setSnowflakesState({
      isActive: true,
      startTime: Date.now(),
      durationMs: 5000,
      remainingMs: 5000,
    });
  }, []);

  // TRIGGER BALLOONS (Floats from bottom to top for 5 seconds)
  const triggerBalloons = useCallback(() => {
    ceremonialAudio.playBalloonChime();
    setBalloonsState({
      isActive: true,
      startTime: Date.now(),
      durationMs: 5000,
      remainingMs: 5000,
    });
  }, []);

  // Clear all particles
  const handleClearAtmosphere = () => {
    setSnowflakesState((prev) => ({ ...prev, isActive: false, remainingMs: 0 }));
    setBalloonsState((prev) => ({ ...prev, isActive: false, remainingMs: 0 }));
    setClearTrigger((prev) => prev + 1);
  };

  // 5-Second Countdown ticker for Snowflakes
  useEffect(() => {
    if (!snowflakesState.isActive) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - snowflakesState.startTime;
      const remaining = Math.max(0, snowflakesState.durationMs - elapsed);

      if (remaining <= 0) {
        setSnowflakesState((prev) => ({
          ...prev,
          isActive: false,
          remainingMs: 0,
        }));
      } else {
        setSnowflakesState((prev) => ({
          ...prev,
          remainingMs: remaining,
        }));
      }
    }, 50);

    return () => clearInterval(interval);
  }, [snowflakesState.isActive, snowflakesState.startTime, snowflakesState.durationMs]);

  // 5-Second Countdown ticker for Balloons
  useEffect(() => {
    if (!balloonsState.isActive) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - balloonsState.startTime;
      const remaining = Math.max(0, balloonsState.durationMs - elapsed);

      if (remaining <= 0) {
        setBalloonsState((prev) => ({
          ...prev,
          isActive: false,
          remainingMs: 0,
        }));
      } else {
        setBalloonsState((prev) => ({
          ...prev,
          remainingMs: remaining,
        }));
      }
    }, 50);

    return () => clearInterval(interval);
  }, [balloonsState.isActive, balloonsState.startTime, balloonsState.durationMs]);

  return (
    <div className="relative min-h-screen bg-[#0c0d12] text-stone-100 flex flex-col overflow-x-hidden">
      {/* Subtle Formal Ambient Vignette & Illumination Gradients */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(30, 41, 59, 0.45) 0%, rgba(12, 13, 18, 0.85) 60%, #0c0d12 100%)',
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 50%, rgba(199, 149, 64, 0.04) 0%, transparent 50%), radial-gradient(circle at 85% 50%, rgba(56, 189, 248, 0.04) 0%, transparent 50%)',
        }}
      />

      {/* Atmospheric Canvas for Medium Snowflakes & Balloons */}
      <AtmosphereCanvas
        snowflakesActive={snowflakesState.isActive}
        balloonsActive={balloonsState.isActive}
        onSnowflakeCountChange={setSnowflakeCount}
        onBalloonCountChange={setBalloonCount}
        clearTrigger={clearTrigger}
      />

      {/* Structured Formal Content (z-10) */}
      <div className="relative z-10 flex flex-col flex-grow">
        <Header
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />

        <main className="flex-grow">
          <AtmosphereControls
            onTriggerSnowflakes={triggerSnowflakes}
            onTriggerBalloons={triggerBalloons}
            onClearAtmosphere={handleClearAtmosphere}
            snowflakesState={snowflakesState}
            balloonsState={balloonsState}
            snowflakeCount={snowflakeCount}
            balloonCount={balloonCount}
          />

          <CeremonialShowcase
            onQuickSnowflakes={triggerSnowflakes}
            onQuickBalloons={triggerBalloons}
          />
        </main>

        <Footer />
      </div>
    </div>
  );
}
