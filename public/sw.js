const CACHE_NAME = 'sm-portfolio-cache-v7';

const PRECACHE_ASSETS = [
  '/',
  '/SM.jpg',
  '/assets/aistudio/image_ab889ab9__1__3e662329.jpg',
  '/ic.png',
  '/favicon.png',
  '/llms.txt',
  '/1.jpg',
  '/2.jpg',
  '/3.jpg',
  '/4.jpg',
  '/5.jpg',
  '/6.jpg',
  '/7.jpg',
  '/8.jpg',
  '/9.jpg',
  '/10.jpg',
  '/11.jpg',
  '/12.jpg',
  '/13.jpg',
  '/14.jpg',
  '/15.jpg',
  '/16.jpg',
  '/17.jpg',
  '/about_cyber_learner_1794421080619.jpg',
  '/journey_timeline_cyber_bg_1794434159318.jpg',
  '/knowledge_sharing_bg_1794434203204.jpg',
  '/contact_cyber_bg_1794434214362.jpg',
  '/quote_timeline_cyber_bg_1794429108432.jpg',
  '/roadmap_deepening_cyber_bg_1794430824138.jpg',
  '/logo_python_cyber_1794427606692.jpg',
  '/logo_linux_cyber_1794427607786.jpg',
  '/logo_bash_terminal_cyber_1794427609416.jpg',
  '/logo_sql_php_cyber_1794427609139.jpg',
  '/logo_cpp_systems_cyber_1794427609761.jpg',
  '/icons/github.svg',
  '/icons/tryhackme.svg',
  '/icons/telegram.svg',
  '/icons/tiktok.svg',
  '/icons/whatsapp.svg',
  '/icons/python.svg',
  '/icons/linux.svg',
  '/icons/bash.svg',
  '/icons/php.svg',
  '/icons/sql.svg',
  '/icons/c.svg',
  '/icons/cpp.svg',
  '/icons/javascript.svg',
  '/icons/html5.svg',
  '/icons/css3.svg',
  '/icons/azure.svg',
  '/icons/kalilinux.svg',
  '/icons/cisco.svg',
  '/icons/fortinet.svg',
  '/icons/wireshark.svg',
  '/icons/owasp.svg',
  '/icons/windows.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept Vite dev/HMR/source endpoints
  if (
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  const isStaticAsset =
    /\.(jpg|jpeg|png|svg|webp|ico|woff2?|css|js|txt|xml)$/i.test(url.pathname) ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/assets/');

  if (isStaticAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          return cached;
        }
        try {
          const response = await fetch(request);
          if (response && response.status === 200) {
            cache.put(request, response.clone());
          }
          return response;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
    );
  }
});
