import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const CompareScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const left = scene.compareLeft ?? {
    heading: 'Traditional',
    points: ['Sequential execution', 'High latency', 'Hard to scale'],
    accent: false,
  };
  const right = scene.compareRight ?? {
    heading: 'Modern',
    points: ['Massively parallel', 'Sub-millisecond speed', 'Scales effortlessly'],
    accent: true,
  };

  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const leftPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 15, stiffness: 130 } });
  const rightPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 15, stiffness: 130 } });

  const renderCard = (side: typeof left, pop: number, isHighlighted: boolean) => (
    <div
      style={{
        flex: 1,
        width: isShort ? '100%' : undefined,
        padding: isShort ? '34px 36px' : '42px 42px',
        borderRadius: 28,
        backgroundColor: isHighlighted ? 'rgba(16, 30, 58, 0.9)' : theme.surface,
        border: `2px solid ${isHighlighted ? theme.primary : 'rgba(148,163,184,0.28)'}`,
        boxShadow: isHighlighted
          ? `0 24px 70px rgba(0,0,0,0.45), 0 0 42px ${theme.glowPrimary}`
          : '0 20px 55px rgba(0,0,0,0.38)',
        transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
        opacity: pop,
        display: 'flex',
        flexDirection: 'column',
        gap: isShort ? 20 : 22,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${isHighlighted ? theme.surfaceBorder : 'rgba(255,255,255,0.1)'}`,
          paddingBottom: 18,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: isShort ? 40 : 38,
            fontWeight: 900,
            color: isHighlighted ? theme.primary : theme.text,
          }}
        >
          {side.heading}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: isShort ? 20 : 16,
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: isHighlighted ? theme.glowPrimary : 'rgba(255,255,255,0.08)',
            color: isHighlighted ? theme.primary : theme.textMuted,
            fontWeight: 700,
          }}
        >
          {isHighlighted ? 'ADVANTAGE' : 'BASELINE'}
        </span>
      </div>

      {side.points.slice(0, 4).map((pt, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16,
            fontFamily: FONT_SANS,
            fontSize: isShort ? 31 : 27,
            lineHeight: 1.32,
            color: isHighlighted ? theme.text : theme.textMuted,
            fontWeight: isHighlighted ? 600 : 500,
          }}
        >
          <span
            style={{
              color: isHighlighted ? theme.success : theme.danger,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            {isHighlighted ? '✓' : '•'}
          </span>
          <span>{pt}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isShort ? '0 54px' : '0 120px',
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: isShort ? 24 : 20,
          letterSpacing: '0.16em',
          color: theme.primary,
          textTransform: 'uppercase',
          marginBottom: 14,
          opacity: titlePop,
          textAlign: 'center',
        }}
      >
        {scene.badge || 'COMPARISON'}
      </div>

      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 56 : 56,
          fontWeight: 900,
          color: theme.text,
          letterSpacing: '-0.03em',
          margin: '0 0 42px 0',
          textAlign: 'center',
          opacity: titlePop,
        }}
      >
        {scene.headline}
      </h2>

      <div
        style={{
          display: 'flex',
          flexDirection: isShort ? 'column' : 'row',
          alignItems: 'stretch',
          gap: isShort ? 26 : 36,
          position: 'relative',
        }}
      >
        {renderCard(left, leftPop, Boolean(left.accent))}
        {renderCard(right, rightPop, right.accent !== false)}
      </div>
    </div>
  );
};
