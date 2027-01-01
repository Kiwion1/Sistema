// Sistema v2: network-first navigation, offline fallback.
var V='sistema-v2.12';
var FILES=['./','./index.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('sistema-')===0&&k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(function(r){if(!r.ok)throw Error('navigation');var copy=r.clone();return caches.open(V).then(function(c){return c.put(e.request,copy)}).catch(function(){}).then(function(){return r})}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('./index.html')})}));return}e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});
