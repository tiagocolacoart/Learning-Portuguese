{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
L.forEach((l,n)=>{l.p=[];for(const k of['d','o'])l[k].split('\n').forEach((x,i)=>{const[a,b,c]=x.split('|');l.p.push({id:n+1+k+i,k,n,pt:a,re:b,en:c})})});
const P=L.flatMap(l=>l.p),DAY=864e5,NEW=()=>({id:'s'+Date.now().toString(36),name:'Primeiro aluno',marks:{},done:{},notes:'',t:0});

/* Estado e gravação */
let S=[],sid='',mode='cards',deck='due',card=null,shown=false,quiz=null,price=null,hw='',score=[0,0];
const KEY='balcao1';
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');S=o.S||[];sid=o.sid||''}catch{}
const live=()=>S.filter(s=>!s.del);
const fix=()=>{if(!live().length)S.push(NEW());if(!live().some(s=>s.id===sid))sid=live()[0].id};fix();
const cur=()=>S.find(s=>s.id===sid);
const loc=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,sid}))}catch{}};
const save=(s=cur())=>{s.t=Date.now();loc();navigator.storage?.persist?.().catch(()=>{})};

const box=p=>cur().marks[p.id]?.b||0,knows=p=>box(p)>1;
function mark(p,ok){const b=box(p),n=ok?Math.min(5,Math.max(2,b+1)):1;cur().marks[p.id]={b:n,d:Date.now()+[0,0,1,3,7,16][n]*DAY};save()}
const pct=l=>Math.round(l.p.filter(knows).length/l.p.length*100);
const next=()=>{const i=L.findIndex((l,n)=>!cur().done[n+1]);return i<0?L.length-1:i};
const started=()=>P.filter(p=>box(p)||cur().done[p.n+1]);
const due=()=>P.filter(p=>box(p)&&cur().marks[p.id].d<=Date.now()||!box(p)&&cur().done[p.n+1]);

/* Voz: gravações em a/, nomeadas pelo texto da frase */
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const au=new Audio(),VB={},VU={};let turn=0;
const load=n=>VB[n]??=fetch('voz/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{delete VB[n];throw e});
const vfail=()=>{const e=$('#vo');if(e)e.innerHTML=`<p class="warn">${location.hash==='#praticar'?'The recording didn’t load. Check your connection and tap again.':'A gravação não abriu. Verifique a ligação e toque outra vez.'}</p>`};
const say=async(t,r=1)=>{const k=slug(t),v=VI[k],me=++turn;if(!v)return vfail();try{if(!VU[k]){const b=await load(v[0]);VU[k]=URL.createObjectURL(new Blob([b.slice(v[1],v[1]+v[2])],{type:'audio/mpeg'}))}if(me!==turn)return;au.src=VU[k];au.preservesPitch=true;au.defaultPlaybackRate=au.playbackRate=r;await au.play();const e=$('#vo');if(e)e.innerHTML=''}catch(x){if(x.name!=='AbortError')vfail()}};
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>';
const spk=(t,l='Ouvir')=>`<button class="sp" data-say="${esc(t)}" aria-label="${l}: ${esc(t)}">${ico}</button>`;

const KEYS=[['CAPS','Stress this part. Portuguese rushes through everything else.'],['’','A vowel swallowed almost whole: d’sh-KOOLP. Don’t fill it in.'],['ⁿ','Say the vowel through your nose and never close the “n”: nowⁿ.'],['ay','Short and tight, without the glide of “day”.'],['eh','Open, like “pet”.'],['oh','Rounded and short, like “go” cut off early.'],['aw','Open, like “law”.'],['uh','The relaxed “a” of “sofa”.'],['zh','The “s” in “measure”.'],['RR','From the throat, like a rough “h”.'],['r','One quick tap, like the “tt” in “better”.']];
/* Preços gravados */
const PR=[60,70,125,140,320,325,330,335,350,355,390,430,435,445,485,490,505,535,560,690,705,725,745,785,805,815,820,845,860,875,905,920,945,955,980,995,1055,1100,1215,1235,1255,1275,1320,1445,1540,1560,1635,1660,1685,1710,1715,1730,1780,1785,1795,1815,1855,1890,1905,1910,2075,2205,2240,2375,2560,2605,2650,2695,2860,2900,2960,3010,3030,3135,3150,3380,3445,3485,3550,3590,3650,3745,3865,3955,4015,4360,4480,4560,4695,4730,4760,4810,4840,5160,5330,5465,5650,6650,6700,7600,7750];
const U='zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' '),D='  vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ');
const num=n=>n<20?U[n]:D[Math.floor(n/10)]+(n%10?' e '+U[n%10]:'');
const words=c=>{const e=Math.floor(c/100),x=c%100;return e?num(e)+(e===1?' euro':' euros')+(x?' e '+num(x):''):num(x)+' cêntimos'};
const fmt=c=>(c/100).toFixed(2).replace('.',',')+' €';
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};

