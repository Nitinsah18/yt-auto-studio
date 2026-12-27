import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { ThemePalette } from '../theme';
import type { SceneData } from '../types';
import { HookScene } from '../scenes/HookScene';
import { StatScene } from '../scenes/StatScene';
import { BarChartScene } from '../scenes/BarChartScene';
import { TimelineScene } from '../scenes/TimelineScene';
import { ProcessScene } from '../scenes/ProcessScene';
import { CompareScene } from '../scenes/CompareScene';
import { CodeScene } from '../scenes/CodeScene';
import { ConceptScene } from '../scenes/ConceptScene';
import { OutroScene } from '../scenes/OutroScene';

interface SceneVisualProps {
  scene: SceneData;
  theme: ThemePalette;
  isShort: boolean;
  channelName: string;
}

export const SceneVisual: React.FC<SceneVisualProps> = ({
  scene,
  theme,
  isShort,
  channelName,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Crisp enter & subtle exit transition on every scene
  const enterOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(
    frame,
    [Math.max(0, durationInFrames - 8), durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const enterScale = interpolate(frame, [0, 10], [0.97, 1], { extrapolateRight: 'clamp' });

  const renderContent = () => {
    switch (scene.type) {
      case 'hook':
        return <HookScene scene={scene} theme={theme} isShort={isShort} />;
      case 'stat':
        return <StatScene scene={scene} theme={theme} isShort={isShort} />;
      case 'bar_chart':
        return <BarChartScene scene={scene} theme={theme} isShort={isShort} />;
      case 'timeline':
        return <TimelineScene scene={scene} theme={theme} isShort={isShort} />;
      case 'process':
        return <ProcessScene scene={scene} theme={theme} isShort={isShort} />;
      case 'compare':
        return <CompareScene scene={scene} theme={theme} isShort={isShort} />;
      case 'code':
        return <CodeScene scene={scene} theme={theme} isShort={isShort} />;
      case 'concept':
        return <ConceptScene scene={scene} theme={theme} isShort={isShort} />;
      case 'outro':
        return (
          <OutroScene
            scene={scene}
            theme={theme}
            isShort={isShort}
            channelName={channelName}
          />
        );
      default:
        return <HookScene scene={scene} theme={theme} isShort={isShort} />;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: isShort ? 170 : 100,
        bottom: isShort ? 380 : 165,
        left: 0,
        right: 0,
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `scale(${enterScale})`,
      }}
    >
      {renderContent()}
    </div>
  );
};
