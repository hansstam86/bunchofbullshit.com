/* bunchofbullshit — round 7: 蛋 (egg) easter eggs. Hidden eggs, egg rain, 扯蛋.com logo, tooltips on Chinese egg words.
   All client-side. Characters/pinyin are accurate; jokes are about situations and hardware, never about people or nations. */
const EGGS=[
 {h:"扯蛋",p:"chědàn",lit:"pull eggs",m:"to talk bullshit (also 扯淡). This site's name in Chinese.",ex:"'Delivery in 3 weeks.' 扯蛋.",tone:"cheeky"},
 {h:"笨蛋",p:"bèndàn",lit:"stupid egg",m:"silly you. Mild and affectionate; aunties say it.",ex:"Aiyo 笨蛋, you forgot the fuse.",tone:"mild"},
 {h:"傻蛋",p:"shǎdàn",lit:"silly egg",m:"a fool. Same family as 笨蛋, gentler.",ex:"Ordered 10k units before the golden sample. 傻蛋. (Fondly.)",tone:"mild"},
 {h:"坏蛋",p:"huàidàn",lit:"bad egg",m:"a villain, a rotten one.",ex:"The broker who sold re-marked chips as new: 坏蛋.",tone:"mild"},
 {h:"捣蛋鬼",p:"dǎodàn guǐ",lit:"trouble-making egg ghost",m:"a troublemaker (捣蛋 = to make trouble). Yes: TroubleMaker.",ex:"The intern who 'just tried a small change' on the line.",tone:"mild"},
 {h:"完蛋了",p:"wándàn le",lit:"egg finished",m:"we're doomed, it's over.",ex:"The mould is wrong. EMC failed again. 完蛋了.",tone:"cheeky"},
 {h:"滚蛋",p:"gǔndàn",lit:"roll away, egg",m:"get lost. Rude: never say it to a supplier.",ex:"This 404 told me 滚蛋.",tone:"rude"},
 {h:"混蛋",p:"húndàn",lit:"muddled egg",m:"bastard. The strong one. Only villains say it here.",ex:"The counterfeit-capacitor villain: 混蛋!",tone:"strong"},
 {h:"穷光蛋",p:"qióngguāngdàn",lit:"poor bare egg",m:"a penniless person.",ex:"Founder after paying the MOQ: a 穷光蛋 with a great BOM.",tone:"cheeky"},
 {h:"鸡蛋里挑骨头",p:"jīdàn lǐ tiāo gǔtou",lit:"pick bones out of an egg",m:"to nitpick (an egg has no bones).",ex:"QC finds a defect in the golden sample. There was none. They found one anyway.",tone:"idiom"},
 {h:"蛋疼",p:"dànténg",lit:"egg pain",m:"so annoying or pointless it hurts. Internet slang, cheeky.",ex:"The 7th revision of a PRD nobody read: 蛋疼.",tone:"cheeky"},
 {h:"脸蛋",p:"liǎndàn",lit:"face egg",m:"cheeks, a cute face. Aunties pinch them.",ex:"Auntie pinched my 脸蛋 at the design review.",tone:"sweet"},
 {h:"鸡飞蛋打",p:"jī fēi dàn dǎ",lit:"chicken flies off, eggs smashed",m:"to lose everything.",ex:"Deposit paid, supplier gone, spec lost: 鸡飞蛋打.",tone:"idiom"},
 {h:"以卵击石",p:"yǐ luǎn jī shí",lit:"hit a rock with an egg",m:"a hopeless fight.",ex:"Our startup vs. the incumbent's price. 以卵击石, with a better product.",tone:"idiom"},
 {h:"别把鸡蛋放在一个篮子里",p:"bié bǎ jīdàn fàng zài yí gè lánzi lǐ",lit:"don't put the eggs in one basket",m:"don't risk everything on one thing.",ex:"Second-source your critical parts. One supplier = one 鸡飞蛋打 waiting to happen.",tone:"tip",tip:"REAL TIP: dual-source anything that can stop your line (chip, mould shop, forwarder). Qualify the second basket before you need it."}
];
const EGG_EXTRA=[ /* other words that get a tooltip */
 {h:"完蛋",p:"wándàn",lit:"egg finished",m:"doomed (full form 完蛋了)"},{h:"扯淡",p:"chědàn",lit:"pull (nonsense)",m:"to talk bullshit (variant of 扯蛋)"},
 {h:"捣蛋",p:"dǎodàn",lit:"trouble egg",m:"to make trouble"},{h:"茶叶蛋",p:"cháyèdàn",lit:"tea-leaf egg",m:"tea egg: soy-and-tea simmered egg, a snack"},
 {h:"番茄炒蛋",p:"fānqié chǎodàn",lit:"tomato stir-fried egg",m:"tomato and egg stir-fry, a home-cooking classic"},{h:"蛋学",p:"dànxué",lit:"egg study",m:"egg studies (r/eggsplained)"},{h:"篮子",p:"lánzi",lit:"basket",m:"basket"}
];
const EGG_ALL=EGGS.concat(EGG_EXTRA);
const EGG_TIP={};EGG_ALL.forEach(e=>{EGG_TIP[e.h]=e.h+" "+e.p+" — “"+e.lit+"” — "+e.m});
const EGG_RE=new RegExp(EGG_ALL.map(e=>e.h).sort((a,b)=>b.length-a.length).join("|"),"g");
TROPHIES.eggfirst=["🥚","First Crack","Cracked your first hidden egg."];
TROPHIES.eggall=["🥇","鸡蛋里挑骨头 Certified Nitpicker","Cracked all 15 eggs. You found bones in an egg.",true];
TROPHIES.chedan=["🔄","扯蛋.com","Typed 'chedan'. The logo agrees: pulling eggs = talking bullshit.",true];
TROPHIES.eggrain=["🍳","Egg Rain","Said 'dan'. It rained eggs.",true];
const EGGLS="beggs";
const eggsDone=()=>{const a=LS.get(EGGLS,[]);return Array.isArray(a)?a.filter(i=>i>=0&&i<EGGS.length):[]};
const eggZh=s=>`<span class="zh">${esc(s)}</span>`;

