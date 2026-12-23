{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
L.forEach((l,n)=>{l.p=[];for(const k of['d','o'])l[k].split('\n').forEach((x,i)=>{const[a,b,c]=x.split('|');l.p.push({id:n+1+k+i,k,n,pt:a,re:b,en:c})})});
L.forEach((l,i)=>{l.x=TR[i]});
/* Idioma: ?lang=en ou ?lang=pt no endereço, depois a última escolha, depois o idioma do aparelho */
let lang='';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('balcao-lang')||''}catch{}
if(lang!=='pt'&&lang!=='en')lang=/^pt/i.test(navigator.language||'')?'pt':'en';
const tx=(pt,en)=>lang==='en'?en:pt,lt=l=>tx(l.t,l.x.t),le=l=>tx(l.x.ep,l.e),nm=s=>s.name==='Primeiro aluno'?tx('Primeiro aluno','First student'):s.name;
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

/* Voz: cada gravação é encontrada pelo texto da frase */
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const au=new Audio(),VB={},VU={};let turn=0;
const load=n=>VB[n]??=fetch('voz/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{delete VB[n];throw e});
const vfail=()=>{const e=$('#vo');if(e)e.innerHTML=`<p class="warn">${tx('A gravação não abriu. Verifique a ligação e toque outra vez.','The recording didn’t load. Check your connection and tap again.')}</p>`};
const say=async(t,r=1)=>{const k=slug(t),v=VI[k],me=++turn;if(!v)return vfail();try{if(!VU[k]){const b=await load(v[0]);VU[k]=URL.createObjectURL(new Blob([b.slice(v[1],v[1]+v[2])],{type:'audio/mpeg'}))}if(me!==turn)return;au.src=VU[k];au.preservesPitch=true;au.defaultPlaybackRate=au.playbackRate=r;await au.play();const e=$('#vo');if(e)e.innerHTML=''}catch(x){if(x.name!=='AbortError')vfail()}};
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>';
const spk=(t,l=tx('Ouvir','Listen'))=>`<button class="sp" data-say="${esc(t)}" aria-label="${l}: ${esc(t)}">${ico}</button>`;

const KEYS=[['CAPS','Stress this part. Portuguese rushes through everything else.','Sílaba forte. O resto diz-se depressa.'],['’','A vowel swallowed almost whole: d’sh-KOOLP. Don’t fill it in.','Vogal quase engolida: d’sh-KOOLP. Não a preencher.'],['ⁿ','Say the vowel through your nose and never close the “n”: nowⁿ.','Vogal dita pelo nariz, sem fechar o «n»: nowⁿ.'],['ay','Short and tight, without the glide of “day”.','«ê» curto e fechado, sem deslizar como em «day».'],['eh','Open, like “pet”.','«é» aberto, como em «pet».'],['oh','Rounded and short, like “go” cut off early.','«ô» curto e redondo, como «go» cortado a meio.'],['aw','Open, like “law”.','«ó» aberto, como em «law».'],['uh','The relaxed “a” of “sofa”.','«a» fechado, como o fim de «sofa».'],['zh','The “s” in “measure”.','O «s» de «measure», ou seja, o nosso «j».'],['RR','From the throat, like a rough “h”.','«r» forte, na garganta, como um «h» arranhado.'],['r','One quick tap, like the “tt” in “better”.','«r» fraco: um só toque, como o «tt» de «better».']];
/* Preços gravados */
const PR=[60,70,125,140,320,325,330,335,350,355,390,430,435,445,485,490,505,535,560,690,705,725,745,785,805,815,820,845,860,875,905,920,945,955,980,995,1055,1100,1215,1235,1255,1275,1320,1445,1540,1560,1635,1660,1685,1710,1715,1730,1780,1785,1795,1815,1855,1890,1905,1910,2075,2205,2240,2375,2560,2605,2650,2695,2860,2900,2960,3010,3030,3135,3150,3380,3445,3485,3550,3590,3650,3745,3865,3955,4015,4360,4480,4560,4695,4730,4760,4810,4840,5160,5330,5465,5650,6650,6700,7600,7750];
const U='zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' '),D='  vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ');
const num=n=>n<20?U[n]:D[Math.floor(n/10)]+(n%10?' e '+U[n%10]:'');
const words=c=>{const e=Math.floor(c/100),x=c%100;return e?num(e)+(e===1?' euro':' euros')+(x?' e '+num(x):''):num(x)+' cêntimos'};
const fmt=c=>(c/100).toFixed(2).replace('.',',')+' €';
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};

