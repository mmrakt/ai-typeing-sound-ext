import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SoundBank } from '@/features/audio/sound-bank';
import { Detector } from '@/features/detector/engine';
import { soundSettings } from '@/shared/storage';
import { TypingSoundManager } from './typing-sound-manager';

// Mock SoundBank
vi.mock('@/features/audio/sound-bank');

// Mock Storage
vi.mock('@/shared/storage', () => ({
  soundSettings: {
    getValue: vi.fn(),
    watch: vi.fn(),
  },
  SOUNDS: { MECHANICAL: 'mechanical' },
}));

// Mock Detector
vi.mock('@/features/detector/engine', () => {
  return {
    Detector: vi.fn().mockImplementation(function (
      this: any,
      { onStateChange }: any,
    ) {
      this.start = vi.fn();
      this.stop = vi.fn();
      this.__triggerStateChange = (state: any) => onStateChange(state);
    }),
  };
});

describe('TypingSoundManager', () => {
  let manager: TypingSoundManager;
  let mockSoundBank: SoundBank;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();

    mockSoundBank = new SoundBank();
    mockSoundBank.init = vi.fn();
    mockSoundBank.play = vi.fn();

    (soundSettings.getValue as any).mockResolvedValue({
      enabled: true,
      soundId: 'mechanical',
      volume: 0.5,
    });
    (soundSettings.watch as any).mockReturnValue(vi.fn()); // unwatch fn

    manager = new TypingSoundManager(mockSoundBank);
  });

  it('should play sound on "generating" state', async () => {
    await manager.init();

    // Access the mocked detector instance
    const mockDetector = (manager as any).detector;

    // Trigger state change
    mockDetector.__triggerStateChange('generating');

    // Should play start sound
    expect(mockSoundBank.play).toHaveBeenCalledWith('mechanical', 0.5);

    // Should loop
    vi.advanceTimersByTime(100);
    expect(mockSoundBank.play).toHaveBeenCalledTimes(2);
  });

  it('should stop playing on "idle" state', async () => {
    await manager.init();
    // @ts-expect-error
    const mockDetector = Detector.mock.results[0].value;

    mockDetector.__triggerStateChange('generating');
    vi.advanceTimersByTime(100);
    expect(mockSoundBank.play).toHaveBeenCalledTimes(2);

    mockDetector.__triggerStateChange('idle');
    vi.advanceTimersByTime(200);
    // Should NOT have called play again
    expect(mockSoundBank.play).toHaveBeenCalledTimes(2);
  });

  it('should not play if enabled is false', async () => {
    (soundSettings.getValue as any).mockResolvedValue({
      enabled: false,
      soundId: 'mechanical',
      volume: 0.5,
    });

    await manager.init();
    // @ts-expect-error
    const mockDetector = Detector.mock.results[0].value;

    mockDetector.__triggerStateChange('generating');
    expect(mockSoundBank.play).not.toHaveBeenCalled();
  });
});
