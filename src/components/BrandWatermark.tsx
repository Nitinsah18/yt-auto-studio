import React from 'react';
import { FONT_MONO, type ThemePalette } from '../theme';

interface BrandWatermarkProps {
  channelName: string;
  theme: ThemePalette;
  isShort: boolean;
}

export const BrandWatermark: React.FC<BrandWatermarkProps> = ({
  channelName,
  theme,
  isShort,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: isShort ? 116 : 74,
        left: isShort ? 56 : 72,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: isShort ? '10px 20px' : '8px 16px',
        borderRadius: 999,
        backgroundColor: 'rgba(8, 12, 26, 0.72)',
        border: `1.5px solid ${theme.surfaceBorder}`,
        backdropFilter: 'blur(8px)',
        zIndex: 35,
      }}
    >
      <div
        style={{
          width: isShort ? 12 : 10,
          height: isShort ? 12 : 10,
          borderRadius: '50%',
          backgroundColor: theme.primary,
          boxShadow: `0 0 14px ${theme.primary}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: isShort ? 22 : 16,
          fontWeight: 700,
          letterSpacing: '0.16em',
          color: theme.text,
          textTransform: 'uppercase',
        }}
      >
        {channelName}
      </span>
    </div>
  );
};