const scene=`<svg viewBox="0 0 600 370" aria-hidden="true">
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

const lnote=p=>{const x=LIT[p.pt];return!x?'':x[0]==='='?tx(...x.slice(1).split('=')):tx('À letra','Literally')+`: <span lang="en">“${x}”</span>`};
const lit=p=>LIT[p.pt]?`<p class="lit x"><b>${tx('Modo de dizer','Expression')}</b> ${lnote(p)}</p>`:`<p class="lit"><b>${tx('Palavra a palavra','Word for word')}</b></p>`;
const glo=l=>{const g=l.x.T[l.tn++];return g?`<small lang="en">${g}</small>`:''};
const V={
aulas(){const n=next(),l=L[n];return`<section class="hero"><div class="w"><div class="t"><h1>${n?`${tx('Aula','Lesson')} ${n+1}: ${lt(l)}`:tx('Do zero ao primeiro café em português','From zero to your first coffee in Portuguese')}</h1><p>${n?`${tx('Próxima aula de','Next up for')} ${esc(nm(cur()))}. ${tx('Objetivo','Goal')}: ${le(l)}.`:tx('Doze aulas de 60 minutos para ensinar português de Portugal a americanos. O guião já está feito: abra a aula e siga.','Twelve lessons in the Portuguese people actually speak in Portugal. Study on your own or with a teacher. Tap any phrase to hear it.')}</p><a class="b" href="#aula-${n+1}">${n?tx('Abrir a aula','Open the lesson'):tx('Abrir a aula 1','Start lesson 1')}</a></div>${scene}</div></section>
<section class="w sec"><h2>${tx('As 12 aulas','The 12 lessons')}</h2><div class="ls">${L.map((l,i)=>`<a href="#aula-${i+1}"><b>${i+1}</b><div><h3>${lt(l)}</h3><p class="sm soft">${le(l)}</p><div class="bar" role="img" aria-label="${pct(l)}% ${tx('das frases sabidas','of phrases known')}"><i style="width:${pct(l)}%"></i></div><p class="sm soft">${cur().done[i+1]?tx('Aula dada, ','Done, '):''}${l.p.filter(knows).length} ${tx('de','of')} ${l.p.length} ${tx('frases','phrases')}</p></div></a>`).join('')}</div></section>`},
aula(n){const l=L[n-1],rv=due().filter(p=>p.n!==n-1).slice(0,5);
const pr=k=>l.p.filter(p=>p.k===k).map(p=>`<div class="ph">${spk(p.pt)}<div><button class="pt" lang="pt-PT" data-say="${esc(p.pt)}">${p.pt}</button><p class="re" lang="en">${p.re}</p><p class="sm soft" lang="en">${p.en}</p>${lit(p)}</div><div class="mk" role="group" aria-label="${esc(p.pt)}"><button data-slow="${esc(p.pt)}">${tx('Devagar','Slowly')}</button><button class="y" data-mk="${p.id}" data-v="1" aria-pressed="${box(p)>1}">${tx('Sabe','Got it')}</button><button class="n" data-mk="${p.id}" data-v="0" aria-pressed="${box(p)===1}">${tx('Ainda não','Not yet')}</button></div></div>`).join('');
return`<div class="w top"><a class="sm" style="color:var(--link)" href="#aulas">${tx('Todas as aulas','All lessons')}</a><h1 style="margin:8px 0">${n}. ${lt(l)}</h1><p class="soft">${le(l)}.</p>
<div class="plan">${[[5,tx('Rever','Review')],[15,tx('Dizer','Speak')],[10,tx('Ouvir','Listen')],[20,tx('Encenar','Role-play')],[10,tx('Missão','Mission')]].map(x=>`<div style="flex:${x[0]+5}"><b>${x[0]} min</b>${x[1]}</div>`).join('')}</div><div id="vo"></div><details class="key"><summary>${tx('Como ler a pronúncia escrita','How to read the pronunciation')}</summary><ul>${KEYS.map(k=>`<li><b>${k[0]}</b> <span>${tx(k[2],k[1])}</span></li>`).join('')}</ul></details><div style="margin-top:6px"><p class="lit x"><b>${tx('Modo de dizer','Expression')}</b> ${tx('Decora-se a frase inteira. Traduzida à letra, soa estranha.','Learn the whole phrase as one piece. Translated literally, it sounds odd.')}</p><p class="lit"><b>${tx('Palavra a palavra','Word for word')}</b> ${tx('As palavras correspondem ao inglês, por isso o aluno pode trocá-las e fazer frases novas.','The words line up with English, so you can swap them to build new sentences.')}</p></div>
<div class="two sec"><div><h2>${tx('O aluno diz','You say')}</h2><p class="soft">${tx('Diga a frase três vezes, sem a mostrar. O aluno repete. Só depois abre o ecrã. Toque na frase para ouvir a voz portuguesa.','Tap a phrase to hear it. Say it out loud three times, then check the spelling. “Slowly” plays it at a slower pace.')}</p>${pr('d')}
<h2 style="margin-top:34px">${tx('O aluno ouve','You hear')}</h2><p class="soft">${tx('Não precisa de as dizer, só de reagir. Diga-as à velocidade normal.','You don’t need to say these, just understand them. Listen until you react without translating.')}</p>${pr('o')}</div>
<aside class="side"><div><h3>${tx('Rever primeiro','Review first')}</h3>${rv.length?rv.map(p=>`<p>${p.pt} <span class="sm soft" lang="en">${p.en}</span></p>`).join(''):`<p>${n===1?tx('Primeira aula: pergunte que palavras portuguesas já conhece.','First lesson: think of any Portuguese words you already know.'):tx('Nada em atraso. Comece por dois minutos de conversa com o que já sabe.','Nothing overdue. Warm up by saying out loud what you already know.')}</p>`}</div>
<div><h3>${tx('Onde vai tropeçar','Where you’ll trip up')}</h3><p>${tx(l.trap,l.x.trap)}</p></div><div><h3>${tx('O som da aula','Sound of the lesson')}</h3><p>${tx(l.som,l.x.som)}</p></div><div><h3>${tx('Choque cultural','Culture shock')}</h3><p>${tx(l.cul,l.x.cul)}</p></div></aside></div>
<div class="two sec"><div><h2>${tx('Encenar','Role-play')}</h2><p class="soft">${tx('Você faz as falas da esquerda. O aluno só vê a deixa em inglês. Toque para mostrar a resposta.','Play the lines on the left and answer out loud. Your cue is in blue: tap it to reveal and hear the answer.')}</p><div class="dl">${(l.tn=0,l.r).split('\n').map(x=>{const[a,b]=x.slice(2).split('|');return x[0]==='T'?`<div class="T">${/^Do you/.test(a)?'':spk(a)}<span><span lang="pt-PT">${a}</span>${tx('',glo(l))}</span></div>`:`<button class="A" data-rv="${esc(a)}"><span lang="en">${b}</span></button>`}).join('')}</div><button class="b p" data-talk="${n-1}" style="margin-top:16px">${tx('Falar com a app','Talk with the app')}</button></div>
<div><div class="mis" style="margin-top:0"><h2>${tx('Missão da semana','This week’s mission')}</h2><p style="margin:8px 0 14px">${tx(l.x.mp,l.m)}</p><button class="b" id="hw">${tx('Copiar trabalho de casa','Copy my study list')}</button><p class="sm" style="margin-top:8px">${tx('Texto em inglês, com frases e missão, para colar no WhatsApp ou no email.','All the phrases plus the mission, ready to paste into a message or your notes.')}</p><textarea id="hwt" rows="6" readonly hidden aria-label="${tx('Trabalho de casa','Study list')}" style="margin-top:10px;color:#16203f;background:#fff"></textarea></div>
<div class="row" style="margin-top:18px"><button class="b p" id="done">${cur().done[n]?tx('Desmarcar aula dada','Mark as not done'):tx('Marcar aula como dada','Mark lesson as done')}</button><a class="b" href="#praticar">${tx('Praticar','Practice')}</a></div></div></div></div>`},
praticar(){return`<div class="w top prac"><h1>${tx('Praticar','Practice')}</h1><p class="soft" style="margin:8px 0 18px">${tx('Para o aluno, sozinho ou na aula.','On your own or in class.')}</p><div class="row">${[['talk',tx('Conversa','Conversation')],['cards',tx('Cartões','Flashcards')],['listen',tx('Escuta','Listening')],['price',tx('Preços','Prices')]].map(x=>`<button class="b" data-mode="${x[0]}" aria-pressed="${mode===x[0]}">${x[1]}</button>`).join('')}${mode==='price'?'':`<select id="deck" aria-label="${tx('Frases','Phrases')}" style="width:auto;max-width:100%">${mode==='talk'?'':`<option value="due">${tx('Para rever','Due for review')}</option>`}${L.map((l,i)=>`<option value="${i}" ${(mode==='talk'?tn():deck)==i?'selected':''}>${i+1}. ${lt(l)}</option>`).join('')}</select>`}</div><div id="vo"></div><div id="pz">${zone()}</div></div>`},
alunos(){const s=cur(),k=P.filter(knows).length,w=P.filter(p=>box(p)===1);return`<div class="w top"><h1>${tx('Alunos','Progress')}</h1><div class="row" style="margin-top:18px">${live().map(x=>`<button class="b" data-sid="${esc(x.id)}" aria-pressed="${x.id===sid}">${esc(nm(x))}</button>`).join('')}<button class="b" id="add">${tx('Novo aluno','Add student')}</button></div>
<div class="two sec"><div><label for="nm"><h3>${tx('Nome','Name')}</h3></label><input id="nm" maxlength="60" value="${esc(nm(s))}"><div class="st"><div><b>${Object.keys(s.done).length}</b>${tx('de 12 aulas dadas','of 12 lessons done')}</div><div><b>${k}</b>${tx('de','of')} ${P.length} ${tx('frases sabidas','phrases known')}</div><div><b>${due().length}</b>${tx('para rever hoje','to review today')}</div></div>
<h2>${tx('A insistir','Keep working on')}</h2>${w.length?`<ul class="wk">${w.map(p=>`<li><strong>${p.pt}</strong><br><span class="sm soft" lang="en">${p.en}</span></li>`).join('')}</ul>`:`<p class="soft">${tx('Quando marcar «Ainda não» numa frase, ela aparece aqui e na revisão da aula seguinte.','Phrases you mark “Not yet” show up here and in the review of your next lesson.')}</p>`}</div>
<div><label for="nt"><h3>${tx('Notas do professor','Notes')}</h3></label><textarea id="nt" rows="9" placeholder="${tx('Objetivos, sons difíceis, temas de que gosta','Goals, tricky sounds, questions for later')}">${esc(s.notes)}</textarea><p class="sm soft" id="sv" aria-live="polite" style="margin:8px 0 18px">${tx('Guardado só neste aparelho. Faça uma cópia de vez em quando.','Saved only on this device. Back it up now and then.')}</p><div class="row" style="margin-bottom:10px"><button class="b" id="exp">${tx('Guardar cópia','Back up')}</button><button class="b" id="imp">${tx('Repor cópia','Restore')}</button><input type="file" id="impf" accept=".json,application/json" hidden></div><button class="b" id="del">${tx('Apagar este aluno','Delete this student')}</button></div></div></div>`}};

/* Conversa: a app diz a fala gravada, ouve a resposta pelo microfone (ou lê-a escrita) e decide se serve. */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let talk=null,rec=null,noMic=!SR;
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const OPT=new Set('o a os as um uma de do da e se que me por para faz favor sim ola ana mike texas hmm nao'.split(' ')),DIG={1:'um',2:'dois',3:'tres',4:'quatro'};
const toks=t=>[...new Set(plain(t).split(' ').map(w=>DIG[w]||w))].filter(w=>w&&!OPT.has(w)).map(w=>w.length>3?w.replace(/s$/,'').replace(/[oa]$/,''):w);
const near=(a,b)=>{if(a===b)return true;if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;let j=0;while(j<Math.min(a.length,b.length)-i&&a.at(-1-j)===b.at(-1-j))j++;return Math.max(a.length,b.length)-i-j<=1};
/* Serve se tiver a maior parte das palavras importantes. Quando o «não» muda o sentido, é obrigatório. */
function fits(want,got){const w=toks(want),g=toks(got),said=' '+plain(got)+' ';if(/não\s+[a-zà-ú]/i.test(want)&&!/ (nao|nem) /.test(said))return false;if(!w.length)return plain(got).length>1;return w.filter(x=>g.some(y=>near(x,y))).length>=Math.ceil(.6*w.length)}
const lost=t=>/nao (percebo|percebi|entendo|entendi|compreendo)|pode repetir|mais devagar|outra vez/.test(plain(t));
const tn=()=>deck==='due'?next():+deck;
const turns=n=>{let g=0;return L[n].r.split('\n').map(x=>{const[a,b]=x.slice(2).split('|');return x[0]==='T'?{who:'T',pt:a,en:L[n].x.T[g++]}:{who:'A',pt:a,en:b}})};
const stopRec=()=>{if(rec){const r=rec;rec=null;try{r.abort()}catch{}}};
function talkStart(){stopRec();const n=tn();talk={n,q:turns(n),i:0,log:[],tries:0,first:0,help:false,note:'',live:''};load(n+1).catch(()=>{});step()}
function step(){const k=talk,x=k.q[k.i];k.tries=0;k.help=false;k.live='';if(x?.who==='T'){k.log.push({...x,s:VI[slug(x.pt)]});k.i++;if(VI[slug(x.pt)])say(x.pt);if(k.q[k.i]?.who==='T')return step()}rz();$('#tend')?.scrollIntoView({block:'nearest',behavior:'smooth'})}
function answer(list){const k=talk;if(!k)return;const x=k.q[k.i];if(!x)return;const hit=list.find(t=>fits(x.pt,t)),t=hit||list[0]||'';k.live='';
 if(hit){if(!k.tries&&!k.help)k.first++;k.log.push({who:'A',pt:t,ok:x.pt});k.note='';k.i++;rz();const me=k;setTimeout(()=>{if(talk===me)step()},700);return}
 const last=[...k.log].reverse().find(y=>y.who==='T');
 if(lost(t)&&last){k.note=tx('Boa: pediu ajuda em português. Repito mais devagar.','Nice, you asked for help in Portuguese. Here it is again, slower.');rz();if(last.s)say(last.pt,.7);return}
 k.tries++;k.note=(t?tx('Ouvi','I heard')+`: <span lang="pt-PT">“${esc(t)}”</span>. `:'')+(k.tries<2?tx('Tente outra vez.','Try again.'):tx('Ouça a resposta e repita.','Listen to the answer and repeat it.'));
 if(k.tries>1)k.help=true;rz();if(k.tries>1)say(x.pt,.85)}
function listen(){if(rec){try{rec.stop()}catch{}return}const k=talk;if(!k||noMic)return;au.pause();turn++;const r=rec=new SR();r.lang='pt-PT';r.interimResults=true;r.maxAlternatives=5;let done=false;
 r.onresult=e=>{if(rec!==r)return;const z=e.results[e.results.length-1];if(z.isFinal){done=true;rec=null;answer([...z].map(a=>a.transcript))}else{const el=$('#tlive');if(el)el.textContent=[...e.results].map(a=>a[0].transcript).join(' ')}};
 r.onerror=e=>{if(rec!==r)return;done=true;rec=null;if(/not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error)){noMic=true;k.note=tx('O microfone não está disponível aqui. Autorize-o no navegador ou escreva a resposta.','The microphone isn’t available here. Allow it in your browser, or type your answer.')}else k.note=e.error==='network'?tx('Falar com a app precisa de internet. Pode escrever a resposta.','Speaking needs an internet connection. You can type your answer.'):tx('Não ouvi nada. Toque e fale logo a seguir.','I didn’t hear anything. Tap, then speak right away.');rz()};
 r.onend=()=>{if(rec!==r)return;rec=null;if(!done){k.note=tx('Não ouvi nada. Toque e fale logo a seguir.','I didn’t hear anything. Tap, then speak right away.');rz()}};
 k.note='';rz();try{r.start()}catch{rec=null;noMic=true;rz()}}
function talkZone(){const n=tn(),k=talk;if(!k||k.n!==n)return`<div class="card"><p class="big">${lt(L[n])}</p><p>${tx('A app faz de empregado, vizinho ou amigo. Responda em português, em voz alta.','The app plays the waiter, the neighbor or the friend. Answer out loud, in Portuguese.')}</p><button class="b" id="tgo">${tx('Começar a conversa','Start the conversation')}</button></div><p class="sm soft">${noMic?tx('Este navegador não reconhece voz, por isso vai escrever as respostas. Para falar, abra a app no Chrome ou no Safari.','This browser can’t recognize speech, so you’ll type your answers. To speak, open the app in Chrome or Safari.'):tx('Para reconhecer a fala, o navegador pode enviar o som ao seu fabricante (Google ou Apple). A app não o grava.','To recognize speech, your browser may send the audio to its maker (Google or Apple). The app doesn’t record it.')}</p>`;
 const x=k.q[k.i],tot=k.q.filter(y=>y.who==='A').length;
 const chat=k.log.map(y=>y.who==='T'?`<div class="T">${y.s?spk(y.pt):''}<span><span lang="pt-PT">${y.pt}</span>${lang==='en'&&y.en?`<small lang="en">${y.en}</small>`:''}</span></div>`:`<div class="A"><strong lang="pt-PT">${esc(y.pt)}</strong>${plain(y.pt)===plain(y.ok)?'':`<small>${tx('Modelo','Model')}: <span lang="pt-PT">${y.ok}</span></small>`}</div>`).join('');
 if(!x)return`<div class="dl">${chat}</div><div class="card" id="tend"><p class="big">${k.first} ${tx('de','of')} ${tot} ${tx('à primeira','on the first try')}</p><p>${k.first===tot?tx('Pronto para a fazer na rua.','You’re ready to do this for real.'):tx('Repita até sair sem ajuda.','Repeat until you can do it without help.')}</p><button class="b" id="tgo">${tx('Repetir a conversa','Do it again')}</button></div>`;
 return`<div class="dl" aria-live="polite">${chat}</div><div class="turn" id="tend"><p class="soft">${tx('A sua vez','Your turn')}</p><p class="cue" lang="en">${x.en}</p>${k.help?`<p class="ans">${spk(x.pt)}<strong lang="pt-PT">${x.pt}</strong></p>`:''}<p id="tlive" class="soft" lang="pt-PT"></p>${k.note?`<p role="status">${k.note}</p>`:''}
