import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { ThemePalette } from '../theme';
import { FONT_MONO } from '../theme';

interface ProgressBarProps {
  theme: ThemePalette;
  isShort: boolean;
  sceneIndex: number;
  sceneCount: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  theme,
  isShort,
  sceneIndex,
  sceneCount,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames - 1)) * 100));

  return (
    <div
      style={{
        position: 'absolute',
        top: isShort ? 58 : 34,
        left: isShort ? 56 : 72,
        right: isShort ? 56 : 72,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_MONO,
          fontSize: isShort ? 22 : 18,
          color: theme.textMuted,
          letterSpacing: '0.1em',
        }}
      >
        <span>
          CH {String(sceneIndex + 1).padStart(2, '0')} / {String(sceneCount).padStart(2, '0')}
        </span>
        <span style={{ color: theme.primary }}>{Math.round(pct)}%</span>
      </div>
      <div
        style={{
          width: '100%',
          height: isShort ? 8 : 6,
          borderRadius: 99,
          backgroundColor: 'rgba(255,255,255,0.10)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: 99,
            background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
            boxShadow: `0 0 18px ${theme.primary}`,
          }}
        />
      </div>
    </div>
  );
};
