// 앱 화면(같은 사이트의 파일)만 저장해 두고, 인터넷이 끊겼을 때 그걸로 띄운다.
// Google 로그인·캘린더 API 요청은 건드리지 않는다.
// 같은 주소(github.io)의 다른 앱 저장본은 지우지도 읽지도 않는다.
const CACHE = "calendar-v20";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("calendar-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 항상 최신 파일을 먼저 받아 오고(network-first), 실패하면 저장본을 쓴다
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match(req, {ignoreSearch: true}).then(r => r || c.match("./index.html"))))
  );
});
