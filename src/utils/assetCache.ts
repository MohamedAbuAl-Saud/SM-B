const CACHE_COOKIE_NAME = 'sm_cache_ready';
const CACHE_STORAGE_FLAG = 'sm_assets_cached_v7';

export const PORTFOLIO_ASSETS: string[] = [
  '/SM.jpg',
  '/assets/aistudio/image_ab889ab9__1__3e662329.jpg',
  '/ic.png',
  '/favicon.png',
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
];

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function setFunctionalCookie(name: string, value: string, days = 30): void {
  if (typeof document === 'undefined') return;
  const maxAge = days * 24 * 60 * 60;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax${secure}`;
}

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

async function runPreloadQueue(urls: string[], concurrency = 4): Promise<void> {
  let index = 0;

  const worker = async () => {
    while (index < urls.length) {
      const current = urls[index++];
      await preloadAndDecodeImage(current);
    }
  };

  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, () => worker()));
}

let cacheWarmupStarted = false;

export function warmPortfolioCache(): void {
  if (typeof window === 'undefined' || cacheWarmupStarted) return;
  cacheWarmupStarted = true;

  // Register Service Worker so all static images, icons & credentials stay cached in browser storage
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => undefined);
  }

  const alreadyReady =
    getCookie(CACHE_COOKIE_NAME) === '1' &&
    localStorage.getItem(CACHE_STORAGE_FLAG) === '1';

  const startWarmup = () => {
    // Even if already cached, gently pre-decode certificates & hero assets for zero scroll stutter
    const targets = alreadyReady
      ? PORTFOLIO_ASSETS.slice(0, 44)
      : PORTFOLIO_ASSETS;

    runPreloadQueue(targets, alreadyReady ? 6 : 4).then(() => {
      setFunctionalCookie(CACHE_COOKIE_NAME, '1', 30);
      try {
        localStorage.setItem(CACHE_STORAGE_FLAG, '1');
      } catch {
        // Ignore storage quota restrictions
      }
    });
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(startWarmup, { timeout: 600 });
  } else {
    window.setTimeout(startWarmup, 150);
  }
}
