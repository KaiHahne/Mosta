/* Same-origin offline shell: no analytics, CDNs or third-party requests.
 *
 * Cache versioning: bump CACHE_VERSION on every deploy that changes the shell
 * or the offline package. Old "mosta-shell-*" and "mosta-offline-paket-*" caches
 * are deleted on activate.
 *
 * Hard offline rules:
 * - "/api/*" is NEVER cached (live data, e.g. exam dates).
 * - "/kalender" is never cached and not part of the offline package: in the
 *   offline path the exam calendar is deactivated instead of showing dates.
 * - Static assets and the offline package are served cache-first.
 *
 * Written in ES2015+ without optional chaining, nullish coalescing or
 * String.prototype.matchAll so older Safari service workers can parse it.
 */
var CACHE_VERSION = "v3";
var SHELL_CACHE = "mosta-shell-" + CACHE_VERSION;
var OFFLINE_PACKAGE_CACHE = "mosta-offline-paket-" + CACHE_VERSION;

var CORE_PAGES = [
  "/",
  "/offline",
  "/ausbildung",
  "/leben-in-deutschland",
  "/vorwort",
  "/haushalt",
  "/wegweiser",
  "/einstellungen",
];
var OFFLINE_PACKAGE_ROUTES = CORE_PAGES.slice();
var SHELL_ASSETS = [
  "/manifest.webmanifest",
  "/icon.svg",
  "/icons/mosta-192.png",
  "/icons/mosta-512.png",
  "/icons/apple-touch-icon.png",
];

/* Never cached: live API data and the exam calendar. */
var DENYLIST_PATHS = ["/kalender"];
var DENYLIST_PREFIXES = ["/api/"];

function isDenylisted(pathname) {
  for (var i = 0; i < DENYLIST_PREFIXES.length; i += 1) {
    if (pathname.indexOf(DENYLIST_PREFIXES[i]) === 0) return true;
  }
  for (var j = 0; j < DENYLIST_PATHS.length; j += 1) {
    if (pathname === DENYLIST_PATHS[j]) return true;
  }
  return false;
}

function fetchAndCache(cache, request) {
  return fetch(request).then(function (response) {
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  });
}

function precacheUrls(cache, urls) {
  return Promise.all(
    urls.map(function (url) {
      return fetch(url).then(function (response) {
        if (!response || !response.ok) throw new Error("Precache failed: " + url);
        return cache.put(url, response);
      });
    }),
  );
}

/* Collect /_next/static/ asset URLs from cached HTML without matchAll. */
function collectUrls(html, pattern, into) {
  var regex = new RegExp(pattern, "g");
  var match;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) into[match[1]] = true;
  }
}

/** Discover the actual build assets referenced by every precached page and CSS. */
function discoverBuildAssets(cache) {
  var staticUrls = {};
  return Promise.all(
    CORE_PAGES.map(function (page) {
      return cache.match(page).then(function (response) {
        if (!response) return null;
        return response.text();
      });
    }),
  )
    .then(function (htmls) {
      htmls.forEach(function (html) {
        if (html)
          collectUrls(html, "(?:src|href)=[\"'](\\/_next\\/static\\/[^\"']+)[\"']", staticUrls);
      });
      var urls = Object.keys(staticUrls);
      var cssUrls = urls.filter(function (url) {
        return /\.css$/.test(url);
      });
      return precacheUrls(cache, urls).then(function () {
        return Promise.all(
          cssUrls.map(function (cssUrl) {
            return cache
              .match(cssUrl)
              .then(function (response) {
                return response ? response.text() : null;
              })
              .then(function (css) {
                if (!css) return;
                var found = {};
                collectUrls(css, "url\\(([^)]+)\\)", found);
                var fonts = Object.keys(found).map(function (raw) {
                  var trimmed = raw.trim().replace(/^["']|["']$/g, "");
                  if (!trimmed || trimmed.indexOf("data:") === 0) return null;
                  var resolved = new URL(trimmed, new URL(cssUrl, self.location.origin));
                  if (resolved.origin !== self.location.origin) return null;
                  return resolved.pathname + resolved.search;
                });
                return precacheUrls(
                  cache,
                  fonts.filter(function (url) {
                    return typeof url === "string";
                  }),
                );
              });
          }),
        );
      });
    })
    .catch(function () {
      // Asset discovery is best-effort; the shell routes stay cached either way.
    });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    (async function () {
      var shell = await caches.open(SHELL_CACHE);
      await shell.addAll(CORE_PAGES.concat(SHELL_ASSETS));
      var packageCache = await caches.open(OFFLINE_PACKAGE_CACHE);
      await precacheUrls(packageCache, OFFLINE_PACKAGE_ROUTES);
      await discoverBuildAssets(shell);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    (async function () {
      var keys = await caches.keys();
      await Promise.all(
        keys
          .filter(function (key) {
            var isShell = key.indexOf("mosta-shell-") === 0 && key !== SHELL_CACHE;
            var isPackage =
              key.indexOf("mosta-offline-paket-") === 0 && key !== OFFLINE_PACKAGE_CACHE;
            return isShell || isPackage;
          })
          .map(function (key) {
            return caches.delete(key);
          }),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", function (event) {
  var data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (data.type === "PRECACHE_OFFLINE_PACKAGE") {
    event.waitUntil(
      (async function () {
        var cache = await caches.open(OFFLINE_PACKAGE_CACHE);
        var cachedRoutes = [];
        var missingRoutes = [];
        for (var i = 0; i < OFFLINE_PACKAGE_ROUTES.length; i += 1) {
          var route = OFFLINE_PACKAGE_ROUTES[i];
          try {
            var existing = await cache.match(route);
            if (existing) {
              cachedRoutes.push(route);
              continue;
            }
            var response = await fetch(route);
            if (response && response.ok) {
              await cache.put(route, response);
              cachedRoutes.push(route);
            } else {
              missingRoutes.push(route);
            }
          } catch (error) {
            missingRoutes.push(route);
          }
        }
        var reply = {
          type: "OFFLINE_PACKAGE_STATUS",
          ok: missingRoutes.length === 0,
          cacheName: OFFLINE_PACKAGE_CACHE,
          cachedRoutes: cachedRoutes,
          missingRoutes: missingRoutes,
        };
        if (event.ports && event.ports[0]) event.ports[0].postMessage(reply);
      })(),
    );
  }
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isDenylisted(url.pathname)) return; // live data and calendar stay network-only
  // Uncached RSC payloads are never faked offline.
  if (request.headers.get("RSC") === "1" || url.searchParams.has("_rsc")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async function () {
        var shell = await caches.open(SHELL_CACHE);
        var packageCache = await caches.open(OFFLINE_PACKAGE_CACHE);
        // Cache-first for the offline package, network-first with cache update
        // for other pages so content stays fresh while online.
        var cached = (await packageCache.match(request)) || (await shell.match(request));
        if (cached && OFFLINE_PACKAGE_ROUTES.indexOf(url.pathname) !== -1) return cached;
        try {
          var response = await fetch(request);
          if (response && response.ok) {
            shell.put(request, response.clone());
          }
          return response;
        } catch (error) {
          if (cached) return cached;
          return (await shell.match(url.pathname)) || (await shell.match("/")) || Response.error();
        }
      })(),
    );
    return;
  }

  // Static assets and shell documents: cache-first, then network + cache.
  event.respondWith(
    (async function () {
      var shell = await caches.open(SHELL_CACHE);
      var cached = await shell.match(request);
      if (cached) return cached;
      try {
        return await fetchAndCache(shell, request);
      } catch (error) {
        return Response.error();
      }
    })(),
  );
});
