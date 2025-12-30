export interface SiteHeuristic {
  getNodes: () => NodeListOf<Element>;
  // Method to identify the *active* node among
  // potential candidates (e.g. the last one)
  getActiveNode: () => Element | null;
}

export const HEURISTICS: Record<string, SiteHeuristic> = {
  chatgpt: {
    getNodes: () => document.querySelectorAll('.markdown'),
    getActiveNode: () => {
      const nodes = document.querySelectorAll('.markdown');
      if (nodes.length === 0) return null;
      // Usually the last message is the one being generated
      return nodes[nodes.length - 1];
    },
  },
  claude: {
    getNodes: () => {
      const selectors = [
        '.font-claude-message',
        '[data-testid="message-container"]',
        '.message-content',
        'article',
        '.grid-cols-1.gap-y-4', // Container for messages
        '[role="log"]',
        '.chat-container',
      ];
      const nodes = document.querySelectorAll(selectors.join(', '));
      console.log(`[Heuristic:Claude] Found ${nodes.length} potential nodes`);
      return nodes;
    },
    getActiveNode: () => {
      const selectors = [
        '.font-claude-message',
        '[data-testid="message-container"]',
        '.message-content',
        'article',
        '[role="main"]',
        '.flex-1.overflow-y-auto',
      ];

      for (const selector of selectors) {
        const nodes = document.querySelectorAll(selector);
        if (nodes.length > 0) {
          console.log(
            `[Heuristic:Claude] Found target with selector: ${selector} (Total: ${nodes.length})`,
          );
          return nodes[nodes.length - 1];
        }
      }

      console.log(
        '[Heuristic:Claude] Failed to find target node with known selectors.',
      );
      // Final fallback: any large scrollable area
      const fallbacks = Array.from(document.querySelectorAll('div')).filter(
        (el) => {
          const style = window.getComputedStyle(el);
          return style.overflowY === 'auto' || style.overflowY === 'scroll';
        },
      );
      if (fallbacks.length > 0) {
        console.log('[Heuristic:Claude] Using overflow-y scrollable fallback');
        return fallbacks[fallbacks.length - 1];
      }

      return null;
    },
  },
  gemini: {
    getNodes: () => document.querySelectorAll('message-content'),
    getActiveNode: () => {
      // Gemini structure is complex and changes often.
      // This is a best guess placeholder.
      const nodes = document.querySelectorAll('message-content');
      if (nodes.length === 0) return null;
      return nodes[nodes.length - 1];
    },
  },
};
