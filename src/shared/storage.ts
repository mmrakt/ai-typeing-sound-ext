// Custom storage wrapper to replace wxt/storage if resolution fails
// and to keep type safety.

export const SOUNDS = {
  MECHANICAL: 'mechanical',
  TYPEWRITER: 'typewriter',
  DIGITAL: 'digital',
  BUBBLE: 'bubble',
  LAPTOP: 'laptop',
} as const;

export type SoundId = (typeof SOUNDS)[keyof typeof SOUNDS];

export interface SoundSettings {
  enabled: boolean;
  soundId: SoundId;
  volume: number;
}

export const defaultSettings: SoundSettings = {
  enabled: true,
  soundId: SOUNDS.MECHANICAL,
  volume: 0.5,
};

const STORAGE_KEY = 'local:soundSettings';

export const soundSettings = {
  defaultValue: defaultSettings,

  getStorage() {
    // WXT provides 'browser' global, but sometimes it might be missing in certain contexts?
    // Use 'chrome' as fallback which is usually available in MV3.
    // @ts-expect-error
    return (typeof browser !== 'undefined' ? browser : chrome).storage.local;
  },

  getStorageEvents() {
    // @ts-expect-error
    return (typeof browser !== 'undefined' ? browser : chrome).storage
      .onChanged;
  },

  async getValue(): Promise<SoundSettings> {
    const storage = this.getStorage();
    // browser.storage returns promise, chrome.storage accepts callback but also returns promise in MV3 (usually)
    // To be safe, let's wrap in promise if needed, but modern bun/wxt should handle it.
    // If unsafe, we can use a small wrapper.

    // Attempt promise style first
    try {
      const res = await (storage.get(STORAGE_KEY) as Promise<
        Record<string, unknown>
      >);
      return (res?.[STORAGE_KEY] as SoundSettings) || this.defaultValue;
    } catch {
      // Fallback to callback if promise fails (rare in WXT environment but possible if pure chrome API)
      return new Promise((resolve) => {
        storage.get([STORAGE_KEY], (res: Record<string, unknown>) => {
          resolve((res?.[STORAGE_KEY] as SoundSettings) || this.defaultValue);
        });
      });
    }
  },

  async setValue(value: SoundSettings): Promise<void> {
    const storage = this.getStorage();
    try {
      await storage.set({ [STORAGE_KEY]: value });
    } catch {
      return new Promise((resolve) => {
        storage.set({ [STORAGE_KEY]: value }, () => resolve());
      });
    }
  },

  watch(
    callback: (
      newValue: SoundSettings | null,
      oldValue: SoundSettings | null,
    ) => void,
  ) {
    const listener = (
      changes: Record<
        string,
        { newValue?: SoundSettings; oldValue?: SoundSettings }
      >,
      areaName: string,
    ) => {
      if (areaName === 'local' && changes[STORAGE_KEY]) {
        callback(
          changes[STORAGE_KEY].newValue || this.defaultValue,
          changes[STORAGE_KEY].oldValue || null,
        );
      }
    };
    this.getStorageEvents().addListener(listener);
    return () => this.getStorageEvents().removeListener(listener);
  },
};
