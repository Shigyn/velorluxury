const $=s=>document.querySelector(s),EN=document.documentElement.lang==='en';
const J=$('.jour');
if(J){const H=[8,11,14,20,24],im=[...J.querySelectorAll(':scope>img')],b=[...J.querySelectorAll('.arrets button')],r=$('#temps'),T=JSON.parse($('#scenes').textContent);let av=-1;
const va=t=>{r.value=t;const m=Math.round(t*12)*5,h=Math.floor(m/60)%24;const s=String(h).padStart(2,'0')+':'+String(m%60).padStart(2,'0');$('.heure').textContent=s;
let i=0;while(i<3&&t>=H[i+1])i++;const p=(t-H[i])/(H[i+1]-H[i]),k=Math.min(1,Math.max(0,(p-.3)/.4));im.forEach((e,n)=>e.style.opacity=n===i?1:n===i+1?k:0);
const a=p>.5?i+1:i;r.setAttribute('aria-valuetext',s+', '+T[a].n);if(a!==av){av=a;$('#dit').textContent=T[a].t;const l=$('#lien');l.textContent=T[a].n;l.href=T[a].h;b.forEach((x,n)=>x.setAttribute('aria-pressed',n===a));$('.jour .ex').hidden=!T[a].x}};
let id;const vers=c=>{clearInterval(id);const d=+r.value;if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden)return va(c);const t0=performance.now();id=setInterval(()=>{const q=Math.min(1,(performance.now()-t0)/900);va(d+(c-d)*(1-(1-q)**3));if(q===1)clearInterval(id)},16)};
r.oninput=()=>{clearInterval(id);va(+r.value)};b.forEach((x,n)=>{x.style.left=(H[n]-8)/16*100+'%';x.onclick=()=>vers(H[n])});va(8)}
const F=$('#form');
if(F){const N=EN?{chauffeur:'a chauffeur',voiture:'a car',yacht:'a yacht',villa:'a villa',protection:'close protection',conciergerie:'a concierge'}:{chauffeur:'un chauffeur',voiture:'une voiture',yacht:'un yacht',villa:'une villa',protection:'une protection rapprochée',conciergerie:'une conciergerie'};
const L=EN?'en-GB':'fr-FR',s0=new URLSearchParams(location.search).get('s');if(s0&&N[s0]){F.querySelectorAll('[name=s]').forEach(c=>c.checked=c.value===s0)}
const dt=v=>new Date(v+'T12:00').toLocaleDateString(L,{day:'numeric',month:'long'}).replace(/^1 /,EN?'1 ':'1er ');
const maj=()=>{const d=new FormData(F),l=d.getAll('s').map(x=>N[x]),a=d.get('du'),z=d.get('au'),n=+d.get('n')||0,o=d.get('ou');
F.au.min=a||'';const li=new Intl.ListFormat(L,{type:'conjunction'}).format(l);
const lieu=o?(EN?(o==='ailleurs'?'outside the Riviera':'in '+o):(o==='ailleurs'?'hors de la Côte d’Azur':'à '+o)):'';
let q=l.length?(EN?'I would like '+li:'Je souhaite '+li):(EN?'Choose what you need':'Choisissez ce qu’il vous faut');
if(l.length){if(lieu)q+=' '+lieu;if(a&&z&&z>=a)q+=EN?`, from ${dt(a)} to ${dt(z)}`:`, du ${dt(a)} au ${dt(z)}`;else if(a)q+=EN?`, from ${dt(a)}`:`, à partir du ${dt(a)}`;if(n)q+=EN?`, for ${n} ${n>1?'guests':'guest'}`:`, pour ${n} personne${n>1?'s':''}`}
$('.phrase').textContent=q+'.'};F.oninput=maj;maj();F.onsubmit=e=>{e.preventDefault();$('#merci').hidden=false;$('#merci').scrollIntoView({block:'nearest'})}}
