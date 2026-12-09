/* English Farm — service worker (offline)
   - Precache: trang chính + manifest + icon.
   - Audio assets/audio/*.mp3: cache-first, nghe 1 lần là lần sau offline vẫn nghe được.
   - Trang HTML: network-first (luôn ưu tiên bản mới nhất), mất mạng thì dùng bản đã cache. */
var CORE = "ef-core-v3", AUDIO = "ef-audio-v2"; /* v2: thay toàn bộ MP3 đã chuẩn hoá âm lượng — đổi tên cache để máy người học bỏ bản tiếng cũ đã lưu */
var CORE_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CORE).then(function(c){ return c.addAll(CORE_FILES); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if(k !== CORE && k !== AUDIO) return caches.delete(k);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  var url = new URL(e.request.url);

  /* Audio: cache-first */
  if(url.pathname.indexOf("/assets/audio/") >= 0 && url.pathname.slice(-4) === ".mp3"){
    e.respondWith(
      caches.open(AUDIO).then(function(c){
        return c.match(e.request).then(function(hit){
          if(hit) return hit;
          return fetch(e.request).then(function(res){
            if(res && res.status === 200) c.put(e.request, res.clone());
            return res;
          });
        });
      })
    );
    return;
  }

  /* Điều hướng / HTML: network-first, rớt mạng dùng cache */
  if(e.request.mode === "navigate" || url.pathname.slice(-5) === ".html"){
    e.respondWith(
      fetch(e.request).then(function(res){
        var copy = res.clone();
        caches.open(CORE).then(function(c){ c.put("./index.html", copy); });
        return res;
      }).catch(function(){ return caches.match("./index.html"); })
    );
    return;
  }

  /* Còn lại (manifest, icon...): cache-first, thiếu thì tải mạng */
  e.respondWith(
    caches.match(e.request).then(function(hit){ return hit || fetch(e.request); })
  );
});
