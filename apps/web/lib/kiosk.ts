export function isKiosk(): boolean {
  if (typeof window === 'undefined') return false;
  const urlFlag = new URLSearchParams(window.location.search).get('kiosk') === '1';
  const stored = localStorage.getItem('kiosk') === '1';
  return urlFlag || stored;
}

export async function enableWakeLock() {
  if (typeof window === 'undefined') return;
  try {
    // @ts-ignore
    if (navigator.wakeLock && 'request' in navigator.wakeLock) {
      // @ts-ignore
      await navigator.wakeLock.request('screen');
    }
  } catch {
    // Ignore if not supported
  }
}
