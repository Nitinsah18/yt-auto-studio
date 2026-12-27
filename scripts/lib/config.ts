import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '../..');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const AUDIO_DIR = path.join(PUBLIC_DIR, 'audio');
export const OUT_DIR = path.join(ROOT_DIR, 'out');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
export const QUEUE_FILE = path.join(DATA_DIR, 'topic-queue.json');

export interface AppConfig {
  geminiApiKey: string;
  geminiTextModel: string;
  geminiTtsModel: string;
  geminiTtsVoice: string;
  geminiTtsStyle: string;
  youtubeClientId: string;
  youtubeClientSecret: string;
  youtubeRefreshToken: string;
  channelName: string;
  privacyStatus: 'public' | 'unlisted' | 'private';
  categoryId: string;
  enableBgMusic: boolean;
  bgMusicVolume: number;
  sfxVolume: number;
  fps: number;
}

export function loadConfig(): AppConfig {
  const privacyRaw = (process.env.YOUTUBE_PRIVACY_STATUS || 'public').toLowerCase();
  const privacyStatus: 'public' | 'unlisted' | 'private' =
    privacyRaw === 'private' || privacyRaw === 'unlisted' ? privacyRaw : 'public';

  return {
    geminiApiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '',
    geminiTextModel: process.env.GEMINI_TEXT_MODEL || 'gemini-helium',
    geminiTtsModel: process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts',
    geminiTtsVoice: process.env.GEMINI_TTS_VOICE || 'Charon',
    geminiTtsStyle:
      process.env.GEMINI_TTS_STYLE ||
      'confident, crisp, curious tech explainer narrator, clear natural pacing',
    youtubeClientId: process.env.YOUTUBE_CLIENT_ID || '',
    youtubeClientSecret: process.env.YOUTUBE_CLIENT_SECRET || '',
    youtubeRefreshToken: process.env.YOUTUBE_REFRESH_TOKEN || '',
    channelName: process.env.CHANNEL_NAME || 'SIGNAL LAB',
    privacyStatus,
    categoryId: process.env.YOUTUBE_CATEGORY_ID || '28', // Science & Technology
    enableBgMusic: (process.env.ENABLE_BG_MUSIC || 'true').toLowerCase() !== 'false',
    bgMusicVolume: Number(process.env.BG_MUSIC_VOLUME || 0.06),
    sfxVolume: Number(process.env.SFX_VOLUME || 0.14),
    fps: 30,
  };
}
