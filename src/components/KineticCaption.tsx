import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_SANS, type ThemePalette } from '../theme';

interface KineticCaptionProps {
  text: string;
  durationFrames: number;
  theme: ThemePalette;
  isShort: boolean;
}

/**
 * Splits narration text into readable punchy chunks and highlights the active word
 * proportionally across the scene's audio duration.
 */
export const KineticCaption: React.FC<KineticCaptionProps> = ({
  text,
  durationFrames,
  theme,
  isShort,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cleanText = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = useMemo(() => cleanText.split(' ').filter(Boolean), [cleanText]);
  const wordsPerChunk = isShort ? 5 : 9;

  if (words.length === 0) return null;

  // Give slight lead/trail buffer matching audio padding
  const effectiveDuration = Math.max(12, durationFrames - 8);
  const progress = Math.min(0.9999, Math.max(0, (frame - 2) / effectiveDuration));
  const activeWordIdx = Math.floor(progress * words.length);
  const chunkIdx = Math.floor(activeWordIdx / wordsPerChunk);
  const chunkStart = chunkIdx * wordsPerChunk;
  const chunkWords = words.slice(chunkStart, chunkStart + wordsPerChunk);

  const chunkFrameStart = Math.floor((chunkStart / words.length) * effectiveDuration);
  const pop = spring({
    frame: Math.max(0, frame - chunkFrameStart),
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.7 },
  });

  const translateY = interpolate(pop, [0, 1], [14, 0]);
  const opacity = interpolate(pop, [0, 1], [0.25, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        // Respect YouTube Shorts bottom overlay safe zone
        bottom: isShort ? 230 : 54,
        left: isShort ? 52 : 120,
        right: isShort ? 52 : 120,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          padding: isShort ? '20px 30px' : '16px 32px',
          borderRadius: 22,
          backgroundColor: 'rgba(4, 7, 16, 0.84)',
          border: `1.5px solid ${theme.surfaceBorder}`,
          boxShadow: `0 18px 46px rgba(0, 0, 0, 0.55)`,
          maxWidth: isShort ? 960 : 1480,
          textAlign: 'center',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: isShort ? 13 : 12,
          rowGap: 6,
        }}
      >
        {chunkWords.map((word, idx) => {
          const globalIdx = chunkStart + idx;
          const isCurrent = globalIdx === activeWordIdx;
          const isPast = globalIdx < activeWordIdx;
          return (
            <span
              key={`${chunkIdx}-${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: isShort ? 44 : 34,
                fontWeight: isCurrent ? 900 : 700,
                lineHeight: 1.22,
                letterSpacing: '-0.015em',
                color: isCurrent
                  ? theme.primary
                  : isPast
                    ? theme.text
                    : 'rgba(248, 250, 252, 0.65)',
                textShadow: isCurrent ? `0 0 24px ${theme.glowPrimary}` : 'none',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
