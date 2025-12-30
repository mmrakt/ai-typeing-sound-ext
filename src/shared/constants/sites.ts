export const SUPPORTED_SITES = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    matches: ['*://chatgpt.com/*'],
  },
  {
    id: 'claude',
    name: 'Claude',
    url: 'https://claude.ai',
    matches: ['*://claude.ai/*'],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    url: 'https://gemini.google.com',
    matches: ['*://gemini.google.com/*'],
  },
] as const;

export type SiteId = (typeof SUPPORTED_SITES)[number]['id'];
