import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import type { VideoFormat } from '../../src/types';
import type { AppConfig } from './config';
import {
  VIDEO_PLAN_JSON_SCHEMA,
  VideoScriptPlanSchema,
  type VideoScriptPlan,
} from './schema';

function createClient(apiKey: string): GoogleGenAI {
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY. Set it in .env or GitHub Actions Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: 'v1beta' },
  });
}

async function withRetry<T>(label: string, fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastErr: unknown;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const delay = 1500 * Math.pow(2, i - 1);
      console.warn(`[retry] ${label} failed (attempt ${i}/${attempts}). Retrying in ${delay}ms...`);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastErr;
}

export async function pickTopicWithGemini(
  config: AppConfig,
  format: VideoFormat,
  pastTitles: string[],
): Promise<string> {
  const ai = createClient(config.geminiApiKey);
  const recentList =
    pastTitles.length > 0
      ? pastTitles.slice(-40).map((t) => `- ${t}`).join('\n')
      : '- (none yet)';

  const prompt = `You are the executive producer of a high-retention English YouTube channel about Tech, AI, and Science explainers (style: visual, crisp, fascinating, accurate).

Suggest ONE fresh, compelling ${format === 'short' ? 'YouTube Short (45-55 seconds)' : 'Long-form YouTube Video (3.5-4.5 minutes)'} topic that visually shines with animated charts, comparisons, timelines, diagrams, or code snippets.

Do NOT repeat or closely duplicate any of these past topics:
${recentList}

Respond with JSON matching the schema.`;

  const res = await withRetry('topic ideation', () =>
    ai.interactions.create({
      model: config.geminiTextModel,
      input: prompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            topic: { type: 'string', description: 'One punchy, specific video topic.' },
          },
          required: ['topic'],
        },
      },
    }),
  );

  const raw = res.output_text;
  if (!raw) throw new Error('Gemini returned empty output during topic selection.');
  const parsed = JSON.parse(raw) as { topic: string };
  return parsed.topic.trim();
}

export async function generateVideoPlan(
  config: AppConfig,
  format: VideoFormat,
  topic: string,
): Promise<VideoScriptPlan> {
  const ai = createClient(config.geminiApiKey);
  const isShort = format === 'short';

  const prompt = `You are a master scriptwriter and motion-graphics director for "${config.channelName}", an English Tech, AI & Science explainer YouTube channel.

Create a complete ${isShort ? 'YouTube Short (9:16 vertical, 45–55 seconds)' : 'Long-form YouTube video (16:9 horizontal, 3.5–4.5 minutes)'} about:
"${topic}"

STRICT STRUCTURE & PACING:
${
  isShort
    ? `- Produce 5 to 7 scenes.
- First scene MUST be type "hook" (stop-the-scroll opening question or bold claim).
- Last scene MUST be type "outro" (crisp takeaway + subscribe CTA).
- Total narration length: 105–135 spoken words (~18–24 words per scene).
- Use varied middle visual types (mix from: stat, bar_chart, compare, process, concept, code, timeline). Never repeat the same type twice in a row.`
    : `- Produce 11 to 14 scenes with strong narrative arc (Hook -> Mystery/Problem -> Deep Visual Breakdown -> Real-World Impact -> Key Takeaway).
- First scene MUST be type "hook".
- Last scene MUST be type "outro".
- Total narration length: 500–650 spoken words (~38–55 words per scene).
- Use rich variety across ALL visual types: hook, stat, bar_chart, timeline, process, compare, code, concept, outro.`
}

CONTENT QUALITY RULES:
- Make the science/tech accurate and concrete. Do NOT invent fake precise citations; if showing an illustrative benchmark on a bar_chart, label subtext as "Illustrative comparison".
- Keep on-screen headlines short and bold (3–7 words).
- Fill the template-specific fields for every scene type you pick:
  - "stat": statValue (number), statPrefix, statSuffix, statLabel, statDelta
  - "bar_chart": chartItems (3–5 items with label, value, unit)
  - "timeline": timelineItems (3–4 items with marker, label, detail)
  - "process": steps (3–4 short phrases)
  - "compare": compareLeft & compareRight (each heading + 3 concise bullet points; set accent: true on the winner)
  - "code": codeLanguage + codeLines (3–6 short clean lines)
  - "concept": conceptCenter (1–2 words) + conceptNodes (4–6 short words)
- Narration must sound like a sharp human narrator speaking aloud — NO emojis, NO markdown, NO stage directions or brackets inside narration text.
- Thumbnail text must be ultra-short, bold, high-contrast uppercase words.

Return strictly valid JSON matching the schema.`;

  const res = await withRetry('script generation', () =>
    ai.interactions.create({
      model: config.geminiTextModel,
      input: prompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: VIDEO_PLAN_JSON_SCHEMA,
      },
    }),
  );

  const raw = res.output_text;
  if (!raw) throw new Error('Gemini returned empty script JSON.');
  const json = JSON.parse(raw);
  return VideoScriptPlanSchema.parse(json);
}

/**
 * Generates expressive single-speaker WAV narration via Gemini 3.8 TTS.
 */
export async function synthesizeSpeechToWav(
  config: AppConfig,
  text: string,
  outPath: string,
  styleOverride?: string,
): Promise<void> {
  const ai = createClient(config.geminiApiKey);
  const cleanText = text.replace(/\s+/g, ' ').trim();
  const style = styleOverride || config.geminiTtsStyle;

  const interaction = await withRetry(`TTS (${path.basename(outPath)})`, () =>
    ai.interactions.create({
      model: config.geminiTtsModel,
      input: [
        {
          type: 'user_input',
          content: [
            {
              type: 'text',
              text: cleanText,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ voice: config.geminiTtsVoice }],
      },
    }),
  );

  const audioBase64 = interaction.output_audio?.data;
  if (!audioBase64) {
    throw new Error(`Gemini TTS returned no audio data for: ${cleanText.slice(0, 60)}...`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, Buffer.from(audioBase64, 'base64'));
}
