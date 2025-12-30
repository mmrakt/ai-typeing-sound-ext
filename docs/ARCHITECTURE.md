# ディレクトリ構成

以下はディレクトリ構成イメージ。具体的な機能やファイル名は都度検討。

```
.
├─ package.json
├─ tsconfig.json
├─ biome.json
├─ vitest.config.ts
├─ wxt.config.ts
├─ README.md
├─ assets/
│  ├─ icons/
│  │  ├─ icon-16.png
│  │  ├─ icon-32.png
│  │  ├─ icon-48.png
│  │  └─ icon-128.png
│  └─ sounds/
│     ├─ type-1.wav
│     ├─ type-2.wav
│     └─ done.wav
├─ entrypoints/
│  ├─ background.ts
│  ├─ content/
│  │  └─ typing-sound.ts
│  ├─ options/
│  │  └─ index.tsx
│  └─ popup/
│     └─ index.tsx
└─ src/
   ├─ shared/
   │  ├─ types/
   │  │  ├─ settings.ts
   │  │  └─ sites.ts
   │  ├─ constants/
   │  │  ├─ sites.ts
   │  │  └─ storage-keys.ts
   │  ├─ messaging/
   │  │  ├─ channel.ts
   │  │  └─ events.ts
   │  ├─ test/
   │  │  ├─ mocks/
   │  │  │  ├─ audio-context.ts
   │  │  │  └─ storage.ts
   │  │  └─ helpers/
   │  │     └─ timers.ts
   │  └─ utils/
   │     ├─ dom.ts
   │     ├─ dom.test.ts
   │     ├─ time.ts
   │     └─ time.test.ts
   ├─ features/
   │  ├─ detector/
   │  │  ├─ types.ts
   │  │  ├─ engine.ts
   │  │  ├─ engine.test.ts
   │  │  ├─ heuristics.ts
   │  │  ├─ heuristics.test.ts
   │  │  └─ targets/
   │  │     ├─ index.ts
   │  │     ├─ chatgpt.ts
   │  │     ├─ chatgpt.test.ts
   │  │     ├─ claude.ts
   │  │     ├─ claude.test.ts
   │  │     ├─ gemini.ts
   │  │     └─ gemini.test.ts
   │  ├─ audio/
   │  │  ├─ types.ts
   │  │  ├─ audio-engine.ts
   │  │  ├─ audio-engine.test.ts
   │  │  ├─ sound-bank.ts
   │  │  ├─ sound-bank.test.ts
   │  │  ├─ unlock.ts
   │  │  └─ unlock.test.ts
   │  └─ settings/
   │     ├─ defaults.ts
   │     ├─ schema.ts
   │     ├─ storage.ts
   │     └─ storage.test.ts
   └─ ui/
      ├─ options/
      │  ├─ app.tsx
      │  ├─ app.test.tsx
      │  └─ components/
      │     ├─ Toggle.tsx
      │     ├─ Toggle.test.tsx
      │     ├─ Slider.tsx
      │     ├─ Slider.test.tsx
      │     ├─ Select.tsx
      │     ├─ Select.test.tsx
      │     ├─ SiteList.tsx
      │     └─ SiteList.test.tsx
      └─ popup/
         ├─ app.tsx
         ├─ app.test.tsx
         └─ components/
            ├─ QuickToggle.tsx
            └─ QuickToggle.test.tsx

```
