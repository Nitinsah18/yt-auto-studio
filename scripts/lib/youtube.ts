import fs from 'node:fs';
import { google } from 'googleapis';
import type { VideoFormat } from '../../src/types';
import type { AppConfig } from './config';

export interface UploadMetadata {
  title: string;
  description: string;
  tags: string[];
  format: VideoFormat;
}

export interface UploadResult {
  videoId: string;
  url: string;
  thumbnailUploaded: boolean;
}

function getYouTubeClient(config: AppConfig) {
  if (!config.youtubeClientId || !config.youtubeClientSecret || !config.youtubeRefreshToken) {
    throw new Error(
      'Missing YouTube OAuth credentials (YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN). Run `npm run token` locally to generate a refresh token.',
    );
  }

  const oauth2 = new google.auth.OAuth2(
    config.youtubeClientId,
    config.youtubeClientSecret,
  );
  oauth2.setCredentials({ refresh_token: config.youtubeRefreshToken });

  return google.youtube({ version: 'v3', auth: oauth2 });
}

export async function uploadVideoToYouTube(
  config: AppConfig,
  videoPath: string,
  thumbnailPath: string,
  meta: UploadMetadata,
): Promise<UploadResult> {
  const youtube = getYouTubeClient(config);

  let finalTitle = meta.title.trim();
  let finalDescription = meta.description.trim();

  if (meta.format === 'short') {
    if (!/#shorts\b/i.test(finalTitle) && finalTitle.length <= 90) {
      finalTitle = `${finalTitle} #Shorts`;
    }
    if (!/#shorts\b/i.test(finalDescription)) {
      finalDescription = `${finalDescription}\n\n#Shorts #Tech #AI #Science`;
    }
  }

  finalTitle = finalTitle.slice(0, 100);
  const tags = Array.from(
    new Set([
      ...meta.tags.map((t) => t.replace(/^#/, '').trim()).filter(Boolean),
      'tech',
      'science',
      'ai',
      'explainer',
      ...(meta.format === 'short' ? ['shorts'] : []),
    ]),
  ).slice(0, 20);

  console.log(`[youtube] Uploading "${finalTitle}" (${config.privacyStatus})...`);
  const insertRes = await youtube.videos.insert({
    part: ['snippet', 'status'],
    requestBody: {
      snippet: {
        title: finalTitle,
        description: finalDescription,
        tags,
        categoryId: config.categoryId,
        defaultLanguage: 'en',
        defaultAudioLanguage: 'en',
      },
      status: {
        privacyStatus: config.privacyStatus,
        selfDeclaredMadeForKids: false,
      },
    },
    media: {
      body: fs.createReadStream(videoPath),
    },
  });

  const videoId = insertRes.data.id;
  if (!videoId) {
    throw new Error('YouTube upload succeeded but returned no video ID.');
  }

  const url =
    meta.format === 'short'
      ? `https://www.youtube.com/shorts/${videoId}`
      : `https://www.youtube.com/watch?v=${videoId}`;

  console.log(`[youtube] Uploaded video: ${url}`);

  let thumbnailUploaded = false;
  if (meta.format === 'long' && fs.existsSync(thumbnailPath)) {
    try {
      await youtube.thumbnails.set({
        videoId,
        media: {
          mimeType: 'image/png',
          body: fs.createReadStream(thumbnailPath),
        },
      });
      thumbnailUploaded = true;
      console.log('[youtube] Custom thumbnail uploaded.');
    } catch (err) {
      console.warn(
        '[youtube] Warning: could not set custom thumbnail (channel may need phone verification).',
        err instanceof Error ? err.message : err,
      );
    }
  }

  return { videoId, url, thumbnailUploaded };
}
