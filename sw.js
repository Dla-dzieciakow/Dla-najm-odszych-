const V='eq-v13'; // podbij numer przy każdej nowej wersji
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','sounds/horse.mp3','sounds/dog.mp3','sounds/cow.mp3','sounds/duck.mp3','sounds/cat.mp3','sounds/pig.mp3','sounds/sheep.mp3','sounds/rabbit.mp3','sounds/tractor.mp3','sounds/dino.mp3','sounds/dino_yum.mp3','sounds/dino_ble.mp3','sounds/monster_yum.mp3','sounds/monster_ble.mp3','sounds/robot_snap.mp3','sounds/robot_servo.mp3','sounds/robot_done.mp3','sounds/ui_pop.mp3','sounds/ui_correct.mp3','sounds/ui_wrong.mp3','sounds/cash_register.mp3','sounds/balloon_pop.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))))});
