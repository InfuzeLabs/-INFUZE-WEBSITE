/**
 * Tracks download start events when the user clicks the Download APK button.
 * Fails silently so direct download is never disrupted.
 */
export const trackDownload = () => {
  try {
    fetch('/api/downloads/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }).catch(() => {});
  } catch {
    // Ignore any tracking exceptions
  }
};
