/* 에픽영어독일어 · 무학년제 수업 시간표 — 서비스 워커 (PWA 설치 · 오프라인 껍데기) */
var CACHE = "timetable-shell-20261228a";
var SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=20261228a",
  "./app.js?v=20261228a",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./favicon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  /* Supabase 등 다른 도메인 요청은 건드리지 않음 (항상 네트워크로) */
  if (url.origin !== self.location.origin) return;

  /* 같은 사이트 파일: 네트워크 우선, 실패하면 캐시 */
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 503, statusText: "offline" });
      });
    })
  );
});
