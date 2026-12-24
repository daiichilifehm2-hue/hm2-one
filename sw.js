/* sw v3 (24/12/2026): trang của chính hm2-one (index.html, thu.html), biểu tượng và manifest mở ngay từ bản giữ trên máy, đồng thời tải bản mới ở phía sau để dùng cho lần mở kế tiếp. Chưa có bản giữ thì lấy từ mạng như v2. App Google Apps Script và mọi địa chỉ khác đi thẳng, không giữ. Quay lại: dán lại sw.js v2 (v2 không dùng kho này). */
var KHO='hm2one-trang-1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  if(r.mode!=='navigate'&&!/\.(png|json)$/.test(u.pathname))return;
  var khoa=u.origin+u.pathname,mang=fetch(r.mode==='navigate'?r.url:r,{cache:'no-store',credentials:'same-origin'}).then(function(x){
    if(!x.ok||x.redirected)return x;var b=x.clone();return caches.open(KHO).then(function(c){return c.put(khoa,b)}).catch(function(){}).then(function(){return x})});
  e.waitUntil(mang.catch(function(){}));
  e.respondWith(caches.open(KHO).then(function(c){return c.match(khoa)}).catch(function(){}).then(function(co){return co||mang.catch(function(){return fetch(r)})}))});
