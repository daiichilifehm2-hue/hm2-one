/* sw v2 (23/12/2026): trang của chính hm2-one (index.html, thu.html...) luôn lấy bản mới từ mạng, không dùng bản giữ tạm 10 phút; mất mạng thì dùng cách cũ. Mọi thứ khác đi thẳng như trước. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;
  if(r.method==='GET'&&r.mode==='navigate'&&new URL(r.url).origin===self.location.origin){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).catch(function(){return fetch(r)}));return}
  e.respondWith(fetch(r))});
