import type { VideoCompositionProps } from './types';

export const SAMPLE_SHORT_PROPS: VideoCompositionProps = {
  format: 'short',
  channelName: 'SIGNAL LAB',
  title: 'Why GPUs Crushed CPUs at AI',
  topic: 'The real reason GPUs crushed CPUs at artificial intelligence',
  palette: 'cyan',
  fps: 30,
  totalFrames: 750,
  bgMusicVolume: 0.06,
  sfxVolume: 0.14,
  thumbnail: {
    kicker: 'AI EXPLAINED',
    headlineTop: 'WHY GPUs',
    headlineBottom: 'BEAT CPUs',
    accentWord: '10,000+ CORES',
    statPill: '100x FASTER',
  },
  scenes: [
    {
      id: 'scene-01',
      type: 'hook',
      badge: 'AI HARDWARE',
      headline: 'Why GPUs Crushed CPUs at AI',
      subtext: 'It is not about clock speed. It is about parallelism.',
      narration:
        'Every modern AI model runs on GPUs instead of CPUs. The reason comes down to one simple math trick.',
      durationSec: 6,
      durationFrames: 180,
    },
    {
      id: 'scene-02',
      type: 'compare',
      badge: 'ARCHITECTURE',
      headline: 'Built for Totally Different Jobs',
      subtext: 'Complex logic versus massive matrix math.',
      narration:
        'A CPU has a few brilliant cores built for tricky decisions. A GPU packs thousands of simple cores built for raw parallel math.',
      durationSec: 7,
      durationFrames: 210,
      compareLeft: {
        heading: 'CPU',
        points: ['8 to 64 fast cores', 'Great at sequential logic', 'Built for general tasks'],
        accent: false,
      },
      compareRight: {
        heading: 'GPU',
        points: ['10,000+ parallel cores', 'Built for matrix multiply', 'Feeds neural nets fast'],
        accent: true,
      },
    },
    {
      id: 'scene-03',
      type: 'bar_chart',
      badge: 'PARALLEL POWER',
      headline: 'Relative Matrix Throughput',
      subtext: 'Illustrative comparison for deep learning workloads.',
      narration:
        'Because neural networks are giant grids of matrix multiplication, GPUs chew through training steps dozens of times faster.',
      durationSec: 7,
      durationFrames: 210,
      chartItems: [
        { label: 'Desktop CPU', value: 1, unit: 'x' },
        { label: 'Server CPU', value: 6, unit: 'x' },
        { label: 'AI GPU', value: 65, unit: 'x' },
      ],
    },
    {
      id: 'scene-04',
      type: 'outro',
      badge: 'THE TAKEAWAY',
      headline: 'Scale Beats Raw Single-Core Speed',
      subtext: 'Follow for daily visual explainers on tech, AI, and science.',
      narration:
        'In AI, thousands of simple workers beat one genius every single time. Subscribe for tomorrow’s breakdown.',
      durationSec: 5,
      durationFrames: 150,
    },
  ],
};

export const SAMPLE_LONG_PROPS: VideoCompositionProps = {
  ...SAMPLE_SHORT_PROPS,
  format: 'long',
  title: 'How Large Language Models Actually Work (Visually Explained)',
  topic: 'How Large Language Models Actually Think: From Tokens to Attention',
  palette: 'violet',
  scenes: [
    SAMPLE_SHORT_PROPS.scenes[0],
    {
      id: 'scene-02-concept',
      type: 'concept',
      badge: 'CORE SYSTEM',
      headline: 'Everything Starts With Tokens',
      subtext: 'Language gets translated into high-dimensional numbers before any reasoning happens.',
      narration:
        'First, text is broken into subword tokens and mapped into vectors that capture meaning and context.',
      durationSec: 7,
      durationFrames: 210,
      conceptCenter: 'TOKENS',
      conceptNodes: ['Words', 'Vectors', 'Context', 'Attention', 'Layers', 'Output'],
    },
    {
      id: 'scene-03-code',
      type: 'code',
      badge: 'ATTENTION MATH',
      headline: 'Self-Attention in Four Lines',
      subtext: 'How every word scores every other word.',
      narration:
        'At the heart of a transformer sits scaled dot-product attention, weighting every token against every other token in parallel.',
      durationSec: 7,
      durationFrames: 210,
      codeLanguage: 'pseudocode',
      codeLines: [
        'const tokens = tokenize(prompt);',
        'const vectors = embed(tokens);',
        'const weights = softmax((Q @ K.T) / sqrt(d));',
        'return weights @ V; // contextualized signal',
      ],
    },
    SAMPLE_SHORT_PROPS.scenes[3],
  ],
  totalFrames: 750,
};