<div class="row">${noMic?'':`<button class="b p mic" id="tmic" aria-pressed="${!!rec}">${rec?tx('A ouvir… toque para parar','Listening… tap to stop'):tx('Falar','Speak')}</button>`}${k.help?`<button class="b" id="tskip">${tx('Continuar','Move on')}</button>`:`<button class="b" id="thelp">${tx('Ajuda','Help')}</button>`}</div>
<form id="tf" class="row"><input id="ti" autocomplete="off" lang="pt-PT" placeholder="${tx('Ou escreva aqui','Or type it here')}" aria-label="${tx('Resposta escrita','Typed answer')}" style="flex:1"><button class="b">${tx('Enviar','Send')}</button></form></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.talk){mode='talk';deck=b.dataset.talk;talk=null;location.hash='praticar'}
else if(b.id==='tgo')talkStart();else if(b.id==='tmic')listen();
else if(b.id==='thelp'){stopRec();talk.help=true;talk.note='';rz();say(talk.q[talk.i].pt,.85)}
else if(b.id==='tskip'){stopRec();const x=talk.q[talk.i];talk.log.push({who:'A',pt:x.pt,ok:x.pt});talk.note='';talk.i++;step()}});
document.addEventListener('submit',e=>{if(e.target.id!=='tf')return;e.preventDefault();const v=$('#ti').value.trim();if(v){stopRec();answer([v])}});

