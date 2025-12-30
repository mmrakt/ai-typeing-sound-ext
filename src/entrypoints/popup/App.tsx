import { useEffect, useState } from 'react';
import {
  defaultSettings,
  SOUNDS,
  type SoundSettings,
  soundSettings,
} from '@/shared/storage';
import './style.css';

function App() {
  const [settings, setSettings] = useState<SoundSettings>(defaultSettings);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    soundSettings.getValue().then((s: SoundSettings) => {
      setSettings(s);
      setLoaded(true);
    });
  }, []);

  const updateSettings = async (newPartial: Partial<SoundSettings>) => {
    const newSettings = { ...settings, ...newPartial };
    setSettings(newSettings);
    await soundSettings.setValue(newSettings);
  };

  if (!loaded) return <div className="p-4 w-[300px]">Loading...</div>;

  return (
    <div className="w-[300px] p-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          AI Typing Sound
        </h1>
      </header>

      <div className="space-y-4">
        {/* Enable Toggle */}
        <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <span className="font-medium">Enable Sound</span>
          <button
            type="button"
            onClick={() => updateSettings({ enabled: !settings.enabled })}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
              ${settings.enabled ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition transition-transform shadow-sm
                ${settings.enabled ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>

        {/* Sound Selection */}
        <div
          className={`space-y-2 transition-opacity duration-200 ${settings.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
        >
          <label
            htmlFor="sound-select"
            className="text-sm font-semibold text-gray-600 dark:text-gray-400 ml-1"
          >
            Sound Type
          </label>
          <div className="grid gap-2" id="sound-select">
            {[
              {
                id: SOUNDS.MECHANICAL,
                label: 'Mechanical (Clicky)',
                icon: '⌨️',
              },
              {
                id: SOUNDS.TYPEWRITER,
                label: 'Typewriter (Thocky)',
                icon: '📠',
              },
              { id: SOUNDS.DIGITAL, label: 'Digital (Sci-Fi)', icon: '👾' },
              { id: SOUNDS.BUBBLE, label: 'Bubble (Pop)', icon: '🫧' },
              { id: SOUNDS.LAPTOP, label: 'Laptop (Subtle)', icon: '💻' },
            ].map((option) => (
              <button
                type="button"
                key={option.id}
                onClick={() => updateSettings({ soundId: option.id })}
                className={`
                  flex items-center justify-between w-full px-4 py-3 rounded-xl border text-left transition-all
                  ${
                    settings.soundId === option.id
                      ? 'bg-indigo-50 border-indigo-200 dark:bg-indigo-900/30 dark:border-indigo-500/50 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-500/30'
                      : 'bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750'
                  }
                `}
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">{option.icon}</span>
                  <span className="font-medium">{option.label}</span>
                </span>
                {settings.soundId === option.id && (
                  <div className="h-2 w-2 rounded-full bg-indigo-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Volume Slider */}
        <div
          className={`space-y-2 pt-2 transition-opacity duration-200 ${settings.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
        >
          <div className="flex justify-between items-center px-1">
            <label
              htmlFor="volume-slider"
              className="text-sm font-semibold text-gray-600 dark:text-gray-400"
            >
              Volume
            </label>
            <span className="text-xs font-mono text-gray-500">
              {Math.round(settings.volume * 100)}%
            </span>
          </div>
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.volume}
            onChange={(e) =>
              updateSettings({ volume: parseFloat(e.target.value) })
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-indigo-600"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