const scene=`<svg viewBox="0 0 600 370" role="img" aria-label="Um café e um pastel de nata ao balcão">
<circle cx="330" cy="190" r="170" fill="#fff" opacity=".1"/>
<path d="M-34 292h2400v80H-34z" fill="#fff"/><path d="M-34 292h2400v14H-34z" fill="#d9e3fa"/><path d="M60 345l90-24M390 356l130-30M250 338l60-12" stroke="#d9e3fa" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="222" cy="313" rx="150" ry="17" fill="#b9c9ee"/><ellipse cx="205" cy="300" rx="140" ry="19" fill="#fff"/><ellipse cx="205" cy="296" rx="140" ry="17" fill="#eef3ff"/><ellipse cx="205" cy="295" rx="78" ry="9" fill="#c6d3f1"/>
<path d="M286 182c62-8 68 70-10 66" fill="none" stroke="#eef3ff" stroke-width="17"/>
<path d="M112 162h186c0 74-32 130-93 130s-93-56-93-130z" fill="#fff"/><path d="M240 162h58c0 74-32 130-93 130 34-30 38-80 35-130z" fill="#d3dff8"/><path d="M114 192h182l-5 22H119z" fill="#cf2e22"/><path d="M241 192h55l-5 22h-51z" fill="#a82118"/>
<ellipse cx="205" cy="162" rx="93" ry="18" fill="#eef3ff"/><ellipse cx="205" cy="164" rx="81" ry="13" fill="#4a2415"/><path d="M130 162c20-12 100-14 132-5-30 0-80 10-132 5z" fill="#b5713a"/>
<path d="M178 126c-22-26 20-40 0-72M226 120c-22-26 20-40 0-72" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/>
<ellipse cx="462" cy="318" rx="112" ry="13" fill="#b9c9ee"/><ellipse cx="452" cy="308" rx="106" ry="14" fill="#fff"/><ellipse cx="452" cy="305" rx="106" ry="12" fill="#eef3ff"/>
<path d="M376 246h152l-22 60q-54 10-108 0z" fill="#e39a3b"/><path d="M480 246h48l-22 60q-20 4-44 5 18-30 18-65z" fill="#bd7323"/><path d="M394 254l12 48M416 256l8 50M440 257l3 52M466 257l-2 52M490 256l-8 50" stroke="#a9621b" stroke-width="3" opacity=".6"/>
<ellipse cx="452" cy="246" rx="80" ry="20" fill="#f0b153"/><ellipse cx="452" cy="244" rx="66" ry="14" fill="#ffcf4a"/><path d="M412 242c8-8 24-6 22 0s-20 7-22 0zM450 250c6-7 26-6 24 0s-22 6-24 0zM466 238c5-5 22-3 20 1s-18 4-20-1z" fill="#6b3312"/>
</svg>`;

