declare global {
  interface Window {
    webkitAudioContext: typeof AudioContext;
  }
}

export class AudioEngine {
  private context: AudioContext | null = null;
  private buffers: Map<string, AudioBuffer> = new Map();
  private isUnlocked = false;

  private getContext(): AudioContext {
    if (!this.context) {
      this.context = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this.context;
  }

  public async init() {
    const ctx = this.getContext();
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
        this.isUnlocked = true;
      } catch (e) {
        console.warn('AudioContext resume failed:', e);
      }
    }
  }

  // Helper to load sound from URL
  public async loadSound(id: string, url: string) {
    try {
      console.log(`[AudioEngine] Loading sound ${id} from ${url}`);
      let arrayBuffer: ArrayBuffer;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        arrayBuffer = await response.arrayBuffer();
      } catch (fetchError) {
        console.warn(
          `[AudioEngine] Direct fetch failed for ${id}, trying background proxy...`,
          fetchError,
        );
        // Fallback to background fetch (bypasses site CSP)
        const response = await browser.runtime.sendMessage({
          type: 'LOAD_SOUND_DATA',
          url,
        });

        if (response?.error) {
          throw new Error(response.error);
        }
        if (!response?.data) {
          throw new Error('No data received from background proxy');
        }
        arrayBuffer = new Uint8Array(response.data).buffer;
      }

      const ctx = this.getContext();
      const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
      this.buffers.set(id, audioBuffer);
      console.log(`[AudioEngine] Successfully loaded sound: ${id}`);
    } catch (e) {
      console.error(`Failed to load sound ${id}:`, e);
    }
  }

  public play(id: string, volume = 0.5) {
    if (!this.isUnlocked) {
      // Try to resume if not unlocked (might still fail if no user gesture)
      this.init();
    }

    const buffer = this.buffers.get(id);
    if (!buffer) return;

    const ctx = this.getContext();
    if (ctx.state === 'suspended') return; // Cannot play if suspended

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const gainNode = ctx.createGain();
    gainNode.gain.value = volume;

    source.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Randomize pitch slightly for more natural typing sound
    // source.playbackRate.value = 0.9 + Math.random() * 0.2;

    source.start(0);
  }

  public async unlock() {
    const ctx = this.getContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.isUnlocked = true;
  }
}

export const audioEngine = new AudioEngine();
