import type { SoundBank } from '@/features/audio/sound-bank';
import { Detector } from '@/features/detector/engine';
import { type SoundSettings, soundSettings } from '@/shared/storage';

export class TypingSoundManager {
  private detector: Detector;
  private soundBank: SoundBank;
  private currentSettings: SoundSettings | null = null;
  private soundInterval: ReturnType<typeof setInterval> | null = null;
  private unwatchSettings: (() => void) | null = null;

  constructor(soundBank: SoundBank) {
    this.soundBank = soundBank;
    this.detector = new Detector({
      onStateChange: (state) => this.handleStateChange(state),
      onTick: () => {},
    });
  }

  public async init() {
    await this.soundBank.init();

    // Initial load
    this.currentSettings = await soundSettings.getValue();

    // Watch for updates
    this.unwatchSettings = soundSettings.watch((newSettings) => {
      if (newSettings) {
        this.currentSettings = newSettings;
      }
    });
  }

  public startDetection(target: Node) {
    console.log('[TypingSoundManager] Starting detection on:', target);
    this.detector.start(target);
  }

  public cleanup() {
    this.stopSoundLoop();
    this.detector.stop();
    if (this.unwatchSettings) {
      this.unwatchSettings();
    }
  }

  private handleStateChange(state: 'idle' | 'generating') {
    console.log('[TypingSoundManager] State changed to:', state);
    if (!this.currentSettings?.enabled) return;

    if (state === 'generating') {
      this.startSoundLoop();
    } else {
      this.stopSoundLoop();
    }
  }

  private startSoundLoop() {
    if (this.soundInterval) return;

    const play = () => {
      if (this.currentSettings) {
        this.soundBank.play(
          this.currentSettings.soundId,
          this.currentSettings.volume,
        );
      }
    };

    // Play immediately
    play();

    // Then loop
    // TODO: Ideally interval should depend on sound duration or typing speed estimation
    this.soundInterval = setInterval(play, 80);
  }

  private stopSoundLoop() {
    if (this.soundInterval) {
      clearInterval(this.soundInterval);
      this.soundInterval = null;
    }
  }
}