const V={
aulas(){const n=next(),l=L[n];return`<section class="hero"><div class="w"><div class="t"><h1>${n?`Aula ${n+1}: ${l.t}`:'Do zero ao primeiro café em português'}</h1><p>${n?`Próxima aula de ${esc(cur().name)}. No fim, consegue: “${l.e}.”`:'Doze aulas de 60 minutos para ensinar português de Portugal a americanos. O guião já está feito: abra a aula e siga.'}</p><a class="b" href="#aula-${n+1}">${n?'Abrir a aula':'Abrir a aula 1'}</a></div>${scene}</div></section>
<section class="w sec"><h2>As 12 aulas</h2><div class="ls">${L.map((l,i)=>`<a href="#aula-${i+1}"><b>${i+1}</b><div><h3>${l.t}</h3><p class="sm soft" lang="en">${l.e}</p><div class="bar" role="img" aria-label="${pct(l)}% das frases sabidas"><i style="width:${pct(l)}%"></i></div><p class="sm soft">${cur().done[i+1]?'Aula dada, ':''}${l.p.filter(knows).length} de ${l.p.length} frases</p></div></a>`).join('')}</div></section>`},
aula(n){const l=L[n-1],rv=due().filter(p=>p.n!==n-1).slice(0,5);
const pr=k=>l.p.filter(p=>p.k===k).map(p=>`<div class="ph">${spk(p.pt)}<div><p class="pt">${p.pt}</p><p class="re" lang="en">${p.re}</p><p class="sm soft" lang="en">${p.en}</p></div><div class="mk" role="group" aria-label="${esc(p.pt)}"><button class="y" data-mk="${p.id}" data-v="1" aria-pressed="${box(p)>1}">Sabe</button><button class="n" data-mk="${p.id}" data-v="0" aria-pressed="${box(p)===1}">Ainda não</button></div></div>`).join('');
return`<div class="w top"><a class="sm" style="color:var(--link)" href="#aulas">Todas as aulas</a><h1 style="margin:8px 0">${n}. ${l.t}</h1><p class="soft" lang="en">${l.e}.</p>
<div class="plan">${[[5,'Rever'],[15,'Dizer'],[10,'Ouvir'],[20,'Encenar'],[10,'Missão']].map(x=>`<div style="flex:${x[0]+5}"><b>${x[0]} min</b>${x[1]}</div>`).join('')}</div><div id="vo"></div><details class="key"><summary>Como ler a pronúncia escrita</summary><ul lang="en">${KEYS.map(k=>`<li><b>${k[0]}</b> <span>${k[1]}</span></li>`).join('')}</ul></details>
<div class="two sec"><div><h2>O aluno diz</h2><p class="soft">Diga a frase três vezes, sem a mostrar. O aluno repete. Só depois abre o ecrã.</p>${pr('d')}
<h2 style="margin-top:34px">O aluno ouve</h2><p class="soft">Não precisa de as dizer, só de reagir. Diga-as à velocidade normal.</p>${pr('o')}</div>
<aside class="side"><div><h3>Rever primeiro</h3>${rv.length?rv.map(p=>`<p>${p.pt} <span class="sm soft" lang="en">${p.en}</span></p>`).join(''):`<p>${n===1?'Primeira aula: pergunte que palavras portuguesas já conhece.':'Nada em atraso. Comece por dois minutos de conversa com o que já sabe.'}</p>`}</div>
<div><h3>Onde vai tropeçar</h3><p>${l.trap}</p></div><div><h3>O som da aula</h3><p>${l.som}</p></div><div><h3>Choque cultural</h3><p>${l.cul}</p></div></aside></div>
<div class="two sec"><div><h2>Encenar</h2><p class="soft">Você faz as falas da esquerda. O aluno só vê a deixa em inglês. Toque para mostrar a resposta.</p><div class="dl">${l.r.split('\n').map(x=>{const[a,b]=x.slice(2).split('|');return x[0]==='T'?`<div class="T">${/^Do you/.test(a)?'':spk(a)}<span>${a}</span></div>`:`<button class="A" data-rv="${esc(a)}"><span lang="en">${b}</span></button>`}).join('')}</div></div>
<div><div class="mis" style="margin-top:0"><h2>Missão da semana</h2><p style="margin:8px 0 14px" lang="en">${l.m}</p><button class="b" id="hw">Copiar trabalho de casa</button><p class="sm" style="margin-top:8px">Texto em inglês, com frases e missão, para colar no WhatsApp ou no email.</p><textarea id="hwt" rows="6" readonly hidden aria-label="Trabalho de casa" style="margin-top:10px;color:#16203f;background:#fff"></textarea></div>
<div class="row" style="margin-top:18px"><button class="b p" id="done">${cur().done[n]?'Desmarcar aula dada':'Marcar aula como dada'}</button><a class="b" href="#praticar">Praticar</a></div></div></div></div>`},
praticar(){return`<div class="w top prac" lang="en"><h1>Practice</h1><p class="soft" style="margin:8px 0 18px">For the student, alone or in class.</p><div class="row">${[['cards','Flashcards'],['listen','Listening'],['price','Prices']].map(x=>`<button class="b" data-mode="${x[0]}" aria-pressed="${mode===x[0]}">${x[1]}</button>`).join('')}${mode==='price'?'':`<select id="deck" aria-label="Phrases" style="width:auto;max-width:100%"><option value="due">Due for review</option>${L.map((l,i)=>`<option value="${i}" ${deck==i?'selected':''}>${i+1}. ${l.t}</option>`).join('')}</select>`}</div><div id="vo"></div><div id="pz">${zone()}</div></div>`},
alunos(){const s=cur(),k=P.filter(knows).length,w=P.filter(p=>box(p)===1);return`<div class="w top"><h1>Alunos</h1><div class="row" style="margin-top:18px">${live().map(x=>`<button class="b" data-sid="${esc(x.id)}" aria-pressed="${x.id===sid}">${esc(x.name)}</button>`).join('')}<button class="b" id="add">Novo aluno</button></div>
<div class="two sec"><div><label for="nm"><h3>Nome</h3></label><input id="nm" maxlength="60" value="${esc(s.name)}"><div class="st"><div><b>${Object.keys(s.done).length}</b>de 12 aulas dadas</div><div><b>${k}</b>de ${P.length} frases sabidas</div><div><b>${due().length}</b>para rever hoje</div></div>
<h2>A insistir</h2>${w.length?`<ul class="wk">${w.map(p=>`<li><strong>${p.pt}</strong><br><span class="sm soft" lang="en">${p.en}</span></li>`).join('')}</ul>`:'<p class="soft">Quando marcar «Ainda não» numa frase, ela aparece aqui e na revisão da aula seguinte.</p>'}</div>
<div><label for="nt"><h3>Notas do professor</h3></label><textarea id="nt" rows="9" placeholder="Objetivos, sons difíceis, temas de que gosta">${esc(s.notes)}</textarea><p class="sm soft" id="sv" aria-live="polite" style="margin:8px 0 18px">Guardado só neste aparelho. Faça uma cópia de vez em quando.</p><div class="row" style="margin-bottom:10px"><button class="b" id="exp">Guardar cópia</button><button class="b" id="imp">Repor cópia</button><input type="file" id="impf" accept=".json,application/json" hidden></div><button class="b" id="del">Apagar este aluno</button></div></div></div>`}};

