import { useSyncExternalStore } from 'react'

interface InstallEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: string }>
}

let installEvent: InstallEvent | null = null
let waiting: ServiceWorker | null = null
let offlineReady = false
let snapshot = { canInstall: false, updateReady: false, offlineReady: false }
const listeners = new Set<() => void>()

function emit() {
  snapshot = { canInstall: Boolean(installEvent), updateReady: Boolean(waiting), offlineReady }
  listeners.forEach((l) => l())
}

export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  installEvent = e as InstallEvent
  emit()
})
window.addEventListener('appinstalled', () => {
  installEvent = null
  emit()
})

export async function promptInstall() {
  if (!installEvent) return
  await installEvent.prompt()
  await installEvent.userChoice
  installEvent = null
  emit()
}

export function applyUpdate() {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
  waiting?.postMessage('skip-waiting')
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js')
      const track = (worker: ServiceWorker | null) => {
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            waiting = worker
            emit()
          }
        })
      }
      if (reg.waiting && navigator.serviceWorker.controller) waiting = reg.waiting
      track(reg.installing)
      reg.addEventListener('updatefound', () => track(reg.installing))
      await navigator.serviceWorker.ready
      offlineReady = true
      emit()
      // Pide al navegador que no borre el progreso si falta espacio.
      await navigator.storage?.persist?.()
    } catch {
      /* La app sigue funcionando sin modo offline. */
    }
  })
}

export const usePwa = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => snapshot,
  )
