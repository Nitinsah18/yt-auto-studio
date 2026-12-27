import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const CodeScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines =
    scene.codeLines && scene.codeLines.length > 0
      ? scene.codeLines.slice(0, 10)
      : [
          'const tokens = tokenize(prompt);',
          'const vectors = embed(tokens);',
          'const weights = softmax(Q * K.T / sqrt(d));',
          'return weights * V; // attention output',
        ];

  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const visibleLines = Math.min(lines.length, Math.max(1, Math.floor((frame - 6) / 14) + 1));

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isShort ? '0 52px' : '0 130px',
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
        {scene.badge || 'SYSTEM LOGIC'}
      </div>

      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: isShort ? 54 : 54,
          fontWeight: 900,
          color: theme.text,
          letterSpacing: '-0.03em',
          margin: '0 0 34px 0',
          opacity: titlePop,
        }}
      >
        {scene.headline}
      </h2>

      {/* Terminal / Code Window */}
      <div
        style={{
          borderRadius: 26,
          overflow: 'hidden',
          backgroundColor: 'rgba(6, 10, 22, 0.94)',
          border: `2px solid ${theme.surfaceBorder}`,
          boxShadow: `0 28px 80px rgba(0,0,0,0.55), 0 0 46px ${theme.glowPrimary}`,
          transform: `scale(${0.94 + titlePop * 0.06})`,
          opacity: titlePop,
        }}
      >
        {/* Window Chrome */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 26px',
            backgroundColor: 'rgba(255,255,255,0.04)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FB7185' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FBBF24' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#34D399' }} />
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: isShort ? 20 : 17,
              color: theme.textMuted,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            {scene.codeLanguage || 'pseudocode'}
          </div>
        </div>

        {/* Code Body */}
        <div
          style={{
            padding: isShort ? '34px 30px' : '40px 42px',
            display: 'flex',
            flexDirection: 'column',
            gap: isShort ? 18 : 16,
          }}
        >
          {lines.map((line, idx) => {
            const shown = idx < visibleLines;
            const isActive = idx === visibleLines - 1;
            const isComment = line.trim().startsWith('//') || line.trim().startsWith('#');

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '8px 14px',
                  borderRadius: 10,
                  backgroundColor: isActive ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                  borderLeft: `3px solid ${isActive ? theme.primary : 'transparent'}`,
                  opacity: shown ? 1 : 0.12,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isShort ? 24 : 22,
                    color: 'rgba(148,163,184,0.55)',
                    width: 34,
                    textAlign: 'right',
                    userSelect: 'none',
                  }}
                >
                  {idx + 1}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isShort ? 28 : 27,
                    fontWeight: isActive ? 700 : 500,
                    color: isComment ? theme.accent : isActive ? theme.primary : theme.text,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {line}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