const pool=()=>{if(deck!=='due')return L[deck].p;const d=due();return d.length?d:started().length?[]:L[0].p};
function zone(){if(mode==='price'){price??=PR[rnd(PR.length)];return`<div class="card">${spk(words(price),'Play')}<p class="big">What’s the price?</p><p>Tap to listen, then type what you heard.</p></div><form id="pf" class="row"><input id="pi" inputmode="decimal" autocomplete="off" placeholder="3,50" aria-label="Price in euros" style="flex:1"><button class="b p">Check</button><button type="button" class="b" data-slow="${esc(words(price))}">Slower</button></form><p id="pr" aria-live="polite" style="margin-top:14px;font-weight:600"></p><p class="soft sm">${score[0]} right out of ${score[1]}</p>`}
const a=pool();if(!a.length)return`<div class="card"><p class="big">All caught up</p><p>Nothing to review today. Pick a lesson above to keep going.</p></div>`;
if(mode==='cards'){if(!card||!a.includes(card)){card=a[rnd(a.length)];shown=false}const p=card;return`<div class="card">${shown?`${spk(p.pt,'Play')}<p class="big" lang="pt-PT">${p.pt}</p><p class="re">${p.re}</p><p>${p.en}</p>`:`<p>${p.k==='d'?'How do you say':'Someone tells you this. What are the words?'}</p><p class="big">${p.en}</p>`}</div><div class="row">${shown?`<button class="b" data-c="0" style="flex:1">Not yet</button><button class="b p" data-c="1" style="flex:1">I knew it</button><button class="b" data-slow="${esc(p.pt)}">Slower</button>`:'<button class="b p" id="show" style="flex:1">Say it out loud, then show</button>'}</div>`}
if(!quiz||!a.includes(quiz.p)){const p=a[rnd(a.length)];quiz={p,o:mix([p,...mix(P.filter(x=>x.en!==p.en&&x.k===p.k)).slice(0,3)]),a:null}}const q=quiz;
return`<div class="card">${spk(q.p.pt,'Play')}${q.a?`<p class="big" lang="pt-PT">${q.p.pt}</p>`:'<p class="big">What does it mean?</p><p>Tap to listen.</p>'}</div><div class="opts">${q.o.map((o,i)=>`<button class="b ${q.a?o===q.p?'ok':o===q.a?'no':'':''}" data-o="${i}" ${q.a?'disabled':''}>${o.en}</button>`).join('')}</div>${q.a?`<div class="row" style="margin-top:14px"><strong style="flex:1">${q.a===q.p?'That’s it.':'Not this time. The right one is in blue.'}</strong><button class="b p" id="nq">Next</button></div>`:''}`}
const rz=()=>{$('#pz').innerHTML=zone()};
const who=()=>{$('#who').innerHTML=live().map(s=>`<option value="${esc(s.id)}" ${s.id===sid?'selected':''}>${esc(s.name)}</option>`).join('')};
function draw(top){let h=location.hash.slice(1)||'aulas',m=h.match(/^aula-(\d+)$/),v=m&&L[m[1]-1]?'aula':V[h]&&h!=='aula'?h:'aulas';$('#m').innerHTML=v==='aula'?V.aula(+m[1]):V[v]();document.querySelectorAll('nav a').forEach(a=>{const on=a.hash==='#'+(v==='aula'?'aulas':v);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});if(v==='aula')load(+m[1]).catch(()=>{});if(v==='praticar')load(mode==='price'?13:deck==='due'?1:+deck+1).catch(()=>{});if(top)scrollTo(0,0)}
addEventListener('hashchange',()=>{card=quiz=price=null;au.pause();draw(1)});
const sw=id=>{sid=id;card=quiz=null;loc();who();draw()};
let delAsk=0;
$('#who').addEventListener('change',e=>sw(e.target.value));
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.say!=null)say(d.say);else if(d.slow!=null)say(d.slow,.7);
else if(d.mk){const p=P.find(x=>x.id===d.mk),was=b.getAttribute('aria-pressed')==='true';if(was){delete cur().marks[p.id];save()}else mark(p,+d.v);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&!was))}
else if(d.rv){const o=b.dataset.on;if(!o){b.dataset.on=1;b.innerHTML=`<strong>${esc(d.rv)}</strong><small lang="en">${b.innerHTML}</small>`}say(d.rv)}
else if(d.mode){mode=d.mode;card=quiz=price=null;draw()}
else if(d.c){const p=card,a=pool().filter(x=>x!==p);mark(p,+d.c);card=null;const z=pool().filter(x=>x!==p);if(z.length)card=z[rnd(z.length)];shown=false;rz()}
else if(d.o){quiz.a=quiz.o[d.o];mark(quiz.p,quiz.a===quiz.p);const q=quiz,z=zoneKeep(q);$('#pz').innerHTML=z}
else if(d.sid)sw(d.sid);
else if(b.id==='show'){shown=true;rz();say(card.pt)}
else if(b.id==='nq'){const p=quiz.p,z=pool().filter(x=>x!==p);quiz=null;if(z.length){const n=z[rnd(z.length)];quiz={p:n,o:mix([n,...mix(P.filter(x=>x.en!==n.en&&x.k===n.k)).slice(0,3)]),a:null}}rz();if(quiz)say(quiz.p.pt)}
else if(b.id==='np'){price=null;rz();say(words(price))}
else if(b.id==='done'){const n=+location.hash.slice(6),s=cur();s.done[n]?delete s.done[n]:s.done[n]=Date.now();save();b.textContent=s.done[n]?'Desmarcar aula dada':'Marcar aula como dada'}
else if(b.id==='hw'){const l=L[location.hash.slice(6)-1],t=`Portuguese homework: ${l.e}\n\nSay these out loud every day (CAPS = stress, ' = swallowed vowel, ⁿ = through the nose):\n${l.p.filter(p=>p.k==='d').map(p=>`- ${p.pt} (${p.re}): ${p.en}`).join('\n')}\n\nYou will hear these:\n${l.p.filter(p=>p.k==='o').map(p=>`- ${p.pt}: ${p.en}`).join('\n')}\n\nThis week's mission: ${l.m}`;try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{const x=$('#hwt');x.hidden=false;x.value=t;x.select()}}
else if(b.id==='add'){const s=NEW();s.name='Aluno '+(live().length+1);S.push(s);sid=s.id;save(s);who();draw();$('#nm').select()}
else if(b.id==='del'){if(!delAsk){delAsk=1;b.textContent='Apagar mesmo? Perde o progresso.';setTimeout(()=>{delAsk=0;if(b.isConnected)b.textContent='Apagar este aluno'},4000)}else{delAsk=0;const s=cur();Object.assign(s,{del:true,name:'',notes:'',marks:{},done:{}});save(s);fix();loc();who();draw()}}});
/* após responder, a pergunta continua no ecrã mesmo que já não esteja em atraso */
function zoneKeep(q){const o=deck;deck=String(q.p.n);const h=zone();deck=o;return h}
document.addEventListener('change',e=>{if(e.target.id==='deck'){deck=e.target.value;card=quiz=null;rz()}});
document.addEventListener('input',e=>{const i=e.target.id;if(i!=='nm'&&i!=='nt')return;const s=cur();if(i==='nm'){s.name=e.target.value||'Sem nome';who();const b=$('[data-sid][aria-pressed=true]');if(b)b.textContent=s.name}else s.notes=e.target.value;s.t=Date.now();loc();});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='pf')return;const x=$('#pi').value.trim().replace(/[€\s]/g,'').replace(',','.');if(!x||isNaN(x)){$('#pr').textContent='Type a number, like 3,50.';return}const ok=Math.round(x*100)===price;score[1]++;if(ok)score[0]++;$('#pr').innerHTML=`${ok?'That’s it':'Not quite'}: ${fmt(price)}, <span lang="pt-PT">${words(price)}</span>.<br><button type="button" class="b p" id="np" style="margin-top:12px">Next price</button>`;e.target.hidden=true;$('#np').focus()});
who();draw();

