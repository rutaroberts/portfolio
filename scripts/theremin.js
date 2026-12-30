/* THE THEREMIN. Four circles, four voices.
   Closer to a circle = louder. Higher on the screen = higher note.

   Why nothing clashes: every voice only plays D flat, E flat, F, A flat and
   B flat, a scale with no semitones. The circle nearest the cursor sets the bass
   note underneath, so moving left to right plays four jazz chords:
   Gb major 9, Eb minor 11, Ab 13 sus, Db 6/9. */
const SOUND = {
  volume: .8,
  glide: .07,          // seconds to slide between notes
  swell: .16,          // seconds to fade in and out
  vibrato: { speed: 5.4, cents: 11 },
  brightness: [1, .34, .16, .07, .035],   // strength of each overtone
  space: 3.2,          // length of the reverb, in seconds
  wet: .42,
  // MIDI notes, low to high. One row per circle.
  voices: [[68, 70, 73, 75], [73, 75, 77, 80], [77, 80, 82, 85], [80, 82, 85, 87]],
  bass: [54, 51, 56, 49],
};

const hertz = midi => 440 * 2 ** ((midi - 69) / 12);

function createTheremin(ctx, count) {
  const now = () => ctx.currentTime;
  const out = ctx.createGain(), limiter = ctx.createDynamicsCompressor(), dry = ctx.createGain(), wet = ctx.createGain(), room = ctx.createConvolver();
  out.gain.value = SOUND.volume; dry.gain.value = 1 - SOUND.wet; wet.gain.value = SOUND.wet;
  out.connect(dry).connect(limiter); out.connect(room).connect(wet).connect(limiter); limiter.connect(ctx.destination);

  const length = Math.round(ctx.sampleRate * SOUND.space), echo = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = echo.getChannelData(c); for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3; }
  room.buffer = echo;

  const tone = ctx.createPeriodicWave(new Float32Array(SOUND.brightness.length + 1), new Float32Array([0, ...SOUND.brightness]));
  const make = (midi, pan) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), side = ctx.createStereoPanner();
    osc.setPeriodicWave(tone); osc.frequency.value = hertz(midi); gain.gain.value = 0; side.pan.value = pan;
    osc.connect(gain).connect(side).connect(out); osc.start();
    return { osc, gain };
  };
  const voices = Array.from({ length: count }, (_, i) => {
    const v = make(SOUND.voices[i % SOUND.voices.length][0], count > 1 ? (i / (count - 1) - .5) * 1.1 : 0);
    const wave = ctx.createOscillator(), depth = ctx.createGain();
    wave.frequency.value = SOUND.vibrato.speed * (1 + i * .035); depth.gain.value = SOUND.vibrato.cents;
    wave.connect(depth).connect(v.osc.detune); wave.start();
    return v;
  });
  const bass = make(SOUND.bass[0], 0);

  return {
    // levels: 0 to 1 per circle. height: 0 (bottom) to 1 (top).
    play(levels, height) {
      let top = 0;
      levels.forEach((level, i) => {
        const ladder = SOUND.voices[i % SOUND.voices.length], step = Math.min(ladder.length - 1, Math.max(0, Math.floor(height * ladder.length)));
        voices[i].osc.frequency.setTargetAtTime(hertz(ladder[step]), now(), SOUND.glide);
        voices[i].gain.gain.setTargetAtTime(level * .2, now(), SOUND.swell);
        if (level > levels[top]) top = i;
      });
      if (levels[top] > .02) bass.osc.frequency.setTargetAtTime(hertz(SOUND.bass[top % SOUND.bass.length]), now(), SOUND.glide * 1.5);
      bass.gain.gain.setTargetAtTime(levels[top] * .13, now(), SOUND.swell * 1.6);
    },
  };
}
