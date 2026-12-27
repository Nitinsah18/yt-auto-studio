import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const ProcessScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps =
    scene.steps && scene.steps.length > 0
      ? scene.steps.slice(0, 4)
      : ['Capture input', 'Transform representation', 'Verify accuracy', 'Deliver output'];

  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const activeIdx = Math.floor((frame / 36) % steps.length);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isShort ? '0 58px' : '0 130px',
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
        {scene.badge || 'HOW IT WORKS'}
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
          flexDirection: isShort ? 'column' : 'row',
          alignItems: 'center',
          gap: isShort ? 18 : 20,
        }}
      >
        {steps.map((step, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - 8 - idx * 9),
            fps,
            config: { damping: 16, stiffness: 140 },
          });
          const isActive = idx === activeIdx;

          return (
            <React.Fragment key={idx}>
              <div
                style={{
                  flex: 1,
                  width: isShort ? '100%' : undefined,
                  minHeight: isShort ? 140 : 240,
                  padding: isShort ? '28px 34px' : '32px 28px',
                  borderRadius: 24,
                  backgroundColor: isActive ? 'rgba(20, 32, 64, 0.92)' : theme.surface,
                  border: `2px solid ${isActive ? theme.primary : theme.surfaceBorder}`,
                  boxShadow: isActive ? `0 0 38px ${theme.glowPrimary}` : '0 18px 42px rgba(0,0,0,0.3)',
                  display: 'flex',
                  flexDirection: isShort ? 'row' : 'column',
                  alignItems: isShort ? 'center' : 'flex-start',
                  gap: isShort ? 26 : 18,
                  transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${isActive ? 1.03 : 1})`,
                  opacity: pop,
                }}
              >
                <div
                  style={{
                    width: isShort ? 62 : 56,
                    height: isShort ? 62 : 56,
                    minWidth: isShort ? 62 : 56,
                    borderRadius: 16,
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                    color: '#050914',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontSize: 26,
                    fontWeight: 900,
                  }}
                >
                  {idx + 1}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isShort ? 34 : 28,
                    fontWeight: 800,
                    lineHeight: 1.22,
                    color: theme.text,
                  }}
                >
                  {step}
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isShort ? 34 : 36,
                    fontWeight: 900,
                    color: theme.primary,
                    opacity: pop,
                    transform: isShort ? 'rotate(90deg)' : undefined,
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
