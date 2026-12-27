import React from 'react';
import { Composition, type CalculateMetadataFunction } from 'remotion';
import { TechVideo } from './compositions/TechVideo';
import { Thumbnail } from './compositions/Thumbnail';
import { SAMPLE_LONG_PROPS, SAMPLE_SHORT_PROPS } from './sampleProps';
import type { VideoCompositionProps } from './types';

const calculateVideoMetadata: CalculateMetadataFunction<VideoCompositionProps> = ({
  props,
}) => {
  const sumFrames = props.scenes.reduce(
    (acc, s) => acc + Math.max(15, Math.round(s.durationFrames)),
    0,
  );
  return {
    fps: props.fps || 30,
    durationInFrames: Math.max(30, sumFrames || props.totalFrames || 300),
    props,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition<any, VideoCompositionProps>
        id="TechShort"
        component={TechVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={SAMPLE_SHORT_PROPS.totalFrames}
        defaultProps={SAMPLE_SHORT_PROPS}
        calculateMetadata={calculateVideoMetadata}
      />
      <Composition<any, VideoCompositionProps>
        id="TechLong"
        component={TechVideo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={SAMPLE_LONG_PROPS.totalFrames}
        defaultProps={SAMPLE_LONG_PROPS}
        calculateMetadata={calculateVideoMetadata}
      />
      <Composition<any, VideoCompositionProps>
        id="TechThumbnail"
        component={Thumbnail}
        width={1280}
        height={720}
        fps={30}
        durationInFrames={1}
        defaultProps={SAMPLE_LONG_PROPS}
      />
    </>
  );
};