/* Cópia de segurança */
document.addEventListener('click',e=>{if(e.target.id==='exp'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'portugues-ao-balcao',S:live()})],{type:'application/json'}));a.download='portugues-ao-balcao-alunos.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}else if(e.target.id==='imp')$('#impf').click()});
const okRec=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
document.addEventListener('change',async e=>{if(e.target.id!=='impf'||!e.target.files[0])return;let n=0,msg;
 try{const d=JSON.parse(await e.target.files[0].text());if(d.app!=='portugues-ao-balcao'||!Array.isArray(d.S))throw 0;
  for(const x of d.S){if(!x||typeof x.id!=='string')continue;const c={id:x.id,name:String(x.name||'Sem nome').slice(0,60),notes:String(x.notes||''),t:+x.t||1,done:okRec(x.done),marks:{}};
   for(const p of P){const m=okRec(x.marks)[p.id];if(m&&+m.b>=1&&+m.b<=5)c.marks[p.id]={b:+m.b,d:+m.d||0}}
   const i=S.findIndex(s=>s.id===c.id);if(i<0)S.push(c);else if(S[i].del||c.t>S[i].t)S[i]=c;else continue;n++}
  if(n&&S.some(s=>s.t&&!s.del))S=S.filter(s=>s.t);
  fix();loc();who();draw();msg=n?`${n} aluno(s) reposto(s).`:'Nada a repor: os dados deste aparelho são iguais ou mais recentes.'}catch{msg='Este ficheiro não é uma cópia desta app.'}
 const el=$('#sv');if(el)el.textContent=msg});

/* Instalar no telemóvel e funcionar sem internet */
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('#inst').hidden=false});
$('#inst').addEventListener('click',async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('#inst').hidden=true});
addEventListener('appinstalled',()=>{$('#inst').hidden=true});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
