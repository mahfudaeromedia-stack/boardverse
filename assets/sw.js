const CACHE='family-games-0.7.6';
const OPTIONAL=['/playverse/spin-clash/Inferno_Fang_R01.glb','/playverse/spin-clash/Modular_Parts.glb','/manifest.webmanifest','/audio/motion-lab.mp3','/audio/instruments/angklung-sustain.json','/audio/instruments/angklung-sustain.wav','/posters/ludo.webp','/posters/snakes.webp','/posters/property.webp','/posters/rhythm.webp','/posters/saber.webp','/posters/angklung.webp','/audio/events/snake.mp3','/audio/events/launch.mp3','/audio/events/capture.mp3','/audio/events/chance.mp3','/audio/events/build.mp3','/audio/events/jail.mp3','/audio/events/finish.mp3','/audio/property-lounge.mp3','/audio/victory-ludo.mp3','/audio/victory-snakes.mp3','/audio/victory-property.mp3','/audio/kingdom.mp3','/audio/jungle.mp3','/audio/space.mp3','/audio/spin-clash-battle.mp3','/audio/stickman-fighter.mp3','/audio/spin-clash-menu.mp3','/audio/spin-clash-impact.mp3','/audio/city.mp3','/audio/forest.mp3','/audio/cityambient.mp3','/audio/room.mp3','/audio/spaceambient.mp3','/audio/dice.mp3','/audio/victory.mp3','/audio/motion-rhythm.mp3','/audio/motion-rhythm-l1.mp3','/audio/motion-rhythm-l2.mp3','/audio/motion-rhythm-l4.mp3','/audio/motion-saber.mp3','/audio/motion-saber-l1.mp3','/audio/motion-saber-l2.mp3','/audio/motion-saber-l4.mp3','/audio/motion-angklung.mp3','/audio/motion-angklung-l1.mp3','/audio/motion-angklung-l2.mp3','/audio/motion-angklung-l4.mp3','/playverse/living/home.webp','/playverse/living/classic.webp','/playverse/living/motion-v072.webp','/playverse/living/music.webp','/playverse/living/tabletop.webp','/playverse/living/playground.webp','/playverse/living/strategy.webp','/playverse/living/sports.webp','/playverse/living/adventure.webp','/playverse/home.webp','/playverse/lobby.webp','/playverse/rhythm.webp','/playverse/saber.webp','/playverse/angklung.webp','/playverse/blade.webp','/playverse/instrument.webp','/playverse/results.webp','/playverse/logo.webp','/worlds.png','/royal-scene.png','/jungle-scene.png','/indonesia-scene.png','/shared/ui/wood-grain.png','/shared/ui/parchment.png','/shared/ui/play-button.png','/shared/ui/roll-button.png','/property/photos/indonesia.webp','/property/photos/world.webp','/property/photos/metro.webp','/property/photos/special.webp','/shared/fonts/BarlowCondensed_700Bold.ttf','/shared/fonts/DMSans_400Regular.ttf','/shared/fonts/DMSans_700Bold.ttf','/shared/fonts/Eczar_700Bold.ttf'];
const SHELL=['/manifest.webmanifest','/playverse/logo.webp','/playverse/living/home.webp'];
// Cache the actual build's lazy modules, not just the main HTML script.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE),r=await fetch('/',{cache:'reload'});if(!r.ok)throw Error('Playverse shell unavailable');
 const html=await r.clone().text(),entry=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(m=>m[1]);
 await c.put('/',r);await c.addAll([...new Set([...entry,...SHELL])]);
 const manifest=await fetch('/playverse-build.json',{cache:'reload'});if(!manifest.ok)throw Error('Build manifest missing');
 const modules=await manifest.json();if(!Array.isArray(modules)||modules.some(p=>typeof p!=='string'||!p.startsWith('/assets/')))throw Error('Invalid build manifest');
 await c.addAll(modules);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>(k.startsWith('boardverse-')||k.startsWith('family-games-'))&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
 // Warm optional assets in small batches after the new shell becomes usable.
 const c=await caches.open(CACHE);for(let i=0;i<OPTIONAL.length;i+=4)await Promise.allSettled(OPTIONAL.slice(i,i+4).map(async p=>{if(!await c.match(p))await c.add(p)}));
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(e.request.mode==='navigate'){try{const r=await fetch(e.request);if(r.ok)await c.put('/',r.clone());return r}catch{return await c.match('/')||Response.error()}}
  const cached=await c.match(e.request);if(cached)return cached;
  try{const r=await fetch(e.request);if(r.ok&&!(r.headers.get('content-type')||'').includes('text/html'))try{await c.put(e.request,r.clone())}catch{}return r}catch{return Response.error()}
 })());
});
