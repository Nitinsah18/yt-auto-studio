import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

function formatNumber(n: number, target: number): string {
  if (Math.abs(target) >= 100 || Number.isInteger(target)) {
    return Math.round(n).toLocaleString('en-US');
  }
  return n.toFixed(1);
}

export const StatScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const countProgress = interpolate(frame, [6, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - Math.pow(1 - countProgress, 3);

  const target = scene.statValue ?? 100;
  const current = target * eased;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isShort ? '0 52px' : '0 140px',
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: isShort ? 26 : 20,
          letterSpacing: '0.16em',
          color: theme.primary,
          textTransform: 'uppercase',
          marginBottom: 20,
          opacity: cardPop,
        }}
      >
        {scene.badge || 'KEY METRIC'}
      </div>

      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 56 : 54,
          fontWeight: 800,
          color: theme.text,
          textAlign: 'center',
          margin: '0 0 36px 0',
          maxWidth: isShort ? 900 : 1240,
          letterSpacing: '-0.025em',
          opacity: cardPop,
        }}
      >
        {scene.headline}
      </h2>

      {/* Big Metric Glass Card */}
      <div
        style={{
          transform: `scale(${interpolate(cardPop, [0, 1], [0.88, 1])})`,
          opacity: cardPop,
          padding: isShort ? '58px 56px' : '54px 86px',
          borderRadius: 34,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          boxShadow: `0 28px 80px rgba(0,0,0,0.45), 0 0 60px ${theme.glowPrimary}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minWidth: isShort ? 860 : 880,
          maxWidth: isShort ? 940 : 1200,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: isShort ? 132 : 148,
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            background: `linear-gradient(120deg, ${theme.text} 10%, ${theme.primary} 65%, ${theme.secondary} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {scene.statPrefix ?? ''}
          {formatNumber(current, target)}
          {scene.statSuffix ?? ''}
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: isShort ? 28 : 24,
            color: theme.textMuted,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginTop: 22,
            textAlign: 'center',
          }}
        >
          {scene.statLabel || scene.subtext}
        </div>

        {/* Animated Progress Gauge */}
        <div
          style={{
            width: '100%',
            height: 14,
            borderRadius: 99,
            backgroundColor: 'rgba(255,255,255,0.09)',
            marginTop: 34,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${eased * 100}%`,
              height: '100%',
              borderRadius: 99,
              background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              boxShadow: `0 0 22px ${theme.primary}`,
            }}
          />
        </div>

        {scene.statDelta && (
          <div
            style={{
              marginTop: 28,
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: 'rgba(52, 211, 153, 0.14)',
              border: `1.5px solid ${theme.success}`,
              color: theme.success,
              fontFamily: FONT_MONO,
              fontSize: isShort ? 24 : 20,
              fontWeight: 700,
              opacity: interpolate(frame, [24, 38], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {scene.statDelta}
          </div>
        )}
      </div>
    </div>
  );
};
