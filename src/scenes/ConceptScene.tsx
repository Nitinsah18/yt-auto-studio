import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, type ThemePalette } from '../theme';
import type { SceneData } from '../types';

interface Props {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
}

export const ConceptScene: React.FC<Props> = ({ scene, theme, isShort }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodes =
    scene.conceptNodes && scene.conceptNodes.length > 0
      ? scene.conceptNodes.slice(0, 6)
      : ['Input', 'Memory', 'Logic', 'Signals', 'Output', 'Feedback'];
  const centerLabel = scene.conceptCenter || scene.badge || 'CORE';

  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const size = isShort ? 780 : 620;
  const cx = size / 2;
  const cy = size / 2;
  const radius = isShort ? 265 : 225;
  const rotation = frame * 0.008;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: isShort ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isShort ? 28 : 70,
        padding: isShort ? '0 44px' : '0 110px',
      }}
    >
      {/* Left / Top Text Block */}
      <div
        style={{
          flex: isShort ? undefined : 0.9,
          display: 'flex',
          flexDirection: 'column',
          alignItems: isShort ? 'center' : 'flex-start',
          textAlign: isShort ? 'center' : 'left',
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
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
          }}
        >
          {scene.badge || 'CONCEPT MAP'}
        </div>
        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: isShort ? 56 : 58,
            fontWeight: 900,
            color: theme.text,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            margin: '0 0 20px 0',
          }}
        >
          {scene.headline}
        </h2>
        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: isShort ? 30 : 27,
            lineHeight: 1.4,
            color: theme.textMuted,
            margin: 0,
            maxWidth: isShort ? 840 : 580,
          }}
        >
          {scene.subtext}
        </p>
      </div>

      {/* Animated Orbital Node Network */}
      <div
        style={{
          position: 'relative',
          width: size,
          height: size,
          minWidth: size,
          transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])})`,
          opacity: pop,
        }}
      >
        <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
          {/* Concentric rings */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={theme.surfaceBorder}
            strokeWidth="2"
            strokeDasharray="10 10"
          />
          <circle
            cx={cx}
            cy={cy}
            r={radius * 0.58}
            fill="none"
            stroke={theme.secondary}
            strokeWidth="1.5"
            opacity="0.35"
          />

          {/* Connecting lines + moving signal dots */}
          {nodes.map((_, i) => {
            const angle = (i / nodes.length) * Math.PI * 2 + rotation;
            const nx = cx + Math.cos(angle) * radius;
            const ny = cy + Math.sin(angle) * radius;
            const pulseT = (frame * 0.025 + i * 0.25) % 1;
            const px = cx + (nx - cx) * pulseT;
            const py = cy + (ny - cy) * pulseT;

            return (
              <g key={i}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={nx}
                  y2={ny}
                  stroke={theme.primary}
                  strokeWidth="2"
                  opacity="0.45"
                />
                <circle cx={px} cy={py} r="6" fill={theme.accent} />
              </g>
            );
          })}
        </svg>

        {/* Center Core Hub */}
        <div
          style={{
            position: 'absolute',
            left: cx,
            top: cy,
            transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame / 12) * 0.04})`,
            width: isShort ? 196 : 168,
            height: isShort ? 196 : 168,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            boxShadow: `0 0 54px ${theme.glowPrimary}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: 16,
            fontFamily: FONT_SANS,
            fontSize: isShort ? 28 : 24,
            fontWeight: 900,
            color: '#050914',
            lineHeight: 1.1,
          }}
        >
          {centerLabel}
        </div>

        {/* Orbiting Nodes */}
        {nodes.map((node, i) => {
          const angle = (i / nodes.length) * Math.PI * 2 + rotation;
          const nx = cx + Math.cos(angle) * radius;
          const ny = cy + Math.sin(angle) * radius;

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: nx,
                top: ny,
                transform: 'translate(-50%, -50%)',
                padding: isShort ? '14px 24px' : '12px 20px',
                borderRadius: 999,
                backgroundColor: 'rgba(8, 14, 30, 0.92)',
                border: `2px solid ${theme.primary}`,
                boxShadow: `0 0 24px ${theme.glowPrimary}`,
                fontFamily: FONT_MONO,
                fontSize: isShort ? 24 : 20,
                fontWeight: 700,
                color: theme.text,
                whiteSpace: 'nowrap',
              }}
            >
              {node}
            </div>
          );
        })}
      </div>
    </div>
  );
};
