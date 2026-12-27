import fs from 'node:fs';
import path from 'node:path';

/**
 * Pure-Node RIFF WAV duration parser.
 * Reads sample rate, channels, bitsPerSample, and data chunk size directly
 * so scene timing is frame-accurate without requiring ffprobe.
 */
export function getWavDurationSec(filePath: string): number {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 44) return 4;

  const riff = buf.toString('ascii', 0, 4);
  const wave = buf.toString('ascii', 8, 12);
  if (riff !== 'RIFF' || wave !== 'WAVE') {
    // Rough fallback for raw 24kHz 16-bit mono PCM
    return Math.max(1.5, buf.length / (24000 * 2));
  }

  let offset = 12;
  let byteRate = 0;
  let dataSize = 0;

  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === 'fmt ' && offset + 24 <= buf.length) {
      byteRate = buf.readUInt32LE(offset + 16);
    } else if (chunkId === 'data') {
      dataSize = chunkSize;
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }

  if (byteRate > 0 && dataSize > 0) {
    return dataSize / byteRate;
  }

  // Fallback assuming standard 24kHz 16-bit mono
  return Math.max(1.5, (buf.length - 44) / 48000);
}

/**
 * Helper to write a mono 16-bit PCM WAV file from normalized float samples [-1, 1].
 */
function writeMonoWav(filePath: string, samples: Float32Array, sampleRate: number): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const dataBytes = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataBytes);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); // byteRate
  buffer.writeUInt16LE(2, 32); // blockAlign
  buffer.writeUInt16LE(16, 34); // bitsPerSample
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }

  fs.writeFileSync(filePath, buffer);
}

/**
 * Generates a subtle, warm, royalty-free tech ambient synth loop (pure Node.js).
 */
export function generateAmbientBedWav(filePath: string, durationSec = 16): void {
  const sampleRate = 24000;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(totalSamples);

  // Soft minor-9th cycling pad chords (Hz): Am9 -> Fmaj7 -> Dm9 -> Em7
  const chords = [
    [110.0, 164.81, 196.0, 246.94],
    [87.31, 130.81, 164.81, 220.0],
    [73.42, 110.0, 146.83, 196.0],
    [82.41, 123.47, 164.81, 196.0],
  ];

  const chordLen = totalSamples / chords.length;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const chordIdx = Math.min(chords.length - 1, Math.floor(i / chordLen));
    const localPos = (i % chordLen) / chordLen;
    // Smooth crossfade envelope per chord
    const env = Math.sin(localPos * Math.PI);
    const freqs = chords[chordIdx];

    let val = 0;
    for (let f = 0; f < freqs.length; f++) {
      const freq = freqs[f];
      const wobble = Math.sin(2 * Math.PI * (0.2 + f * 0.05) * t) * 0.35;
      val += Math.sin(2 * Math.PI * (freq + wobble) * t) * (f === 0 ? 0.38 : 0.2);
    }

    // Subtle rhythmic pulse arpeggio tick
    const pulsePhase = (t * 2) % 1;
    const pulseEnv = Math.exp(-pulsePhase * 12) * 0.08;
    const arpFreq = freqs[(Math.floor(t * 2) + chordIdx) % freqs.length] * 2;
    val += Math.sin(2 * Math.PI * arpFreq * t) * pulseEnv;

    // Gentle global fade in/out for seamless looping
    const loopFade =
      Math.min(1, i / (sampleRate * 0.8)) *
      Math.min(1, (totalSamples - i) / (sampleRate * 0.8));

    samples[i] = val * (0.35 + 0.65 * env) * loopFade * 0.55;
  }

  writeMonoWav(filePath, samples, sampleRate);
}

/**
 * Generates a subtle crisp transition whoosh WAV (pure Node.js).
 */
export function generateWhooshSfxWav(filePath: string): void {
  const sampleRate = 24000;
  const durationSec = 0.28;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(totalSamples);

  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  let prev = 0;
  for (let i = 0; i < totalSamples; i++) {
    const u = i / totalSamples;
    const env = Math.sin(u * Math.PI) ** 1.6;
    const cutoff = 0.04 + 0.22 * u;
    const white = rand();
    prev = prev + cutoff * (white - prev);
    const tone = Math.sin(2 * Math.PI * (140 + 420 * u) * (i / sampleRate)) * 0.18;
    samples[i] = (prev * 0.85 + tone) * env * 0.7;
  }

  writeMonoWav(filePath, samples, sampleRate);
}
