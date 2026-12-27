import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const TimelineScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items =
    scene.timelineItems && scene.timelineItems.length > 0
      ? scene.timelineItems.slice(0, 4)
      : [
          { marker: 'STEP 1', label: 'Signal Enters', detail: 'Raw data is encoded.' },
          { marker: 'STEP 2', label: 'Processing', detail: 'Parallel layers extract patterns.' },
          { marker: 'STEP 3', label: 'Output', detail: 'Result delivered in milliseconds.' },
        ];

  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const lineProgress = interpolate(frame, [10, 10 + items.length * 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
        {scene.badge || 'TIMELINE'}
      </div>
      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 56 : 56,
          fontWeight: 900,
          color: theme.text,
          margin: '0 0 46px 0',
          letterSpacing: '-0.03em',
          opacity: titlePop,
        }}
      >
        {scene.headline}
      </h2>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: isShort ? 'column' : 'row',
          gap: isShort ? 34 : 30,
        }}
      >
        {/* Connector Line */}
        {isShort ? (
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 28,
              bottom: 28,
              width: 4,
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: 4,
            }}
          >
            <div
              style={{
                width: '100%',
                height: `${lineProgress * 100}%`,
                background: `linear-gradient(180deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 0 18px ${theme.primary}`,
              }}
            />
          </div>
        ) : (
          <div
            style={{
              position: 'absolute',
              left: 24,
              right: 24,
              top: 32,
              height: 4,
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: 4,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${lineProgress * 100}%`,
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 0 18px ${theme.primary}`,
              }}
            />
          </div>
        )}

        {items.map((item, idx) => {
          const itemPop = spring({
            frame: Math.max(0, frame - 8 - idx * 12),
            fps,
            config: { damping: 16, stiffness: 150 },
          });

          return (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: isShort ? 'row' : 'column',
                alignItems: isShort ? 'center' : 'flex-start',
                gap: isShort ? 26 : 22,
                transform: `translateY(${interpolate(itemPop, [0, 1], [26, 0])}px)`,
                opacity: itemPop,
                zIndex: 2,
              }}
            >
              {/* Node Circle */}
              <div
                style={{
                  width: 68,
                  height: 68,
                  minWidth: 68,
                  borderRadius: '50%',
                  backgroundColor: theme.bgAlt,
                  border: `3px solid ${theme.primary}`,
                  boxShadow: `0 0 26px ${theme.glowPrimary}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 800,
                  color: theme.primary,
                }}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div
                style={{
                  flex: 1,
                  width: '100%',
                  padding: isShort ? '26px 28px' : '28px 26px',
                  borderRadius: 22,
                  backgroundColor: theme.surface,
                  border: `1.5px solid ${theme.surfaceBorder}`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isShort ? 22 : 18,
                    color: theme.secondary,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    marginBottom: 8,
                  }}
                >
                  {item.marker}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isShort ? 34 : 28,
                    fontWeight: 800,
                    color: theme.text,
                    marginBottom: 8,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isShort ? 26 : 21,
                    lineHeight: 1.38,
                    color: theme.textMuted,
                  }}
                >
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
