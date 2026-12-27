import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const BarChartScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items =
    scene.chartItems && scene.chartItems.length > 0
      ? scene.chartItems.slice(0, 6)
      : [
          { label: 'Legacy', value: 18, unit: 'x' },
          { label: 'Modern', value: 64, unit: 'x' },
          { label: 'Next-Gen', value: 100, unit: 'x' },
        ];

  const maxVal = Math.max(1, ...items.map((i) => i.value));
  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isShort ? '0 56px' : '0 130px',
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
        }}
      >
        {scene.badge || 'DATA BREAKDOWN'}
      </div>

      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 56 : 56,
          fontWeight: 900,
          color: theme.text,
          letterSpacing: '-0.03em',
          margin: '0 0 14px 0',
          opacity: titlePop,
        }}
      >
        {scene.headline}
      </h2>

      <p
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 30 : 26,
          color: theme.textMuted,
          margin: '0 0 42px 0',
          opacity: titlePop,
        }}
      >
        {scene.subtext}
      </p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: isShort ? 28 : 24,
          padding: isShort ? 38 : 42,
          borderRadius: 28,
          backgroundColor: theme.surface,
          border: `1.5px solid ${theme.surfaceBorder}`,
          boxShadow: '0 24px 70px rgba(0,0,0,0.42)',
        }}
      >
        {items.map((item, idx) => {
          const barSpring = spring({
            frame: Math.max(0, frame - 8 - idx * 8),
            fps,
            config: { damping: 18, stiffness: 110 },
          });
          const targetPct = Math.max(4, (item.value / maxVal) * 100);
          const isTop = item.value === maxVal;
          const displayVal = item.value * Math.min(1, barSpring);

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  opacity: interpolate(barSpring, [0, 0.3], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isShort ? 32 : 28,
                    fontWeight: isTop ? 800 : 600,
                    color: isTop ? theme.text : theme.textMuted,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isShort ? 32 : 28,
                    fontWeight: 800,
                    color: isTop ? theme.primary : theme.text,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {Number.isInteger(item.value) ? Math.round(displayVal) : displayVal.toFixed(1)}
                  {item.unit ?? ''}
                </span>
              </div>

              <div
                style={{
                  width: '100%',
                  height: isShort ? 36 : 32,
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.07)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${targetPct * barSpring}%`,
                    height: '100%',
                    borderRadius: 12,
                    background: isTop
                      ? `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                      : `linear-gradient(90deg, rgba(148,163,184,0.45), ${theme.primary})`,
                    boxShadow: isTop ? `0 0 24px ${theme.glowPrimary}` : 'none',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
