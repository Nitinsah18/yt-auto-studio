import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
  channelName: string;
}

export const OutroScene: React.FC<Props> = ({ scene, theme, isShort, channelName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const btnPop = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 12, stiffness: 160 } });
  const pulse = 1 + Math.sin(frame / 10) * 0.035;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: isShort ? '0 58px' : '0 140px',
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: isShort ? 24 : 20,
          letterSpacing: '0.18em',
          color: theme.primary,
          textTransform: 'uppercase',
          marginBottom: 20,
          opacity: pop,
        }}
      >
        {scene.badge || 'KEY TAKEAWAY'}
      </div>

      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 68 : 74,
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.08,
          color: theme.text,
          margin: '0 0 24px 0',
          maxWidth: isShort ? 920 : 1320,
          transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
          opacity: pop,
        }}
      >
        {scene.headline}
      </h2>

      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 34 : 30,
          color: theme.textMuted,
          lineHeight: 1.4,
          margin: '0 0 48px 0',
          maxWidth: isShort ? 820 : 1040,
          opacity: pop,
        }}
      >
        {scene.subtext}
      </p>

      {/* Subscribe CTA Pill */}
      <div
        style={{
          transform: `scale(${btnPop * pulse})`,
          opacity: btnPop,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          padding: isShort ? '24px 54px' : '22px 52px',
          borderRadius: 999,
          background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
          boxShadow: `0 18px 58px ${theme.glowPrimary}`,
          color: '#050914',
          fontFamily: FONT_SANS,
          fontSize: isShort ? 36 : 32,
          fontWeight: 900,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        <span>▶</span>
        <span>Subscribe to {channelName}</span>
      </div>
    </div>
  );
};