const pool=()=>{if(deck!=='due')return L[deck].p;const d=due();return d.length?d:started().length?[]:L[0].p};
function zone(){if(mode==='talk')return talkZone();if(mode==='price'){price??=PR[rnd(PR.length)];return`<div class="card">${spk(words(price))}<p class="big">${tx('Qual é o preço?','What’s the price?')}</p><p>${tx('Toque para ouvir e escreva o que ouviu.','Tap to listen, then type what you heard.')}</p></div><form id="pf" class="row"><input id="pi" inputmode="decimal" autocomplete="off" placeholder="3,50" aria-label="${tx('Preço em euros','Price in euros')}" style="flex:1"><button class="b p">${tx('Verificar','Check')}</button><button type="button" class="b" data-slow="${esc(words(price))}">${tx('Devagar','Slowly')}</button></form><p id="pr" aria-live="polite" style="margin-top:14px;font-weight:600"></p><p class="soft sm">${score[0]} ${tx('certos em','right out of')} ${score[1]}</p>`}
const a=pool();if(!a.length)return`<div class="card"><p class="big">${tx('Tudo em dia','All caught up')}</p><p>${tx('Nada para rever hoje. Escolha uma aula em cima para continuar.','Nothing to review today. Pick a lesson above to keep going.')}</p></div>`;
if(mode==='cards'){if(!card||!a.includes(card)){card=a[rnd(a.length)];shown=false}const p=card;return`<div class="card">${shown?`${spk(p.pt)}<p class="big" lang="pt-PT">${p.pt}</p><p class="re">${p.re}</p><p>${p.en}</p>${lit(p)}`:`<p>${p.k==='d'?tx('Como se diz','How do you say'):tx('Alguém lhe diz isto. Quais são as palavras?','Someone tells you this. What are the words?')}</p><p class="big">${p.en}</p>`}</div><div class="row">${shown?`<button class="b" data-c="0" style="flex:1">${tx('Ainda não','Not yet')}</button><button class="b p" data-c="1" style="flex:1">${tx('Sabia','I knew it')}</button><button class="b" data-slow="${esc(p.pt)}">${tx('Devagar','Slowly')}</button>`:`<button class="b p" id="show" style="flex:1">${tx('Diga em voz alta e depois mostre','Say it out loud, then show')}</button>`}</div>`}
if(!quiz||!a.includes(quiz.p)){const p=a[rnd(a.length)];quiz={p,o:mix([p,...mix(P.filter(x=>x.en!==p.en&&x.k===p.k)).slice(0,3)]),a:null}}const q=quiz;
return`<div class="card">${spk(q.p.pt)}${q.a?`<p class="big" lang="pt-PT">${q.p.pt}</p>${lit(q.p)}`:`<p class="big">${tx('O que quer dizer?','What does it mean?')}</p><p>${tx('Toque para ouvir.','Tap to listen.')}</p>`}</div><div class="opts">${q.o.map((o,i)=>`<button class="b ${q.a?o===q.p?'ok':o===q.a?'no':'':''}" data-o="${i}" ${q.a?'disabled':''}>${o.en}</button>`).join('')}</div>${q.a?`<div class="row" style="margin-top:14px"><strong style="flex:1">${q.a===q.p?tx('Certo.','That’s it.'):tx('Desta vez não. A certa está a azul.','Not this time. The right one is in blue.')}</strong><button class="b p" id="nq">${tx('Seguinte','Next')}</button></div>`:''}`}
const rz=()=>{$('#pz').innerHTML=zone()};
const who=()=>{$('#who').innerHTML=live().map(s=>`<option value="${esc(s.id)}" ${s.id===sid?'selected':''}>${esc(nm(s))}</option>`).join('')};
function draw(top){let h=location.hash.slice(1)||'aulas',m=h.match(/^aula-(\d+)$/),v=m&&L[m[1]-1]?'aula':V[h]&&h!=='aula'?h:'aulas';$('#m').innerHTML=v==='aula'?V.aula(+m[1]):V[v]();document.querySelectorAll('nav a').forEach(a=>{const on=a.hash==='#'+(v==='aula'?'aulas':v);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});if(v==='aula')load(+m[1]).catch(()=>{});if(v==='praticar')load(mode==='price'?13:mode==='talk'?tn()+1:deck==='due'?1:+deck+1).catch(()=>{});if(top)scrollTo(0,0)}
addEventListener('hashchange',()=>{stopRec();card=quiz=price=talk=null;au.pause();draw(1)});
const head=()=>{document.documentElement.lang=lang==='en'?'en':'pt-PT';document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.pt??=e.innerHTML;e.innerHTML=lang==='en'?e.dataset.en:e.dataset.pt});document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));$('#who').setAttribute('aria-label',tx('Aluno ativo','Current student'))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b||b.dataset.lang===lang)return;lang=b.dataset.lang;try{localStorage.setItem('balcao-lang',lang)}catch{}head();who();draw()});
const sw=id=>{stopRec();talk=null;sid=id;card=quiz=null;loc();who();draw()};
let delAsk=0;
$('#who').addEventListener('change',e=>sw(e.target.value));
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.say!=null)say(d.say);else if(d.slow!=null)say(d.slow,.7);
else if(d.mk){const p=P.find(x=>x.id===d.mk),was=b.getAttribute('aria-pressed')==='true';if(was){delete cur().marks[p.id];save()}else mark(p,+d.v);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&!was))}
else if(d.rv){const o=b.dataset.on;if(!o){b.dataset.on=1;b.innerHTML=`<strong>${esc(d.rv)}</strong><small lang="en">${b.innerHTML}</small>`}say(d.rv)}
else if(d.mode){stopRec();au.pause();mode=d.mode;card=quiz=price=talk=null;draw()}
else if(d.c){const p=card,a=pool().filter(x=>x!==p);mark(p,+d.c);card=null;const z=pool().filter(x=>x!==p);if(z.length)card=z[rnd(z.length)];shown=false;rz()}
else if(d.o){quiz.a=quiz.o[d.o];mark(quiz.p,quiz.a===quiz.p);const q=quiz,z=zoneKeep(q);$('#pz').innerHTML=z}
else if(d.sid)sw(d.sid);
else if(b.id==='show'){shown=true;rz();say(card.pt)}
else if(b.id==='nq'){const p=quiz.p,z=pool().filter(x=>x!==p);quiz=null;if(z.length){const n=z[rnd(z.length)];quiz={p:n,o:mix([n,...mix(P.filter(x=>x.en!==n.en&&x.k===n.k)).slice(0,3)]),a:null}}rz();if(quiz)say(quiz.p.pt)}
else if(b.id==='np'){price=null;rz();say(words(price))}
else if(b.id==='done'){const n=+location.hash.slice(6),s=cur();s.done[n]?delete s.done[n]:s.done[n]=Date.now();save();b.textContent=s.done[n]?tx('Desmarcar aula dada','Mark as not done'):tx('Marcar aula como dada','Mark lesson as done')}
else if(b.id==='hw'){const l=L[location.hash.slice(6)-1],t=`Portuguese homework: ${l.e}\n\nSay these out loud every day (CAPS = stress, ' = swallowed vowel, ⁿ = through the nose):\n${l.p.filter(p=>p.k==='d').map(p=>`- ${p.pt} (${p.re}): ${p.en}${LIT[p.pt]&&LIT[p.pt][0]!=='='?` [literally: ${LIT[p.pt]}]`:''}`).join('\n')}\n\nYou will hear these:\n${l.p.filter(p=>p.k==='o').map(p=>`- ${p.pt}: ${p.en}`).join('\n')}\n\nThis week's mission: ${l.m}`;try{await navigator.clipboard.writeText(t);b.textContent=tx('Copiado','Copied')}catch{const x=$('#hwt');x.hidden=false;x.value=t;x.select()}}
else if(b.id==='add'){const s=NEW();s.name=tx('Aluno ','Student ')+(live().length+1);S.push(s);sid=s.id;save(s);who();draw();$('#nm').select()}
else if(b.id==='del'){if(!delAsk){delAsk=1;b.textContent=tx('Apagar mesmo? Perde o progresso.','Delete for good? Progress is lost.');setTimeout(()=>{delAsk=0;if(b.isConnected)b.textContent=tx('Apagar este aluno','Delete this student')},4000)}else{delAsk=0;const s=cur();Object.assign(s,{del:true,name:'',notes:'',marks:{},done:{}});save(s);fix();loc();who();draw()}}});
/* após responder, a pergunta continua no ecrã mesmo que já não esteja em atraso */
function zoneKeep(q){const o=deck;deck=String(q.p.n);const h=zone();deck=o;return h}
document.addEventListener('change',e=>{if(e.target.id==='deck'){stopRec();au.pause();deck=e.target.value;card=quiz=talk=null;rz()}});
document.addEventListener('input',e=>{const i=e.target.id;if(i!=='nm'&&i!=='nt')return;const s=cur();if(i==='nm'){s.name=e.target.value||tx('Sem nome','No name');who();const b=$('[data-sid][aria-pressed=true]');if(b)b.textContent=s.name}else s.notes=e.target.value;s.t=Date.now();loc();});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='pf')return;const x=$('#pi').value.trim().replace(/[€\s]/g,'').replace(',','.');if(!x||isNaN(x)){$('#pr').textContent=tx('Escreva um número, como 3,50.','Type a number, like 3,50.');return}const ok=Math.round(x*100)===price;score[1]++;if(ok)score[0]++;$('#pr').innerHTML=`${ok?tx('Certo','That’s it'):tx('Quase','Not quite')}: ${fmt(price)}, <span lang="pt-PT">${words(price)}</span>.<br><button type="button" class="b p" id="np" style="margin-top:12px">${tx('Outro preço','Next price')}</button>`;e.target.hidden=true;$('#np').focus()});
head();who();draw();

