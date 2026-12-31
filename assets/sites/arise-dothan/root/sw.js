/* Church 13:8 service worker — app shell caching + offline support.
 * Served from the site root (/sw.js) so its scope covers the whole site.
 * Strategy:
 *   - App-shell navigations (the installed-app pages) = stale-while-revalidate,
 *     so the home screen opens INSTANTLY from cache and refreshes in the
 *     background. The live bits (devotional, prayer wall, your next step) are
 *     fetched by JS after load, so a cached shell is always current enough.
 *   - Other navigations (public website pages) = network-first for freshness,
 *     with a cached/offline fallback.
 *   - Static assets (CSS/JS/images) = stale-while-revalidate.
 * Bump VERSION to invalidate caches. */
var VERSION = 'c138-v205';
var CACHE = 'church138-' + VERSION;
var OFFLINE_URL = '/offline.html';
// Precache the shell + the top app destinations so their first open is instant
// too. Added resiliently (a missing one never breaks install).
// The Rule of Life (/rule/) and its data files (the daily offices + the
// year-long Lectio plan) are precached so the whole devotional works offline.
var PRECACHE = ['/', '/app-home/', '/mission/', '/bells/', '/dmc/', '/gospel/', '/rule/', '/rhythms/', OFFLINE_URL,
  '/keeper-offices.js', '/keeper-lectio.js',
  // Global "save as you type" safety net (so drafts persist offline too).
  '/js/autodraft.js',
  // Language engine + Spanish dictionary (so the toggle works offline).
  '/i18n.js', '/i18n-es.js',
  // Self-hosted QR library (used by /app/ + /app-keeper/) and the static
  // pre-rendered QR for app-home's "Share the app" — both same-origin so they
  // work offline and can't be blocked like a third-party CDN.
  '/qrcode.min.js', '/qr-app-home.svg',
  '/favicon-32x32.png', '/apple-touch-icon.png', '/android-chrome-192x192.png',
  // Self-hosted primary Latin faces so first paint has the real fonts ready.
  '/fonts/fraunces-latin.woff2', '/fonts/jost-latin.woff2'];

// Pages that belong to the installed app experience — served cache-first
// (stale-while-revalidate) on navigation so they feel instant.
var APP_SHELL = ['/app-home/', '/bells/', '/dmc/', '/mission/', '/gospel/', '/equip/',
  '/family/', '/baptism/', '/spirit/', '/app-orientation/', '/keeper/', '/members/', '/rule/', '/rhythms/', '/disciple/',
  '/gatherings/', '/give/', '/connect/', '/21-days/', '/messages/', '/live/'];
function normPath(p) { p = p.replace(/index\.html$/, ''); if (p.length > 1) p = p.replace(/\/$/, '') + '/'; return p; }
function isAppShell(p) { p = normPath(p); for (var i = 0; i < APP_SHELL.length; i++) if (p === APP_SHELL[i]) return true; return false; }

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      // cache.add each URL individually so one failure can't abort the install
      .then(function (cache) { return Promise.all(PRECACHE.map(function (u) { return cache.add(u).catch(function () {}); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  // Let cross-origin requests (analytics, YouTube) go to network. Fonts are now
  // self-hosted (same-origin), so they fall through to the static-asset cache below.
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // App-shell pages: stale-while-revalidate — return the cached shell instantly
    // (if we have it) and refresh it in the background for next time.
    if (isAppShell(url.pathname)) {
      event.respondWith(
        caches.match(req).then(function (hit) {
          var network = fetch(req).then(function (res) {
            if (res && res.status === 200) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
            return res;
          }).catch(function () {
            return hit || caches.match('/app-home/').then(function (h) { return h || caches.match(OFFLINE_URL); });
          });
          return hit || network;
        })
      );
      return;
    }
    // Website pages: network-first, then cached page, then offline fallback.
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          if (hit) return hit;
          return caches.match('/').then(function (home) {
            return home || caches.match(OFFLINE_URL);
          });
        });
      })
    );
    return;
  }

  // Static assets: stale-while-revalidate. ignoreSearch so cache-busted query
  // variants (e.g. /i18n-es.js?v=…) resolve to the precached file when offline.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});

// Clicking a notification focuses the app (or opens the app home).
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || '/app-home/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});

// Server-sent push (future phase — needs a push service + VAPID keys + a sender).
// Handler is in place so adding real push later is a sending-side change only.
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data && event.data.text() }; }
  var title = data.title || 'Church 13:8';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || '',
      icon: '/android-chrome-192x192.png',
      badge: '/favicon-32x32.png',
      data: { url: data.url || '/app-home/' }
    })
  );
});
