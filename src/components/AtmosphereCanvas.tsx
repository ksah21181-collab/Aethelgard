import React, { useEffect, useRef } from 'react';
import { SnowflakeParticle, BalloonParticle } from '../types';

interface AtmosphereCanvasProps {
  snowflakesActive: boolean;
  balloonsActive: boolean;
  onSnowflakeCountChange?: (count: number) => void;
  onBalloonCountChange?: (count: number) => void;
  clearTrigger?: number;
}

const GALA_BALLOON_PALETTES = [
  {
    primary: '#B82638', // Imperial Crimson
    shadow: '#660F1C',
    highlight: '#FFA4AE',
    rim: '#8A1523',
  },
  {
    primary: '#CBA135', // Champagne Gold
    shadow: '#7A5B12',
    highlight: '#FFF2C6',
    rim: '#9C781E',
  },
  {
    primary: '#1E3A8A', // Deep Royal Blue
    shadow: '#0F1D46',
    highlight: '#8DA6FF',
    rim: '#162963',
  },
  {
    primary: '#CBD5E1', // Frosted Platinum Silk
    shadow: '#64748B',
    highlight: '#FFFFFF',
    rim: '#94A3B8',
  },
  {
    primary: '#14532D', // Imperial Emerald
    shadow: '#072413',
    highlight: '#6EE7B7',
    rim: '#0D381E',
  },
  {
    primary: '#581C87', // Ceremonial Velvet Violet
    shadow: '#2E0C47',
    highlight: '#D8B4FE',
    rim: '#3B0764',
  },
];

