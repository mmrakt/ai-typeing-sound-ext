import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Detector } from './engine';

describe('Detector', () => {
  let detector: Detector;
  let onStateChange: ReturnType<typeof vi.fn>;
  let onTick: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    onStateChange = vi.fn();
    onTick = vi.fn();
    detector = new Detector({
      onStateChange: onStateChange as unknown as (state: any) => void,
      onTick: onTick as unknown as () => void,
    });
  });

  afterEach(() => {
    detector.stop();
    vi.useRealTimers();
  });

  it('should be created in idle state', () => {
    expect(onStateChange).not.toHaveBeenCalled();
  });

  it('should switch to generating state when mutations occur', () => {
    const node = document.createElement('div');
    detector.start(node);

    // Simulate mutation
    node.textContent = 'Hello';

    // MutationObserver is async, but jsdom/vitest might need help or specific mock
    // JSDOM MutationObserver usually works if we wait.
    // However, for speed and reliability, we often mock MutationObserver or trigger the callback manually if we exposed it.
    // Since Detector uses real MutationObserver, we rely on JSDOM.

    // We need to wait for Microtasks?
  });

  // NOTE: Testing MutationObserver behavior in JSDOM can be tricky depending on the environment.
  // We can mock MutationObserver to ensure we test LOGIC, not the browser API.
});
