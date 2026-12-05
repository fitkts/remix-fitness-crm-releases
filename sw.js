/* public/sw.js
 * Remix Fitness CRM — 태블릿(안드로이드/갤럭시 탭) PWA 설치를 위한 최소 서비스 워커.
 *
 *  · 목적: 홈 화면 설치(standalone) 요건 충족 + 오프라인에서도 앱 껍데기(index.html)는 열리게.
 *  · 캐시 정책: 앱 문서(index.html)만 네트워크 우선 + 실패 시 캐시 폴백.
 *    (해시가 붙은 번들 자산은 브라우저 HTTP 캐시에 맡겨, 새 버전 배포 시 옛 파일이 고정되지 않게 한다)
 *
 *  v1.0.38 · http(s) 이외 요청은 절대 가로채지 않는다.
 *   · Electron 은 앱을 `file:///.../dist/index.html` 로 연다. 예전에는 이 워커가 그 요청의
 *     FetchEvent 를 잡아 네트워크 오류 응답으로 돌려주면서 앱이 -2(ERR_FAILED) 로 열리지 않았다.
 *   · 렌더러(Electron)는 등록 자체를 하지 않지만, 이미 등록된 워커가 남아 있어도
 *     이 가드 덕분에 file: 요청은 그대로 통과한다(2중 안전장치).
 */
const CACHE_NAME = 'remix-crm-shell-v2';
const SHELL_URLS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

/** http(s) 요청인지 — PWA 웹에서만 캐시·가로채기를 한다. */
const isWebRequest = (url) => /^https?:\/\//i.test(String(url || ''));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_URLS).catch(() => undefined))
      .then(() => self.skipWaiting())
      .catch(() => undefined)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .catch(() => undefined)
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (!request) return;
  // 1) 비-HTTP(file://, chrome-extension:// 등) 요청은 가로채지 않는다 — Electron 앱 진입 보호.
  if (!isWebRequest(request.url)) return;
  // 2) GET 이 아닌 요청은 그대로 통과.
  if (request.method !== 'GET') return;

  // 앱 문서(내비게이션)만 네트워크 우선 — 실패하면 캐시된 껍데기로 연다.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => undefined);
          return response;
        })
        .catch(async () => (await caches.match('./index.html')) || (await caches.match('./')) || Response.error())
    );
  }
});
