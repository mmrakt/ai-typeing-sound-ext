import fs from 'node:fs';
import path from 'node:path';

function createWavHeader(dataSize, sampleRate = 44100) {
  const numChannels = 1;
  const blockAlign = numChannels * 2; // 16-bit mono
  const byteRate = sampleRate * blockAlign;

  const buffer = Buffer.alloc(44);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(16, 34); // BitsPerSample
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);
  return buffer;
}

function saveWav(filename, samples) {
  const filePath = path.resolve('public/sounds', filename);
  const dataSize = samples.length * 2;
  const header = createWavHeader(dataSize);
  const data = Buffer.alloc(dataSize);

  for (let i = 0; i < samples.length; i++) {
    // Clamp and map -1..1 to -32768..32767
    const s = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(s < 0 ? s * 0x8000 : s * 0x7fff, i * 2);
  }

  const buffer = Buffer.concat([header, data]);
  fs.writeFileSync(filePath, buffer);
  console.log(`Generated ${filePath}`);
}

const SAMPLE_RATE = 44100;

// Generators
function generateMechanical() {
  // High-pitched click, short decay
  const duration = 0.04;
  const samples = new Float32Array(SAMPLE_RATE * duration);
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    // Burst of noise + slight tone
    const noise = Math.random() * 2 - 1;
    const tone = Math.sin(t * 2000 * Math.PI * 2);
    const env = Math.exp(-t * 200);
    samples[i] = (noise * 0.8 + tone * 0.2) * env;
  }
  return samples;
}

function generateTypewriter() {
  // Lower pitch, heavier thock
  const duration = 0.08;
  const samples = new Float32Array(SAMPLE_RATE * duration);
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const noise = Math.random() * 2 - 1;
    // Lower frequency tone
    const tone = Math.sin(t * 800 * Math.PI * 2);
    const env = Math.exp(-t * 80); // Slower decay
    samples[i] = (noise * 0.6 + tone * 0.4) * env;
  }
  return samples;
}

function generateDigital() {
  // Synthetic blip (Sine wave with pitch envelope)
  const duration = 0.05;
  const samples = new Float32Array(SAMPLE_RATE * duration);
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 1200 - t * 10000; // Pitch drop
    const tone = Math.sin(t * freq * Math.PI * 2);
    const env = Math.exp(-t * 100);
    samples[i] = tone * env * 0.8;
  }
  return samples;
}

function generateBubble() {
  // Resonant pop
  const duration = 0.06;
  const samples = new Float32Array(SAMPLE_RATE * duration);
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 400 + Math.sin(t * 50) * 100; // Slight wobble
    const tone = Math.sin(t * freq * Math.PI * 2);
    const env = Math.exp(-t * 120);
    samples[i] = tone * env * 0.9;
  }
  return samples;
}

function generateLaptop() {
  // Very quiet, subtle membrane key
  const duration = 0.03;
  const samples = new Float32Array(SAMPLE_RATE * duration);
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const noise = Math.random() * 2 - 1;
    // Low pass filter effect sim (simple averaging)
    const env = Math.exp(-t * 300);
    samples[i] = noise * 0.5 * env;
  }
  return samples;
}

// Ensure dir exists
if (!fs.existsSync('public/sounds')) {
  fs.mkdirSync('public/sounds', { recursive: true });
}

saveWav('type-mechanical.wav', generateMechanical());
saveWav('type-typewriter.wav', generateTypewriter());
saveWav('type-digital.wav', generateDigital());
saveWav('type-bubble.wav', generateBubble());
saveWav('type-laptop.wav', generateLaptop());
