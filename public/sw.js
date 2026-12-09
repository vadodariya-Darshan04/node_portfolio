// Simple service worker: fast repeat visits and a basic offline fallback.
// Bump VERSION when you want every visitor to drop old caches.
const VERSION = 'v1'
const PAGES = `pages-${VERSION}`
const ASSETS = `assets-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.add('/')).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![PAGES, ASSETS].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  // Never touch the chatbot API, EmailJS or other origins' APIs
  if (url.pathname.startsWith('/api/')) return
  if (url.origin !== self.location.origin && !/fonts\.(googleapis|gstatic)\.com|jsdelivr\.net/.test(url.host)) return

  // Pages: network first, fall back to the cached copy when offline
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone()
          caches.open(PAGES).then((c) => c.put(request, copy))
          return res
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match('/')))
    )
    return
  }

  // Static files, images and fonts: serve cached, refresh in the background
  event.respondWith(
    caches.open(ASSETS).then((cache) =>
      cache.match(request).then((hit) => {
        const network = fetch(request)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) cache.put(request, res.clone())
            return res
          })
          .catch(() => hit)
        return hit || network
      })
    )
  )
})
