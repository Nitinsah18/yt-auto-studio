export type VideoFormat = 'short' | 'long';

export type PaletteKey = 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';

export type SceneVisualType =
  | 'hook'
  | 'stat'
  | 'bar_chart'
  | 'timeline'
  | 'process'
  | 'compare'
  | 'code'
  | 'concept'
  | 'outro';

export interface ChartDatum {
  label: string;
  value: number;
  unit?: string;
}

export interface TimelineItem {
  marker: string;
  label: string;
  detail: string;
}

export interface CompareSide {
  heading: string;
  points: string[];
  accent?: boolean;
}

export interface SceneData {
  id: string;
  type: SceneVisualType;
  badge: string;
  headline: string;
  subtext: string;
  narration: string;
  durationSec: number;
  durationFrames: number;
  audioFile?: string; // relative to public/, e.g. "audio/scene-01.wav"
  sfxFile?: string; // relative to public/, e.g. "audio/sfx-whoosh.wav"

  // Optional payload used by specific visual templates
  statValue?: number;
  statPrefix?: string;
  statSuffix?: string;
  statLabel?: string;
  statDelta?: string;

  chartItems?: ChartDatum[];
  timelineItems?: TimelineItem[];
  steps?: string[];
  compareLeft?: CompareSide;
  compareRight?: CompareSide;

  codeLanguage?: string;
  codeLines?: string[];

  conceptCenter?: string;
  conceptNodes?: string[];
  conceptStyle?: 'network' | 'orbit' | 'wave';
}

export interface ThumbnailData {
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  accentWord: string;
  statPill?: string;
}

export type VideoCompositionProps = {
  format: VideoFormat;
  channelName: string;
  title: string;
  topic: string;
  palette: PaletteKey;
  fps: number;
  totalFrames: number;
  bgMusicFile?: string;
  bgMusicVolume: number;
  sfxVolume: number;
  scenes: SceneData[];
  thumbnail: ThumbnailData;
};