/* ---------- crack card ---------- */
function eggCardClose(){const o=document.getElementById("eggcard");if(o)o.remove()}
function eggBody(e,i,got){
 return `<div class="eg-h zh${e.h.length>6?" long":""}">${esc(e.h)}</div><div class="eg-p">${esc(e.p)}</div>
 <div class="eg-r"><span>literally</span> “${esc(e.lit)}”</div><div class="eg-r"><span>really</span> ${esc(e.m)}</div>
 <div class="eg-r"><span>in the factory</span> <i>${esc(e.ex)}</i></div>${e.tip?`<div class="eg-tip">💡 ${esc(e.tip)}</div>`:""}
 <div class="eg-t">${e.tone==="strong"?"Strong stuff — we only lend it to villains. ":e.tone==="rude"?"Rude — don't say it to a supplier. ":e.tone==="cheeky"?"Cheeky, PG-13. ":""}Egg ${i+1} of ${EGGS.length}</div>`}
function eggCrack(idx){
 eggCardClose();const done=eggsDone();
 if(idx==null){const left=EGGS.map((_,i)=>i).filter(i=>!done.includes(i));const pool=left.length?left:EGGS.map((_,i)=>i);idx=pool[Math.floor(Math.random()*pool.length)]}
 const e=EGGS[idx],fresh=!done.includes(idx);
 if(fresh){done.push(idx);LS.set(EGGLS,done);stat("eggs")}
 const n=done.length,all=n>=EGGS.length;
 const o=document.createElement("div");o.id="eggcard";o.className="eggov";
 o.innerHTML=`<div class="eggbox" role="dialog" aria-label="Egg: ${esc(e.h)}"><div class="eg-egg">🥚</div><div class="eg-card">${eggBody(e,idx,fresh)}
 <div class="eg-prog">🥚 ${n}/${EGGS.length} cracked${all?" · 🥇 golden":""}</div>
 <div class="eg-btn"><button class="btn" id="eg-more">${n>=EGGS.length?"Crack again":"Crack another"}</button> <button class="btn ghost" id="eg-all">My eggs</button> <button class="btn ghost" id="eg-x">Close</button></div></div></div>`;
 document.body.appendChild(o);
 const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
 setTimeout(()=>{o.classList.add("cracked");const b=o.querySelector(".eg-egg");if(b)b.textContent="🍳"},reduced?0:750);
 o.addEventListener("click",ev=>{if(ev.target===o)eggCardClose()});
 o.querySelector("#eg-x").onclick=eggCardClose;
 o.querySelector("#eg-more").onclick=()=>eggCrack();
 o.querySelector("#eg-all").onclick=()=>{eggCardClose();location.hash="#/eggs"};
 trophy("eggfirst");
 if(all&&fresh){trophy("eggall");document.body.classList.add("egg-gold");setTimeout(()=>{rain(["🥚","✨","🥇"],40);toast("🥇 Golden egg! 鸡蛋里挑骨头 — Certified Nitpicker. (Local badge, stored in your browser.)",5200)},900)}
}
document.addEventListener("keydown",e=>{if(e.key==="Escape")eggCardClose()});
if(eggsDone().length>=EGGS.length)document.body.classList.add("egg-gold");

