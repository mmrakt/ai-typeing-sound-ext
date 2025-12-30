export type DetectionState = 'idle' | 'generating';

export interface DetectorConfig {
  onStateChange: (state: DetectionState) => void;
  onTick: () => void;
}

export class Detector {
  private currentTarget: Node | null = null;
  private observer: MutationObserver | null = null;
  private lastChangeTime = 0;
  private state: DetectionState = 'idle';
  private checkInterval: ReturnType<typeof setInterval> | null = null;
  private config: DetectorConfig;

  // Reduce check interval for responsiveness
  private readonly IDLE_THRESHOLD = 200; // ms

  constructor(config: DetectorConfig) {
    this.config = config;
  }

  public start(targetNode: Node) {
    if (this.currentTarget === targetNode) {
      // Already observing this node, do nothing
      return;
    }

    // Cleanup previous observer
    this.stop();

    this.currentTarget = targetNode;

    this.observer = new MutationObserver((mutations) => {
      let hasTextChange = false;
      for (const mutation of mutations) {
        if (
          mutation.type === 'characterData' ||
          mutation.type === 'childList'
        ) {
          hasTextChange = true;
          break;
        }
      }

      if (hasTextChange) {
        this.onTextChange();
      }
    });

    this.observer.observe(targetNode, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // Start a heartbeat to check for idle
    // Run frequently to catch the end of generation quickly
    this.checkInterval = setInterval(() => this.checkIdle(), 50);
  }

  public stop() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
    this.currentTarget = null;
    this.setState('idle');
  }

  private onTextChange() {
    this.lastChangeTime = Date.now();
    if (this.state === 'idle') {
      this.setState('generating');
    }
    this.config.onTick();
  }

  private checkIdle() {
    if (this.state === 'generating') {
      const now = Date.now();
      if (now - this.lastChangeTime > this.IDLE_THRESHOLD) {
        this.setState('idle');
      }
    }
  }

  private setState(newState: DetectionState) {
    if (this.state !== newState) {
      this.state = newState;
      this.config.onStateChange(newState);
    }
  }
}