export const AtmosphereCanvas: React.FC<AtmosphereCanvasProps> = ({
  snowflakesActive,
  balloonsActive,
  onSnowflakeCountChange,
  onBalloonCountChange,
  clearTrigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snowflakesRef = useRef<SnowflakeParticle[]>([]);
  const balloonsRef = useRef<BalloonParticle[]>([]);
  const lastSpawnSnowflakeRef = useRef<number>(0);
  const lastSpawnBalloonRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Clear all particles when clearTrigger increments
  useEffect(() => {
    if (clearTrigger !== undefined && clearTrigger > 0) {
      snowflakesRef.current = [];
      balloonsRef.current = [];
      onSnowflakeCountChange?.(0);
      onBalloonCountChange?.(0);
    }
  }, [clearTrigger, onSnowflakeCountChange, onBalloonCountChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let lastTime = performance.now();

    const spawnSnowflake = () => {
      // Medium size snowflake: diameter ~ 32px to 44px
      const size = 32 + Math.random() * 12;
      const initialX = Math.random() * width;
      const flake: SnowflakeParticle = {
        id: Math.random().toString(36).substring(2, 9),
        x: initialX,
        y: -size - Math.random() * 20, // starts above top
        initialX,
        size,
        speedY: 130 + Math.random() * 70, // medium natural falling velocity (px/s)
        swayAmplitude: 24 + Math.random() * 22,
        swaySpeed: 1.6 + Math.random() * 1.4,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 1.2,
        opacity: 0.85 + Math.random() * 0.15,
        patternType: Math.floor(Math.random() * 3) as 0 | 1 | 2,
      };
      snowflakesRef.current.push(flake);
    };

    const spawnBalloon = () => {
      // Medium size balloon: width ~ 44px to 54px, height ~ 54px to 68px
      const bWidth = 44 + Math.random() * 10;
      const bHeight = bWidth * (1.2 + Math.random() * 0.12);
      const initialX = 50 + Math.random() * (width - 100);
      const palette =
        GALA_BALLOON_PALETTES[
          Math.floor(Math.random() * GALA_BALLOON_PALETTES.length)
        ];

      const balloon: BalloonParticle = {
        id: Math.random().toString(36).substring(2, 9),
        x: initialX,
        y: height + 30 + Math.random() * 30, // starts below bottom
        initialX,
        width: bWidth,
        height: bHeight,
        stringLength: 52 + Math.random() * 16,
        speedY: 140 + Math.random() * 80, // upward float velocity (px/s)
        swayAmplitude: 18 + Math.random() * 18,
        swaySpeed: 1.4 + Math.random() * 1.2,
        swayOffset: Math.random() * Math.PI * 2,
        color: palette,
        rotation: 0,
        rotationSway: 0.08 + Math.random() * 0.06,
        opacity: 0.94,
        stringWiggle: Math.random() * Math.PI * 2,
      };
      balloonsRef.current.push(balloon);
    };

    // Medium Snowflake Drawer
    const drawSnowflake = (
      c: CanvasRenderingContext2D,
      flake: SnowflakeParticle
    ) => {
      c.save();
      c.translate(flake.x, flake.y);
      c.rotate(flake.rotation);
      c.globalAlpha = flake.opacity;

      const r = flake.size / 2; // radius ~ 16px - 22px
      c.strokeStyle = '#FFFFFF';
      c.fillStyle = '#FFFFFF';
      c.lineWidth = 1.8;
      c.lineCap = 'round';
      c.lineJoin = 'round';

      // Subtle ice crystal glow
      c.shadowColor = 'rgba(215, 235, 255, 0.6)';
      c.shadowBlur = 4;

      // 6-fold dendritic crystal arms
      for (let i = 0; i < 6; i++) {
        c.save();
        c.rotate((i * Math.PI) / 3);

        // Main spine
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -r);
        c.stroke();

        // Branches along the arm
        if (flake.patternType === 0) {
          // Classic Stellar Dendrite
          // Outer pair
          c.beginPath();
          c.moveTo(0, -r * 0.75);
          c.lineTo(-r * 0.35, -r * 0.95);
          c.moveTo(0, -r * 0.75);
          c.lineTo(r * 0.35, -r * 0.95);
          // Inner pair
          c.moveTo(0, -r * 0.45);
          c.lineTo(-r * 0.32, -r * 0.65);
          c.moveTo(0, -r * 0.45);
          c.lineTo(r * 0.32, -r * 0.65);
          c.stroke();
        } else if (flake.patternType === 1) {
          // Fernlike crystal with diamond tips
          c.beginPath();
          c.moveTo(0, -r * 0.8);
          c.lineTo(-r * 0.28, -r * 0.98);
          c.moveTo(0, -r * 0.8);
          c.lineTo(r * 0.28, -r * 0.98);

          c.moveTo(0, -r * 0.55);
          c.lineTo(-r * 0.34, -r * 0.72);
          c.moveTo(0, -r * 0.55);
          c.lineTo(r * 0.34, -r * 0.72);

          c.moveTo(0, -r * 0.3);
          c.lineTo(-r * 0.25, -r * 0.45);
          c.moveTo(0, -r * 0.3);
          c.lineTo(r * 0.25, -r * 0.45);
          c.stroke();
        } else {
          // Star plate snowflake with central hexagonal facet
          c.beginPath();
          c.moveTo(0, -r * 0.68);
          c.lineTo(-r * 0.3, -r * 0.88);
          c.moveTo(0, -r * 0.68);
          c.lineTo(r * 0.3, -r * 0.88);
          c.stroke();

          // Hexagonal center web
          c.beginPath();
          c.moveTo(0, -r * 0.32);
          c.lineTo(r * 0.28, -r * 0.16);
          c.stroke();
        }

        c.restore();
      }

      // Center crystalline core dot
      c.beginPath();
      c.arc(0, 0, 2.2, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    // Medium Balloon Drawer
    const drawBalloon = (
      c: CanvasRenderingContext2D,
      balloon: BalloonParticle
    ) => {
      c.save();
      c.translate(balloon.x, balloon.y);
      c.rotate(balloon.rotation);
      c.globalAlpha = balloon.opacity;

      const halfW = balloon.width / 2;
      const halfH = balloon.height / 2;

      // 1. Balloon String (dangling from the bottom knot)
      c.save();
      c.beginPath();
      c.moveTo(0, halfH + 4);
      const strLen = balloon.stringLength;
      const wave = Math.sin(balloon.stringWiggle) * 6;
      c.quadraticCurveTo(wave, halfH + strLen * 0.5, wave * 0.5, halfH + strLen);
      c.strokeStyle = 'rgba(230, 230, 240, 0.65)';
      c.lineWidth = 1.2;
      c.stroke();
      c.restore();

      // 2. Balloon Bottom Knot
      c.beginPath();
      c.moveTo(-3.5, halfH + 4);
      c.lineTo(3.5, halfH + 4);
      c.lineTo(0, halfH);
      c.closePath();
      c.fillStyle = balloon.color.rim;
      c.fill();

      // 3. Balloon Body with 3D Teardrop Curvature
      c.beginPath();
      c.moveTo(0, -halfH);
      // Top-right to bottom
      c.bezierCurveTo(
        halfW * 1.15,
        -halfH * 0.7,
        halfW * 1.05,
        halfH * 0.45,
        0,
        halfH
      );
      // Bottom to top-left
      c.bezierCurveTo(
        -halfW * 1.05,
        halfH * 0.45,
        -halfW * 1.15,
        -halfH * 0.7,
        0,
        -halfH
      );
      c.closePath();

      // Fill with rich gradient for formal volumetric luster
      const grad = c.createRadialGradient(
        -halfW * 0.28,
        -halfH * 0.35,
        halfW * 0.08,
        0,
        0,
        halfW * 1.2
      );
      grad.addColorStop(0, balloon.color.highlight);
      grad.addColorStop(0.35, balloon.color.primary);
      grad.addColorStop(0.85, balloon.color.shadow);
      grad.addColorStop(1, balloon.color.rim);

      c.fillStyle = grad;
      c.shadowColor = 'rgba(0, 0, 0, 0.35)';
      c.shadowBlur = 8;
      c.shadowOffsetY = 4;
      c.fill();

      // 4. Elegant curved gloss reflection (specular studio lighting)
      c.save();
      c.beginPath();
      c.ellipse(
        -halfW * 0.38,
        -halfH * 0.38,
        halfW * 0.22,
        halfH * 0.32,
        -Math.PI / 5,
        0,
        Math.PI * 2
      );
      c.fillStyle = 'rgba(255, 255, 255, 0.45)';
      c.shadowColor = 'transparent';
      c.fill();
      c.restore();

      // Secondary soft rim sheen on the opposite side
      c.save();
      c.beginPath();
      c.arc(halfW * 0.4, halfH * 0.15, halfW * 0.3, 0, Math.PI * 0.6);
      c.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      c.lineWidth = 1.5;
      c.stroke();
      c.restore();

      c.restore();
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Handle continuous spawning while active
      if (snowflakesActive) {
        // Spawning rate: every ~140ms
        if (now - lastSpawnSnowflakeRef.current > 140) {
          spawnSnowflake();
          lastSpawnSnowflakeRef.current = now;
        }
      }

      if (balloonsActive) {
        // Spawning rate: every ~180ms
        if (now - lastSpawnBalloonRef.current > 180) {
          spawnBalloon();
          lastSpawnBalloonRef.current = now;
        }
      }

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Update and Draw Snowflakes: top to bottom
      const currentSnowflakes = snowflakesRef.current;
      const survivingSnowflakes: SnowflakeParticle[] = [];

      for (let i = 0; i < currentSnowflakes.length; i++) {
        const flake = currentSnowflakes[i];
        // Move downward
        flake.y += flake.speedY * dt;
        // Horizontal sway
        flake.x =
          flake.initialX +
          Math.sin((now / 1000) * flake.swaySpeed + flake.swayOffset) *
            flake.swayAmplitude;
        // Rotation
        flake.rotation += flake.rotationSpeed * dt;

        drawSnowflake(ctx, flake);

        // Keep if still within screen boundary (+ padding at bottom)
        if (flake.y < height + flake.size + 40) {
          survivingSnowflakes.push(flake);
        }
      }
      snowflakesRef.current = survivingSnowflakes;

      // Update and Draw Balloons: bottom to top
      const currentBalloons = balloonsRef.current;
      const survivingBalloons: BalloonParticle[] = [];

      for (let i = 0; i < currentBalloons.length; i++) {
        const balloon = currentBalloons[i];
        // Float upward
        balloon.y -= balloon.speedY * dt;
        // Sway sideways
        const swayAngle = (now / 1000) * balloon.swaySpeed + balloon.swayOffset;
        balloon.x =
          balloon.initialX + Math.sin(swayAngle) * balloon.swayAmplitude;
        // Aerodynamic tilt corresponds to horizontal velocity sway
        balloon.rotation = Math.cos(swayAngle) * balloon.rotationSway;
        balloon.stringWiggle += dt * 3.5;

        drawBalloon(ctx, balloon);

        // Keep if still within screen boundary (+ padding at top for string)
        if (balloon.y + balloon.height + balloon.stringLength > -40) {
          survivingBalloons.push(balloon);
        }
      }
      balloonsRef.current = survivingBalloons;

      // Report active counts periodically
      if (Math.random() < 0.1) {
        onSnowflakeCountChange?.(survivingSnowflakes.length);
        onBalloonCountChange?.(survivingBalloons.length);
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [
    snowflakesActive,
    balloonsActive,
    onSnowflakeCountChange,
    onBalloonCountChange,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
};
