/* global self, caches, URL, Request, fetch, __ASSETS__ */
// Inject only paths from this production build. Never cache arbitrary requests.
const prefix = 'moneywise-shell:' + self.registration.scope + ':'
const cacheName = prefix + '__VERSION__'
const assets = new Set(__ASSETS__.map(file => new URL(file, self.registration.scope).href))
const index = new URL('index.html', self.registration.scope).href

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    const requests = [...assets].map(url => new Request(url, {
      cache: 'reload', credentials: 'omit', redirect: 'error', mode: 'same-origin'
    }))
    // Atomic batch. A failed download leaves the previous worker active.
    await cache.addAll(requests)
    for (const request of requests) {
      const response = await cache.match(request)
      if (!response || (!request.url.endsWith('.html') && response.headers.get('content-type')?.includes('text/html'))) {
        await caches.delete(cacheName)
        throw Error('Incomplete offline build')
      }
    }
  })())
})

// Allow an updated worker to wait for open tabs and unfinished forms.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  url.hash = ''
  const path = request.mode === 'navigate' && url.href === self.registration.scope ? index : url.href
  if (!assets.has(path)) return
  event.respondWith(caches.open(cacheName).then(cache => cache.match(path)).then(hit => hit || fetch(request)))
})
