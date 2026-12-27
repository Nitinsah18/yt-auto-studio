import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { ThemePalette } from '../theme';

interface BackgroundProps {
  theme: ThemePalette;
  isShort: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  alpha: number;
}

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const Background: React.FC<BackgroundProps> = ({ theme, isShort }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  const particles = useMemo<Particle[]>(() => {
    const count = isShort ? 28 : 38;
    return Array.from({ length: count }, (_, i) => ({
      x: seeded(i + 1) * 100,
      y: seeded(i + 101) * 100,
      size: 2 + seeded(i + 201) * 4,
      speed: 0.6 + seeded(i + 301) * 1.6,
      phase: seeded(i + 401) * Math.PI * 2,
      alpha: 0.14 + seeded(i + 501) * 0.28,
    }));
  }, [isShort]);

  const orb1X = 18 + Math.sin(t * 0.35) * 10;
  const orb1Y = 22 + Math.cos(t * 0.28) * 8;
  const orb2X = 82 + Math.cos(t * 0.32) * 9;
  const orb2Y = 76 + Math.sin(t * 0.25) * 9;

  const gridSpacing = isShort ? 72 : 84;
  const gridOffset = (t * 14) % gridSpacing;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${theme.bg} 0%, ${theme.bgAlt} 52%, ${theme.bg} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Drifting Ambient Gradient Orbs */}
      <div
        style={{
          position: 'absolute',
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: isShort ? 820 : 980,
          height: isShort ? 820 : 980,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.glowPrimary} 0%, transparent 66%)`,
          filter: 'blur(30px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: isShort ? 760 : 920,
          height: isShort ? 760 : 920,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.glowSecondary} 0%, transparent 68%)`,
          filter: 'blur(36px)',
        }}
      />

      {/* Animated Technical Grid */}
      <svg
        width={width}
        height={height}
        style={{ position: 'absolute', inset: 0, opacity: 0.22 }}
      >
        <defs>
          <pattern
            id="techGrid"
            width={gridSpacing}
            height={gridSpacing}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0 ${gridOffset})`}
          >
            <path
              d={`M ${gridSpacing} 0 L 0 0 0 ${gridSpacing}`}
              fill="none"
              stroke={theme.surfaceBorder}
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.8" fill={theme.primary} opacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#techGrid)" />
      </svg>

      {/* Floating Signal Particles */}
      {particles.map((p, idx) => {
        const yPos = (p.y - t * p.speed * 1.4 + 120) % 100;
        const xDrift = Math.sin(t * 0.8 + p.phase) * 1.2;
        const pulse = 0.65 + 0.35 * Math.sin(t * 2 + p.phase);
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${p.x + xDrift}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: idx % 2 === 0 ? theme.primary : theme.secondary,
              opacity: p.alpha * pulse,
              boxShadow: `0 0 ${p.size * 3}px ${idx % 2 === 0 ? theme.primary : theme.secondary}`,
            }}
          />
        );
      })}

      {/* Subtle Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 48%, rgba(2, 4, 10, 0.72) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