/* ---------- hidden eggs: wandering + inline ---------- */
function eggSpawn(){
 if(document.hidden||document.getElementById("eggcard")||document.querySelector(".egg-w"))return;
 const b=document.createElement("button");b.className="egg-w";b.type="button";b.textContent="🥚";b.setAttribute("aria-label","A hidden egg. Crack it.");b.title="🥚 psst";
 b.style.left=(6+Math.random()*82)+"vw";b.style.top=(14+Math.random()*68)+"vh";
 b.onclick=()=>{b.remove();eggCrack()};document.body.appendChild(b);setTimeout(()=>b.remove(),14000)}
(function loop(first){setTimeout(()=>{eggSpawn();loop(false)},first?(14000+Math.random()*16000):(45000+Math.random()*50000))})(true);
document.addEventListener("click",e=>{
 const t=e.target.closest&&e.target.closest(".egg-s,#eggfoot");if(t){e.preventDefault();e.stopPropagation();eggCrack();return}
 const z=e.target.closest&&e.target.closest("abbr.zh");if(z&&z.title)toast(z.title,4200)},true);

/* ---------- Chinese egg words get a tooltip; some posts carry a tiny egg ---------- */
(function(){
 const SKIP="SCRIPT,STYLE,TEXTAREA,INPUT,SELECT,ABBR,CODE";
 function wrapText(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
   if(!n.nodeValue||!/[一-鿿]/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
   const p=n.parentNode;if(!p||(p.closest&&(SKIP.split(",").includes(p.nodeName)||p.closest("#eggcard,.zhno"))))return NodeFilter.FILTER_REJECT;
   EGG_RE.lastIndex=0;return EGG_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  const list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{const s=n.nodeValue;const f=document.createDocumentFragment();let last=0;EGG_RE.lastIndex=0;let m;
   while((m=EGG_RE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));
    const a=document.createElement("abbr");a.className="zh";a.title=EGG_TIP[m[0]]||m[0];a.textContent=m[0];f.appendChild(a);last=m.index+m[0].length}
   if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));n.parentNode.replaceChild(f,n)})}
 function seedEggs(root){
  const posts=root.matches&&root.matches(".post")?[root]:(root.querySelectorAll?[...root.querySelectorAll(".post")]:[]);
  posts.forEach(el=>{if(el.dataset.eg)return;el.dataset.eg="1";const id=el.dataset.id||"";
   if(id&&H("egg|"+id)%34===0){const m=el.querySelector(".meta");if(m){const s=document.createElement("span");s.className="egg-s";s.textContent="🥚";s.title="a hidden egg";s.setAttribute("role","button");m.appendChild(s)}}})}
 let q=[],t=0;
 const flush=()=>{t=0;const items=q;q=[];items.forEach(n=>{if(!n.isConnected)return;try{wrapText(n);seedEggs(n)}catch(e){}})};
 const mo=new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!(n.classList&&(n.classList.contains("fall")||n.classList.contains("egg-w"))))q.push(n)}));if(!t)t=setTimeout(flush,120)});
 const start=()=>{mo.observe(document.body,{childList:true,subtree:true});q.push(document.body);t=setTimeout(flush,200)};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();

/* ---------- triggers: 'dan' = egg rain, 'chedan' = logo flips to 扯蛋.com ---------- */
let _logoHtml=null,_logoT=0;
function logoZh(on,ms){
 const sp=document.querySelector("#logo span");if(!sp)return;
 if(on){if(_logoHtml===null)_logoHtml=sp.innerHTML;sp.innerHTML='<span class="zh">扯蛋</span><b>.com</b>';sp.classList.remove("flip");void sp.offsetWidth;sp.classList.add("flip");clearTimeout(_logoT);if(ms)_logoT=setTimeout(()=>logoZh(false),ms)}
 else{clearTimeout(_logoT);if(_logoHtml!==null){sp.innerHTML=_logoHtml;_logoHtml=null;sp.classList.remove("flip");void sp.offsetWidth;sp.classList.add("flip")}}}
function eggRain(){rain(["🥚","🥚","🍳","🐣","🥚"],58);trophy("eggrain");toast("蛋! dàn = egg. 🥚 (Some of these are bad eggs. 坏蛋.)",3600)}
const _wordEgg=wordEgg;
wordEgg=function(w){
 const r=_wordEgg(w);if(r)return r;
 const l=(w||"").toLowerCase();
 if(l.includes("chedan")||l.includes("扯蛋")||l.includes("扯淡")){logoZh(true,10000);trophy("chedan");toast("扯蛋.com — chědàn, “pulling eggs” = talking bullshit. That's us.",4200);return "chedan"}
 if(/(^|[^a-z])dan([^a-z]|$)/.test(l)||l.includes("蛋")){eggRain();return "dan"}
 return ""};
