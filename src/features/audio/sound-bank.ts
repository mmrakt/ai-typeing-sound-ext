import { SOUNDS, type SoundId } from '@/shared/storage';
import { audioEngine } from './audio-engine';

const SOUND_FILES = {
  [SOUNDS.MECHANICAL]: '/sounds/type-mechanical.wav',
  [SOUNDS.TYPEWRITER]: '/sounds/type-typewriter.wav',
  [SOUNDS.DIGITAL]: '/sounds/type-digital.wav',
  [SOUNDS.BUBBLE]: '/sounds/type-bubble.wav',
  [SOUNDS.LAPTOP]: '/sounds/type-laptop.wav',
};

export class SoundBank {
  public async init() {
    const promises = Object.entries(SOUND_FILES).map(async ([id, path]) => {
      // biome-ignore lint/suspicious/noExplicitAny: WXT's getURL expects a generated PublicPath type
      const url = browser.runtime.getURL(path as any);
      await audioEngine.loadSound(id, url);
    });
    await Promise.all(promises);
  }

  public play(id: SoundId, volume: number) {
    audioEngine.play(id, volume);
  }
}

export const soundBank = new SoundBank();
