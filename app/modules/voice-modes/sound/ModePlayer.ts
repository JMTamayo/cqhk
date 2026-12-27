import { damage, type Mode, modes } from "../signal";
import { levelsAt, noiseClip, sampleRate, vocode } from "./dsp";
import { melodyClip } from "./melody";

/** Length of a DMR burst, the piece digital loses at once, in ms. */
const burst = 60;

type Channel = { bus: GainNode; melody: GainNode; noise?: GainNode };

type Playback = {
  output: GainNode;
  sources: AudioBufferSourceNode[];
  channels: Record<Mode, Channel>;
  timer: number;
};

type Clips = Record<"melody" | "digital" | "am" | "fm", AudioBuffer>;

/**
 * Plays one melody on a loop as each mode would deliver it. The three modes
 * run together and only one is audible, so switching keeps the place in the
 * melody.
 */
export class ModePlayer {
  #context?: AudioContext;
  #clips?: Clips;
  #playback?: Playback;
  #distance = 0;

  /** Call it from a click: browsers only allow sound after one. */
  start(mode: Mode, distance: number): void {
    this.#distance = distance;
    this.#context ??= new AudioContext();
    void this.#context.resume();
    this.#clips ??= this.#makeClips(this.#context);
    this.#playback ??= this.#play(this.#context, this.#clips);
    this.update(mode, distance);
  }

  /** Changes the audible mode and the distance without stopping. */
  update(mode: Mode, distance: number): void {
    this.#distance = distance;
    if (!this.#playback || !this.#context) return;
    const now = this.#context.currentTime;
    for (const each of modes) {
      const { bus, melody, noise } = this.#playback.channels[each];
      bus.gain.setTargetAtTime(each === mode ? 1 : 0, now, 0.02);
      if (!noise) continue; // The timer drives the digital melody.
      const levels = levelsAt(each, distance);
      melody.gain.setTargetAtTime(levels.melody, now, 0.04);
      noise.gain.setTargetAtTime(levels.noise, now, 0.04);
    }
  }

  stop(): void {
    const playback = this.#playback;
    if (!playback || !this.#context) return;
    this.#playback = undefined;
    const now = this.#context.currentTime;
    window.clearInterval(playback.timer);
    playback.output.gain.setTargetAtTime(0, now, 0.015);
    for (const source of playback.sources) source.stop(now + 0.12);
  }

  close(): void {
    this.stop();
    void this.#context?.close();
    this.#context = undefined;
    this.#clips = undefined;
  }

  #makeClips(context: AudioContext): Clips {
    const clip = (samples: Float32Array) => {
      const buffer = context.createBuffer(1, samples.length, sampleRate);
      buffer.getChannelData(0).set(samples);
      return buffer;
    };
    const melody = melodyClip();
    return {
      melody: clip(melody),
      digital: clip(vocode(melody)),
      am: clip(noiseClip("am")),
      fm: clip(noiseClip("fm")),
    };
  }

  #play(context: AudioContext, clips: Clips): Playback {
    const sources: AudioBufferSourceNode[] = [];
    const gain = (target: AudioNode) => {
      const node = context.createGain();
      node.gain.value = 0;
      node.connect(target);
      return node;
    };
    const loop = (buffer: AudioBuffer, target: AudioNode) => {
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(target);
      source.start();
      sources.push(source);
    };
    const output = gain(context.destination);
    output.gain.setTargetAtTime(0.9, context.currentTime, 0.02);

    const analog = (mode: "am" | "fm"): Channel => {
      const bus = gain(output);
      const channel = { bus, melody: gain(bus), noise: gain(bus) };
      loop(clips.melody, channel.melody);
      loop(clips[mode], channel.noise);
      return channel;
    };
    const bus = gain(output);
    const digital: Channel = { bus, melody: gain(bus) };
    loop(clips.digital, digital.melody);

    const sendBurst = () => {
      const lost = Math.random() < damage("digital", this.#distance);
      digital.melody.gain.setTargetAtTime(
        lost ? 0 : 1,
        context.currentTime,
        0.003,
      );
    };
    sendBurst();
    return {
      output,
      sources,
      channels: { am: analog("am"), fm: analog("fm"), digital },
      timer: window.setInterval(sendBurst, burst),
    };
  }
}
