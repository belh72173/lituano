import { useSyncExternalStore } from 'react'

const subscribe = (l: () => void) => {
  window.addEventListener('hashchange', l)
  return () => window.removeEventListener('hashchange', l)
}

export const useRoute = (): string[] => useSyncExternalStore(subscribe, () => location.hash).replace(/^#\/?/, '').split('/').filter(Boolean)

export const go = (path: string, replace = false) => {
  if (replace) {
    history.replaceState(null, '', `#/${path}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else location.hash = `/${path}`
}
