const CACHE = 'amberlingo-4ec94b1abb05'
const FILES = ["./","./assets/bricolage-grotesque-extra-wght-normal-DEFwL0lm.woff2","./assets/bricolage-grotesque-latin-ext-wght-normal-fWpxrYwH.woff2","./assets/bricolage-grotesque-latin-wght-normal-C2m4YLzX.woff2","./assets/bricolage-grotesque-vietnamese-wght-normal-Cu4hhym5.woff2","./assets/figtree-latin-ext-wght-normal-Bvw4GXKz.woff2","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-0N8lhS4y.js","./assets/index-BgU6neVt.css","./assets/uicons-bold-rounded-MQNABNC6-BFPrIFeu.woff2","./icons/amberlingo.ico","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon.svg","./icons/maskable-512.png","./index.html","./manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((url) => new Request(url, { cache: 'reload' })))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => /^(gintaras|amberlingo)-/.test(k) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(request, { ignoreVary: true })
      if (hit) return hit
      try {
        return await fetch(request)
      } catch (error) {
        if (request.mode === 'navigate') return cache.match('./')
        throw error
      }
    }),
  )
})
