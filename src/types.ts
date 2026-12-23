export type EffectType = 'snowflakes' | 'balloons';

export interface SnowflakeParticle {
  id: string;
  x: number;
  y: number;
  initialX: number;
  size: number; // Diameter ~ 30px - 44px (medium size)
  speedY: number; // Downward fall speed
  swayAmplitude: number;
  swaySpeed: number;
  swayOffset: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  patternType: 0 | 1 | 2; // Different crystalline forms
}

export interface BalloonParticle {
  id: string;
  x: number;
  y: number;
  initialX: number;
  width: number; // Width ~ 42px - 54px (medium size)
  height: number; // Height ~ 52px - 66px
  stringLength: number;
  speedY: number; // Upward float speed
  swayAmplitude: number;
  swaySpeed: number;
  swayOffset: number;
  color: {
    primary: string;
    shadow: string;
    highlight: string;
    rim: string;
  };
  rotation: number;
  rotationSway: number;
  opacity: number;
  stringWiggle: number;
}

export interface ActiveEffectState {
  isActive: boolean;
  startTime: number;
  durationMs: number; // 5000ms
  remainingMs: number;
}

export type GalaTheme = 'solstice' | 'inaugural' | 'ballroom';
