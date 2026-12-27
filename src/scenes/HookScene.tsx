import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const HookScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringProgress = spring({ frame, fps, config: { damping: 20, stiffness: 90 } });
  const badgePop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 180 } });
  const titlePop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 15, stiffness: 140 } });
  const subPop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 18, stiffness: 120 } });

  const pulse = 1 + Math.sin(frame / 14) * 0.04;
  const spin = frame * 0.6;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: isShort ? '0 44px' : '0 120px',
      }}
    >
      {/* Animated Orbital Impact Rings */}
      <svg
        width={isShort ? 760 : 920}
        height={isShort ? 760 : 920}
        viewBox="0 0 600 600"
        style={{
          position: 'absolute',
          opacity: interpolate(ringProgress, [0, 1], [0, 0.38]),
          transform: `scale(${interpolate(ringProgress, [0, 1], [0.5, 1]) * pulse})`,
        }}
      >
        <circle
          cx="300"
          cy="300"
          r="190"
          fill="none"
          stroke={theme.primary}
          strokeWidth="2"
          strokeDasharray="18 14"
          transform={`rotate(${spin} 300 300)`}
        />
        <circle
          cx="300"
          cy="300"
          r="250"
          fill="none"
          stroke={theme.secondary}
          strokeWidth="1.5"
          strokeDasharray="6 18"
          transform={`rotate(${-spin * 0.7} 300 300)`}
        />
        <circle cx="300" cy="300" r="130" fill={theme.glowPrimary} opacity="0.22" />
      </svg>

      {/* Kicker Badge */}
      <div
        style={{
          transform: `translateY(${interpolate(badgePop, [0, 1], [20, 0])}px) scale(${badgePop})`,
          opacity: badgePop,
          padding: isShort ? '14px 30px' : '10px 26px',
          borderRadius: 999,
          background: `linear-gradient(90deg, ${theme.glowPrimary}, ${theme.glowSecondary})`,
          border: `1.5px solid ${theme.primary}`,
          fontFamily: FONT_MONO,
          fontSize: isShort ? 28 : 22,
          fontWeight: 700,
          letterSpacing: '0.18em',
          color: theme.primary,
          textTransform: 'uppercase',
          marginBottom: isShort ? 38 : 28,
          zIndex: 2,
        }}
      >
        {scene.badge || 'DEEP DIVE'}
      </div>

      {/* Main Kinetic Headline */}
      <h1
        style={{
          transform: `translateY(${interpolate(titlePop, [0, 1], [44, 0])}px) scale(${interpolate(titlePop, [0, 1], [0.92, 1])})`,
          opacity: titlePop,
          fontFamily: FONT_SANS,
          fontSize: isShort ? 86 : 92,
          fontWeight: 900,
          lineHeight: 1.04,
          letterSpacing: '-0.035em',
          margin: 0,
          maxWidth: isShort ? 940 : 1480,
          color: theme.text,
          textShadow: `0 10px 42px ${theme.glowPrimary}`,
          zIndex: 2,
        }}
      >
        {scene.headline}
      </h1>

      {/* Accent Bar */}
      <div
        style={{
          width: interpolate(titlePop, [0, 1], [0, isShort ? 220 : 280]),
          height: 8,
          borderRadius: 99,
          margin: isShort ? '36px 0' : '30px 0',
          background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
          boxShadow: `0 0 28px ${theme.primary}`,
          zIndex: 2,
        }}
      />

      {/* Subtitle */}
      <p
        style={{
          transform: `translateY(${interpolate(subPop, [0, 1], [24, 0])}px)`,
          opacity: subPop,
          fontFamily: FONT_SANS,
          fontSize: isShort ? 38 : 34,
          fontWeight: 500,
          lineHeight: 1.38,
          color: theme.textMuted,
          margin: 0,
          maxWidth: isShort ? 840 : 1120,
          zIndex: 2,
        }}
      >
        {scene.subtext}
      </p>
    </div>
  );
};
