import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: 'src',
  publicDir: 'src/public',
  modules: ['@wxt-dev/module-react'],
  manifest: {
    permissions: ['storage'],
    web_accessible_resources: [
      {
        resources: ['sounds/*.wav'],
        matches: ['*://*/*'],
      },
    ],
  },
});
