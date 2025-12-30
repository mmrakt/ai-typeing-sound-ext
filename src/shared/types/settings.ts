export interface AppSettings {
  enabled: boolean;
  volume: number;
  sites: {
    [key: string]: boolean;
  };
}

export const DEFAULT_SETTINGS: AppSettings = {
  enabled: true,
  volume: 0.5,
  sites: {
    chatgpt: true,
    claude: true,
    gemini: true,
  },
};
