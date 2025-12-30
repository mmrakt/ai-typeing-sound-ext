import { audioEngine } from '@/features/audio/audio-engine';
import { soundBank } from '@/features/audio/sound-bank';
import { HEURISTICS } from '@/features/detector/heuristics';
import { TypingSoundManager } from '@/features/manager/typing-sound-manager';
import { SUPPORTED_SITES } from '@/shared/constants/sites';
export default defineContentScript({
  matches: SUPPORTED_SITES.flatMap((site) => site.matches),
  async main() {
    const currentUrl = window.location.href;
    const site = SUPPORTED_SITES.find((s) =>
      s.matches.some((pattern) => {
        // Simple wildcard matcher for now, wxt/browser handles the actual injection matches
        // But we might need to know WHICH site it is for the heuristic
        const regex = new RegExp(pattern.replace(/\*/g, '.*'));
        return regex.test(currentUrl);
      }),
    );

    if (!site) {
      console.log('[AI Typing Sound] No site matched for:', currentUrl);
      return;
    }

    console.log('[AI Typing Sound] Matched site:', site.id);

    const heuristic = HEURISTICS[site.id];
    if (!heuristic) {
      console.log('[AI Typing Sound] No heuristic found for:', site.id);
      return;
    }

    // Use Manager
    const manager = new TypingSoundManager(soundBank);
    await manager.init();

    // Polling for target (MVP)
    const scanForTarget = () => {
      const target = heuristic.getActiveNode();
      if (target) {
        manager.startDetection(target);
      }
    };

    // Polling more frequently for better responsiveness
    setInterval(scanForTarget, 200);

    // Human verification / Unlock
    const unlock = () => audioEngine.unlock();
    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
  },
});
