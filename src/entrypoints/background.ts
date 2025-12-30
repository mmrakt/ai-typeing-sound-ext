export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });

  // Handle sound loading requests from content scripts (CSP bypass)
  browser.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'LOAD_SOUND_DATA') {
      fetch(message.url)
        .then((res) => res.arrayBuffer())
        .then((buffer) => {
          // Send as regular array because ArrayBuffer can't always be structured-cloned directly in all browsers/versions
          sendResponse({ data: Array.from(new Uint8Array(buffer)) });
        })
        .catch((err) => {
          console.error('Failed to fetch sound in background:', err);
          sendResponse({ error: err.message });
        });
      return true; // Keep channel open for async response
    }
  });
});
