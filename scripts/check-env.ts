import { loadConfig } from './lib/config';

const cfg = loadConfig();

const checks = [
  ['GEMINI_API_KEY', Boolean(cfg.geminiApiKey)],
  ['YOUTUBE_CLIENT_ID', Boolean(cfg.youtubeClientId)],
  ['YOUTUBE_CLIENT_SECRET', Boolean(cfg.youtubeClientSecret)],
  ['YOUTUBE_REFRESH_TOKEN', Boolean(cfg.youtubeRefreshToken)],
] as const;

console.log('\nyt-auto-studio environment check');
console.log('--------------------------------');
for (const [name, ok] of checks) {
  console.log(`${ok ? 'OK     ' : 'MISSING'} ${name}`);
}
console.log(`\nChannel name : ${cfg.channelName}`);
console.log(`Text model   : ${cfg.geminiTextModel}`);
console.log(`TTS model    : ${cfg.geminiTtsModel} (voice: ${cfg.geminiTtsVoice})`);
console.log(`Visibility   : ${cfg.privacyStatus}`);
console.log(`BG Music     : ${cfg.enableBgMusic ? `enabled (${cfg.bgMusicVolume})` : 'disabled'}\n`);
