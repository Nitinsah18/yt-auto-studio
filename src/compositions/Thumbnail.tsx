import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT_MONO, FONT_SANS, PALETTES } from '../theme';
import type { VideoCompositionProps } from '../types';

export const Thumbnail: React.FC<VideoCompositionProps> = ({
  channelName,
  palette,
  thumbnail,
}) => {
  const theme = PALETTES[palette] ?? PALETTES.cyan;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.bgAlt} 60%, ${theme.bg} 100%)`,
        overflow: 'hidden',
        padding: '62px 72px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Dramatic Right Glow & Rings */}
      <div
        style={{
          position: 'absolute',
          right: -120,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.glowPrimary} 0%, transparent 66%)`,
        }}
      />
      <svg
        width="560"
        height="560"
        viewBox="0 0 500 500"
        style={{ position: 'absolute', right: -40, top: 80, opacity: 0.48 }}
      >
        <circle
          cx="250"
          cy="250"
          r="190"
          fill="none"
          stroke={theme.primary}
          strokeWidth="5"
          strokeDasharray="24 16"
        />
        <circle
          cx="250"
          cy="250"
          r="128"
          fill="none"
          stroke={theme.secondary}
          strokeWidth="4"
        />
        <circle cx="250" cy="250" r="64" fill={theme.primary} opacity="0.28" />
        <circle cx="250" cy="250" r="22" fill={theme.primary} />
      </svg>

      {/* Subtle grid */}
      <svg width="1280" height="720" style={{ position: 'absolute', inset: 0, opacity: 0.16 }}>
        <defs>
          <pattern id="thumbGrid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={theme.surfaceBorder}
              strokeWidth="1.2"
            />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#thumbGrid)" />
      </svg>

      {/* Top Row: Channel + Kicker */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 2,
        }}
      >
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: theme.primary,
            color: '#050914',
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {thumbnail.kicker}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: theme.textMuted,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          {channelName}
        </div>
      </div>

      {/* Main High-Contrast Headline */}
      <div style={{ zIndex: 2, maxWidth: 960 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: '-0.04em',
            color: theme.text,
            textTransform: 'uppercase',
          }}
        >
          {thumbnail.headlineTop}
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 102,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: theme.primary,
            textTransform: 'uppercase',
            textShadow: `0 0 42px ${theme.glowPrimary}`,
          }}
        >
          {thumbnail.headlineBottom}
        </div>
      </div>

      {/* Bottom Row: Accent Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          zIndex: 2,
        }}
      >
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 16,
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            border: `2px solid ${theme.primary}`,
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: theme.text,
            letterSpacing: '0.06em',
          }}
        >
          {thumbnail.accentWord}
        </div>
        {thumbnail.statPill && (
          <div
            style={{
              padding: '14px 28px',
              borderRadius: 16,
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: `1.5px solid ${theme.surfaceBorder}`,
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 700,
              color: theme.accent,
            }}
          >
            {thumbnail.statPill}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
