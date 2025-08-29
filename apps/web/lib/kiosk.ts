'use client'

export function isKiosk(): boolean {
  if (typeof window === 'undefined') return false
  
  // Check URL parameter
  const urlParams = new URLSearchParams(window.location.search)
  if (urlParams.get('kiosk') === '1') return true
  
  // Check localStorage flag
  if (localStorage.getItem('kiosk-mode') === 'true') return true
  
  return false
}

export function enableKioskMode(): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem('kiosk-mode', 'true')
  window.location.href = '/?kiosk=1'
}

export function disableKioskMode(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem('kiosk-mode')
  window.location.href = '/'
}

export async function requestWakeLock(): Promise<void> {
  if (typeof window === 'undefined') return
  
  try {
    if ('wakeLock' in navigator) {
      await navigator.wakeLock.request('screen')
      console.log('Wake lock requested')
    }
  } catch (error) {
    console.warn('Wake lock not supported or denied:', error)
  }
}

export function releaseWakeLock(): void {
  if (typeof window === 'undefined') return
  
  try {
    if ('wakeLock' in navigator && navigator.wakeLock) {
      navigator.wakeLock.release()
      console.log('Wake lock released')
    }
  } catch (error) {
    console.warn('Error releasing wake lock:', error)
  }
}

export function validatePin(pin: string): boolean {
  const expectedPin = process.env.NEXT_PUBLIC_KIOSK_PIN || '1234'
  return pin === expectedPin
}

export function disableTextSelection(): void {
  if (typeof window === 'undefined') return
  
  document.body.style.userSelect = 'none'
  document.body.style.webkitUserSelect = 'none'
  document.body.style.webkitTouchCallout = 'none'
  document.body.style.webkitTapHighlightColor = 'transparent'
}

export function enableTextSelection(): void {
  if (typeof window === 'undefined') return
  
  document.body.style.userSelect = ''
  document.body.style.webkitUserSelect = ''
  document.body.style.webkitTouchCallout = ''
  document.body.style.webkitTapHighlightColor = ''
}