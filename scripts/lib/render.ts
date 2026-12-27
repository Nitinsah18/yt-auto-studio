import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import type { VideoCompositionProps } from '../../src/types';
import { PUBLIC_DIR, ROOT_DIR } from './config';

export interface RenderResult {
  videoPath: string;
  thumbnailPath: string;
}

export async function renderVideoAndThumbnail(
  props: VideoCompositionProps,
  outputDir: string,
  slug: string,
): Promise<RenderResult> {
  fs.mkdirSync(outputDir, { recursive: true });
  const entryPoint = path.join(ROOT_DIR, 'src/index.ts');

  console.log('[render] Bundling Remotion compositions...');
  const serveUrl = await bundle({
    entryPoint,
    publicDir: PUBLIC_DIR,
  });

  const videoCompId = props.format === 'short' ? 'TechShort' : 'TechLong';
  const inputProps = props as unknown as Record<string, unknown>;

  console.log(`[render] Selecting composition "${videoCompId}"...`);
  const videoComp = await selectComposition({
    serveUrl,
    id: videoCompId,
    inputProps,
  });

  const videoPath = path.join(outputDir, `${slug}.mp4`);
  console.log(
    `[render] Rendering ${videoComp.durationInFrames} frames (${(videoComp.durationInFrames / videoComp.fps).toFixed(1)}s) to ${videoPath}...`,
  );

  let lastLoggedPct = -10;
  await renderMedia({
    composition: videoComp,
    serveUrl,
    codec: 'h264',
    pixelFormat: 'yuv420p',
    outputLocation: videoPath,
    inputProps,
    crf: 22,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct >= lastLoggedPct + 10) {
        lastLoggedPct = pct;
        console.log(`[render] Video progress: ${pct}%`);
      }
    },
  });

  // Render crisp 1280x720 custom thumbnail via Remotion
  const thumbComp = await selectComposition({
    serveUrl,
    id: 'TechThumbnail',
    inputProps,
  });
  const thumbnailPath = path.join(outputDir, `${slug}-thumb.png`);
  console.log(`[render] Rendering thumbnail to ${thumbnailPath}...`);
  await renderStill({
    composition: thumbComp,
    serveUrl,
    output: thumbnailPath,
    inputProps,
  });

  return { videoPath, thumbnailPath };
}