/* Cópia de segurança */
document.addEventListener('click',e=>{if(e.target.id==='exp'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'portugues-ao-balcao',S:live()})],{type:'application/json'}));a.download='portugues-ao-balcao-alunos.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}else if(e.target.id==='imp')$('#impf').click()});
const okRec=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
document.addEventListener('change',async e=>{if(e.target.id!=='impf'||!e.target.files[0])return;let n=0,msg;
 try{const d=JSON.parse(await e.target.files[0].text());if(d.app!=='portugues-ao-balcao'||!Array.isArray(d.S))throw 0;
  for(const x of d.S){if(!x||typeof x.id!=='string')continue;const c={id:x.id,name:String(x.name||'Sem nome').slice(0,60),notes:String(x.notes||''),t:+x.t||1,done:okRec(x.done),marks:{}};
   for(const p of P){const m=okRec(x.marks)[p.id];if(m&&+m.b>=1&&+m.b<=5)c.marks[p.id]={b:+m.b,d:+m.d||0}}
   const i=S.findIndex(s=>s.id===c.id);if(i<0)S.push(c);else if(S[i].del||c.t>S[i].t)S[i]=c;else continue;n++}
  if(n&&S.some(s=>s.t&&!s.del))S=S.filter(s=>s.t);
  fix();loc();who();draw();msg=n?tx(`${n} aluno(s) reposto(s).`,`${n} student(s) restored.`):tx('Nada a repor: os dados deste aparelho são iguais ou mais recentes.','Nothing to restore: this device already has the same or newer data.')}catch{msg=tx('Este ficheiro não é uma cópia desta app.','This file isn’t a backup from this app.')}
 const el=$('#sv');if(el)el.textContent=msg});

/* Instalar no telemóvel e funcionar sem internet */
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('#inst').hidden=false});
$('#inst').addEventListener('click',async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('#inst').hidden=true});
addEventListener('appinstalled',()=>{$('#inst').hidden=true});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
