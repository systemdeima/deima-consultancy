/* Deima Consultancy: English, Sinhala and Tamil (built from westbrook/site/wb-i18n.js). Every English string on the page is swapped in place,
   including messages the forms and the certificate check write later. Data sent to Deima One stays in English. */
(()=>{'use strict';
const T=null;
const P=[
 [/^Thank you, (.+)! An officer will call you on (.+) within one working day\.$/,m=>[`ස්තුතියි, ${m[1]}! එක් වැඩ කරන දිනයක් ඇතුළත නිලධාරියෙකු ඔබට ${m[2]} අංකයට අමතයි.`,`நன்றி, ${m[1]}! ஒரு வேலை நாளுக்குள் ஒரு அலுவலர் உங்களை ${m[2]} எண்ணில் அழைப்பார்.`]],
];
const LANGS=['en','si','ta'],NAMES=['EN','සිං','தமி'],FULL=['English','සිංහල','தமிழ்'];
let L=0;
const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
function tr(raw){if(!L)return raw;const lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],s=raw.replace(/\s+/g,' ').trim();
 if(!s||!/[A-Za-z]/.test(s))return raw;const D=(window.DCDICT||{})[LANGS[L]];let o=D&&D[s]!=null?D[s]:null;
 if(o==null)for(const [re,fn] of P){const m=s.match(re);if(m){o=fn(m)[L-1];break}}
 return o==null?raw:lead+o.replace(/ (→|↗)/g,'\u00a0$1')+trail}
const ORIG=new WeakMap(),SHOWN=new WeakMap(),AO=new WeakMap(),ATTRS=['placeholder','aria-label','title','alt'];
const skip=el=>!el||el.closest('script,style,[translate=no],.wbLang,textarea');
const skipA=el=>!el||el.closest('script,style,[translate=no],.wbLang');
function doText(n){const p=n.parentElement;if(skip(p))return;const cur=n.nodeValue;if(SHOWN.get(n)!==cur)ORIG.set(n,cur);const v=tr(ORIG.get(n));if(v!==cur)n.nodeValue=v;SHOWN.set(n,v)}
function doAttrs(el){if(skipA(el))return;let r=AO.get(el);if(!r){r={};AO.set(el,r)}for(const a of ATTRS){if(!el.hasAttribute(a))continue;const cur=el.getAttribute(a);if(!r[a]||r[a].shown!==cur)r[a]={o:cur};const v=tr(r[a].o);if(v!==cur)el.setAttribute(a,v);r[a].shown=v}}
function walk(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())doText(n);doAttrs(root);root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(doAttrs)}
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')doText(m.target);else doAttrs(m.target)}mo.takeRecords()});
let fontsIn=false;
function fonts(){if(fontsIn)return;fontsIn=true;const f=(fam,file,w,r)=>`@font-face{font-family:${fam};src:url(${base}${file}.woff) format("woff");font-weight:${w};unicode-range:${r};font-display:swap}`;
 const SI='U+0D80-0DFF,U+200C-200D',TA='U+0B80-0BFF';let css='';
 for(const fam of ['"Noto Sans"','Manrope','"Noto Sans Sinhala"','"Noto Sans Tamil"']){css+=f(fam,'sinhala-500','100 600',SI)+f(fam,'sinhala-700','700 900',SI)+f(fam,'tamil-500','100 600',TA)+f(fam,'tamil-700','700 900',TA)}
 css+=`html[lang=si] h1,html[lang=si] h2,html[lang=si] h3,html[lang=ta] h1,html[lang=ta] h2,html[lang=ta] h3{line-height:1.3;letter-spacing:0;text-wrap:pretty}html[lang=si],html[lang=ta]{overflow-x:clip}html[lang=si] body,html[lang=ta] body{line-height:1.6;overflow-x:clip}html[lang=si] *,html[lang=ta] *{letter-spacing:0!important}html[lang=ta] h1{font-size:clamp(26px,3.6vw,46px)!important}html[lang=si] .top span,html[lang=ta] .top span{white-space:normal}html[lang=si] nav.main .links a,html[lang=ta] nav.main .links a{font-size:14px;line-height:1.25}@media(min-width:761px){html[lang=si] nav.main .btn.line.sm,html[lang=ta] nav.main .btn.line.sm{display:none}}html[lang=si] .num span,html[lang=ta] .num span{display:block;overflow-wrap:anywhere;white-space:normal}html[lang=si] .btn,html[lang=ta] .btn{white-space:normal;text-align:center;line-height:1.2}html[lang=si] .foot span,html[lang=ta] .foot span,html[lang=si] .foot b,html[lang=ta] .foot b{white-space:normal}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}
function apply(lang){const want=Math.max(0,LANGS.indexOf(lang));
 if(want&&!(window.DCDICT&&window.DCDICT[LANGS[want]])){const sc=document.createElement('script');sc.src=base+'dc-dict-'+LANGS[want]+'.js';sc.onload=()=>apply(lang);sc.onerror=()=>{document.documentElement.classList.remove('i18n-wait')};document.head.appendChild(sc);return}
 L=want;document.documentElement.lang=LANGS[L];if(L)fonts();
 mo.disconnect();walk(document.body);document.title=tr(ORIG.get(document)||(ORIG.set(document,document.title),document.title));mo.takeRecords();
 mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
 try{localStorage.setItem('dcLang',LANGS[L])}catch(e){}document.documentElement.classList.remove('i18n-wait');
 document.querySelectorAll('.wbLang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===LANGS[L]))}
function ui(){const css=`.wbLang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.72);border:1px solid rgba(19,32,59,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);vertical-align:middle}
.wbLang button{border:0;background:none;font:600 13px/1 "Noto Sans","Noto Sans Sinhala","Noto Sans Tamil",system-ui,sans-serif;color:#13203b;padding:7px 11px;border-radius:999px;cursor:pointer;min-height:36px;letter-spacing:0!important}
.wbLang button[aria-pressed=true]{background:#13203b;color:#f4eee2}
.top .wbLang{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}.top .wbLang button{color:#cfd5e2;padding:4px 9px;min-height:24px}.top .wbLang button[aria-pressed=true]{background:#dcbd7f;color:#13203b}
.nav .wbLang{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}.nav .wbLang button{color:#dfe6f6}.nav .wbLang button[aria-pressed=true]{background:#e2c58a;color:#0f2147}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 document.querySelectorAll('[data-wb-lang]').forEach(h=>{const g=document.createElement('span');g.className='wbLang';g.setAttribute('role','group');g.setAttribute('aria-label','Language / භාෂාව / மொழி');g.setAttribute('translate','no');
  LANGS.forEach((l,i)=>{const b=document.createElement('button');b.type='button';b.dataset.l=l;b.lang=l;b.textContent=NAMES[i];b.title=FULL[i];b.setAttribute('aria-label',NAMES[i]+' '+FULL[i]);b.onclick=()=>apply(l);g.appendChild(b)});
  h.replaceWith(g)})}
function boot(){ui();let s='en';try{s=localStorage.getItem('dcLang')||'en'}catch(e){}const q=new URLSearchParams(location.search).get('lang');if(q&&LANGS.includes(q))s=q;apply(s)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.DCLang={set:apply,get:()=>LANGS[L]};
})();
