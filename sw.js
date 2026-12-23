/* Mude o número sempre que alterar ficheiros, para os telemóveis limparem a cópia antiga. */
const V='balcao-5';
const BASE=['./','index.html','estilo.css','aulas.js','idioma.js','cena.js','voz-indice.js','app.js','manifest.webmanifest','fontes/rethink-sans-latin-wght-normal.woff2','fontes/rethink-sans-latin-ext-wght-normal.woff2','icones/icone-192.png'];
const VOZ=Array.from({length:13},(_,i)=>`voz/${i+1}.mp3`);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('balcao-')&&k!==V)await caches.delete(k);
  await self.clients.claim();
  const c=await caches.open(V);
  await Promise.allSettled(VOZ.map(async u=>{if(!await c.match(u))await c.add(u)}));
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const guarda=async()=>{/* no-cache: pergunta sempre ao servidor se há versão nova */
    const r=await fetch(e.request.url,{cache:'no-cache'});if(r.status===200)(await caches.open(V)).put(e.request,r.clone());return r};
  /* Voz: primeiro a cópia. Resto: primeiro a rede, para receber atualizações. */
  e.respondWith((async()=>{const c=await caches.open(V);
    if(u.pathname.includes('/voz/'))return await c.match(e.request,{ignoreSearch:true})||guarda();
    try{return await guarda()}catch(x){const r=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'));if(r)return r;throw x}})());
});
