import { writeFileSync } from 'node:fs';

// Six bars in D, 96 bpm. Each bar holds a bass, broken chord and melody (beat, MIDI note).
const music = [
  [38, [57, 62, 66, 69], [[0, 78], [1.5, 76], [2, 74], [3.5, 69]]],
  [37, [57, 61, 64, 69], [[0.5, 76], [1.5, 73], [2.5, 71], [3, 69]]],
  [35, [54, 59, 62, 69], [[0, 74], [0.5, 76], [2, 78], [3, 81]]],
  [31, [55, 59, 62, 66], [[0, 83], [1.5, 81], [2, 78], [3, 74]]],
  [33, [57, 62, 64, 69], [[0, 76], [1, 74], [2, 73], [2.5, 76], [3, 69]]],
  [38, [57, 62, 66, 69], [[0, 74], [0.5, 78], [1, 81]]],
];

export function writeScore(path, config) {
  const rate = 48000, samples = Math.round(config.duration * rate);
  const left = new Float32Array(samples), right = new Float32Array(samples);
  const beat = config.duration / 24;
  let seed = 506;
  const noise = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1);

  function play(start, length, pan, sample) {
    const at = Math.round(start * rate);
    const count = Math.min(Math.round(length * rate), samples - at);
    for (let i = 0; i < count; i++) {
      const v = sample(i / rate) * Math.min(1, (count - i) / 240);
      left[at + i] += v * (1 - pan);
      right[at + i] += v * (1 + pan);
    }
  }

  // Slightly detuned strings and faster upper-partial decay soften the hammer.
  function key(time, midi, amp, decay, pan) {
    const omega = 2 * Math.PI * 440 * 2 ** ((midi + (config.semitones ?? 0) - 69) / 12);
    play(time, decay * 5, pan, t => {
      const p = omega * t, e = Math.exp(-t / decay);
      const body = 0.66 * Math.sin(p) + 0.34 * Math.sin(p * 1.0016);
      const overtones = 0.39 * Math.sin(2.001 * p) + 0.19 * Math.sin(3.005 * p)
        + Math.exp(-14 * t) * (0.15 * Math.sin(4.011 * p) + 0.08 * Math.sin(6.03 * p));
      return amp * (1 - Math.exp(-350 * t)) * e * (body + e * overtones);
    });
  }

  function tick(at, amp, pan) {
    play(at, 0.07, pan, t => amp * (1 - Math.exp(-4000 * t)) * Math.exp(-110 * t)
      * (Math.sin(9200 * t) + 0.6 * Math.sin(14600 * t) + noise() * 0.55));
  }

  music.forEach(([bass, chord, tune], bar) => {
    const start = 4 * bar * beat;
    const final = bar === 5;
    key(start, bass, 0.58, final ? 0.7 : 0.48, 0);
    if (!final) key(start + 2.5 * beat, bass + 12, 0.28, 0.26, 0);
    chord.forEach((note, i) => key(start + i * (final ? 0.045 : beat * 0.5) + 0.015,
      note, 0.25, final ? 0.66 : 0.37, i % 2 ? 0.27 : -0.29));
    tune.forEach(([b, note], i) => key(start + b * beat + 0.03, note,
      i ? 0.44 : 0.53, final ? 0.66 : 0.39, 0.08));
    if (!final) for (let b = 0; b < 4; b++) tick(start + b * beat, b % 2 ? 0.073 : 0.046, b % 2 ? 0.24 : -0.24);
  });

  tick(config.action.clickAt, 0.46, 0.08);
  tick(config.action.clickAt + 0.068, 0.21, 0.08);
  // Gentle paper swells before the warning and the title.
  for (const cue of [0.5, 0.8]) {
    let low = 0;
    play(config.duration * cue - 0.38, 0.56, -0.12, t => {
      low += 0.13 * (noise() - low);
      return low * 0.22 * Math.sin(Math.PI * t / 0.56) ** 3;
    });
  }

  // Short, staggered stereo reflections. Fade to digital silence before the cut.
  const wav = Buffer.alloc(44 + samples * 4);
  wav.write('RIFF'); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 4, 28);
  wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34);
  wav.write('data', 36); wav.writeUInt32LE(samples * 4, 40);
  const room = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    room[i] = (left[i] + right[i]) * 0.5;
    for (const lag of [1723, 2411, 3079, 4091]) {
      if (i >= lag) room[i] += 0.18 * room[i - lag];
    }
    const fade = Math.min(1, (samples - i - 1) / (rate * 0.85));
    const pcm = v => Math.round(27000 * fade * Math.tanh(0.55 * v));
    wav.writeInt16LE(pcm(left[i] + 0.26 * (room[i - 2617] || 0)), 44 + i * 4);
    wav.writeInt16LE(pcm(right[i] + 0.26 * (room[i - 3671] || 0)), 46 + i * 4);
  }
  writeFileSync(path, wav);
}