const _searchEgg=searchEgg;
searchEgg=function(q){let m=_searchEgg(q);const l=(q||"").toLowerCase();
 if(!m&&(l.includes("chedan")||l.includes("扯蛋")||l.includes("扯淡")))m="扯蛋.com. Look at the logo. <a href='#/r/eggsplained'>r/eggsplained</a>";
 else if(!m&&(/(^|[^a-z])dan([^a-z]|$)/.test(l)||l.includes("蛋")))m="Eggs detected. Study them at <a href='#/r/eggsplained'>r/eggsplained</a> or <a href='#/eggs'>find your own</a>.";
 return m};
(function(){const lg=document.getElementById("logo");if(!lg)return;lg.title="扯蛋 chědàn — “pulling eggs” = talking bullshit";let h=0;
 lg.addEventListener("mouseenter",()=>{h=setTimeout(()=>logoZh(true,0),450)});lg.addEventListener("mouseleave",()=>{clearTimeout(h);if(_logoHtml!==null&&!_logoT)logoZh(false)})})();

/* ---------- flairs on generated posts ---------- */
const EGG_WANDAN=new Set(["containerstuck","otabrickedmyfleet","certifiedbyvibes","firmwarefails","mouldtalk","lipofire","demodayexplosions","leadtimes","shippingcontainers"]);
const EGG_BROKE=new Set(["demodayexplosions","kickstarterdelayday9000","buildthisbullshit","bomcostdown"]);
const EGG_ROCK=new Set(["amitheengineer","aiagentsarguing"]);
const _genPost=genPost;
genPost=function(id){const p=_genPost(id);
 if(p&&!p.sp&&!p._eg&&!(typeof OWN!=="undefined"&&OWN[id])){p._eg=1;const h=H("eggfl|"+id)%100;
  if(EGG_WANDAN.has(p.sub)&&h<30)p.flair="完蛋了";else if(p.sub==="troublemaker"&&h<40)p.flair="捣蛋鬼";
  else if(EGG_BROKE.has(p.sub)&&h<30)p.flair="穷光蛋";else if(EGG_ROCK.has(p.sub)&&h<25)p.flair="以卵击石";
  else if((p.sub==="qcinspector"||p.sub==="ajummaqc")&&h<30)p.flair="鸡蛋里挑骨头"}
 return p};

/* ---------- sidebar box + collection page ---------- */
function eggBox(){const n=eggsDone().length;
 return `<div class="box"><h3>🥚 扯蛋 chědàn</h3><div class="eg-side"><span class="zhno">“Pulling eggs” = talking bullshit. That's the name of this place, in Chinese.</span>
 <div class="eg-bar"><i style="width:${Math.round(n/EGGS.length*100)}%"></i></div><div class="meta">${n}/${EGGS.length} hidden eggs cracked${n>=EGGS.length?" · 🥇 golden":" · keep looking"}</div>
 <p><a href="#/r/eggsplained">r/eggsplained</a> · <a href="#/eggs">My eggs</a></p></div></div>`}
function viewEggs(){
 document.title="My eggs · bunchofbullshit";const done=eggsDone();
 app.innerHTML=`<div class="pcard"><h1>🥚 My eggs ${done.length>=EGGS.length?"🥇":""}</h1><div class="meta">${done.length} of ${EGGS.length} cracked. Hidden eggs wander around the site (and sit in some posts and in the footer). Stored in your browser only. Typing “dan” or “chedan” anywhere does something.</div>
 ${done.length>=EGGS.length?'<div class="tool-nudge">🥇 <b>鸡蛋里挑骨头 Certified Nitpicker.</b> You found bones in every egg. Golden egg on your logo.</div>':""}
 <p><a href="#/r/eggsplained">Field guide at r/eggsplained →</a></p></div>
 <div class="eg-grid">${EGGS.map((e,i)=>done.includes(i)?`<div class="pcard eg-c"><div class="eg-h zh">${esc(e.h)}</div><div class="eg-p">${esc(e.p)}</div><div class="eg-r"><span>literally</span> “${esc(e.lit)}”</div><div class="eg-r">${esc(e.m)}</div>${e.tip?`<div class="eg-tip">💡 ${esc(e.tip)}</div>`:""}</div>`:`<div class="pcard eg-c off"><div class="eg-h">🥚</div><div class="meta">Egg ${i+1}: not found yet.</div></div>`).join("")}</div>`;
 setSide("")}

/* ---------- tooltips for flairs ---------- */
function flairTip(f){return EGG_TIP[f]||""}
