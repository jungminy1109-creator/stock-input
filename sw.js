// 홈 화면 앱 설치용 최소 서비스워커 (캐시하지 않음 — 항상 최신 데이터)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
