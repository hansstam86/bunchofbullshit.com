/* bunchofbullshit — Uncanny Valley layer (round 13, batch A).
   The site is almost normal, but slightly wrong. Rare, probabilistic, dismissable.
   Only legit data: localStorage, local clock, scroll speed, your username. No tracking, no sound, no strobe.
   📴 Sanity mode (footer) turns every effect off. ?uncanny=all forces everything (debug). */
Object.assign(TROPHIES,{
 unc_sane:["📴","Sanity Check","Turned Sanity mode on. Was it you?"],
 unc_back:["🚪","Level 3 AM","Found the empty factory."],
 unc_r0:["👻","Zero Members, 4,812 Online","Visited r/0members."],
 unc_stalls:["🚶","Same Stall, Again","Walked the stall corridor."]
});
const UNC=(function(){
 const FORCE=/[?&]uncanny=all\b/.test(location.search);
 const RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
 const FINE=!!(window.matchMedia&&matchMedia("(pointer:fine)").matches);
 const U={FORCE,RM,
  flags:{readBefore:1,welcome:1,night:1,scrollSpeed:1,blurSwap:1,upvoteBack:1,doppel:1,typing:1,eyes:1,ghost:1,clock:1,future:1,archived:1,spinner:1,runaway:1,cursor:1,four04:1,canteen:1,horoscope:1,factory:1,backrooms:1,r0:1,helper:1,didYouMean:1,golden:1,factoryProof:1},
  sane(){return !!LS.get("unc_off",false)},
  on(f){return !U.sane()&&(f===undefined||U.flags[f])},
  P(f,p){return U.on(f)&&(FORCE||Math.random()<p)},
  pick(a){return a[Math.floor(Math.random()*a.length)]}
 };
 const now=Date.now();
 /* ---- visit bookkeeping (localStorage only) ---- */
 let visits=LS.get("unc_v",0);const last=LS.get("unc_last",0);
 try{if(!sessionStorage.getItem("unc_s")){sessionStorage.setItem("unc_s","1");visits++;LS.set("unc_v",visits);LS.set("unc_last",now)}}catch(e){}
 const gap=last?now-last:0;
 const reads=LS.get("unc_reads",{});const subs=LS.get("unc_subs",{});
 const V=FORCE?Math.max(visits,7):visits;
 U.visits=V;
 const hhmm=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");

 /* ---- css ---- */
 const css=document.createElement("style");css.textContent=`
 body.unc-off .unc-x,body.unc-off #unc-clock{display:none!important}
 .unc-note{position:relative;border-left:3px solid #b8a000;background:var(--card);padding:8px 30px 8px 12px;margin:0 0 10px;font-size:13px;border-radius:6px;border:1px solid var(--bd);border-left:3px solid #b8a000}
 .unc-note .xx,.unc-bar .xx,.unc-helper .xx,.unc-eyes .xx{position:absolute;right:6px;top:4px;cursor:pointer;background:none;border:0;color:var(--mute);font-size:14px;padding:2px 6px}
 .unc-bar{position:relative;background:#2b2a1e;color:#e9e3b0;font-size:12px;padding:6px 36px 6px 12px;text-align:center}
 .unc-chip{position:fixed;left:10px;bottom:10px;z-index:15;background:var(--card);color:var(--mute);border:1px solid var(--bd);border-radius:14px;padding:4px 10px;font-size:11px;transition:opacity 1s}
 .unc-type{font-size:12px;color:var(--mute);margin-top:6px}
 .unc-type i{font-style:normal;animation:uncd 1.4s infinite}.unc-type i:nth-child(2){animation-delay:.25s}.unc-type i:nth-child(3){animation-delay:.5s}
 @keyframes uncd{0%,60%,100%{opacity:.2}30%{opacity:1}}
 .unc-ghost{font-size:12px;color:var(--mute);margin-top:4px;cursor:pointer;font-style:italic}
 .unc-sug{font-size:12px;color:var(--mute);position:fixed;background:var(--card);border:1px solid var(--bd);border-radius:6px;padding:4px 10px;z-index:6;cursor:pointer}
 .unc-helper{position:fixed;right:12px;bottom:12px;z-index:15;max-width:240px;background:var(--card);color:var(--ink);border:1px solid var(--bd);border-radius:12px;padding:10px 28px 10px 12px;font-size:12px;box-shadow:0 2px 12px #0003}
 .unc-eyes{position:fixed;z-index:14;display:flex;gap:4px;padding:2px}
 .unc-eyes .e{width:22px;height:22px;border-radius:50%;background:#f4f1e4;border:1px solid #222;position:relative;overflow:hidden}
 .unc-eyes .p{position:absolute;width:9px;height:9px;border-radius:50%;background:#111;left:6px;top:6px}
 .unc-eyes .xx{position:static;display:none}
 .unc-dot{position:fixed;left:0;top:0;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:1px solid #ff450066;pointer-events:none;z-index:30}
 .unc-c{background:#1b1a10;border:1px solid #444;color:#d8d2a0;font-family:ui-monospace,Menlo,monospace}
 .unc-c a{color:#e9d66b}
 .unc-corr{white-space:pre;overflow:hidden;line-height:1.25;font-size:12px;color:#b9b27a}
 #unc-clock{display:block;margin-top:4px;font-size:11px;color:var(--mute)}
 #unc-sane{cursor:pointer;text-decoration:underline dotted}
 .unc-sw span{display:inline-block;width:46px;height:20px;vertical-align:middle;border:1px solid var(--bd)}
 .unc-table{border-collapse:collapse;width:100%;font-size:12px}.unc-table td,.unc-table th{border:1px solid var(--bd);padding:4px 8px;text-align:left}
 `;document.head.appendChild(css);
 document.body.classList.toggle("unc-off",U.sane());

 /* ---- helpers ---- */
 const mk=(html,cls)=>{const d=document.createElement("div");d.className=cls;d.innerHTML=html;return d};
 function dismissable(d){const b=document.createElement("button");b.className="xx";b.textContent="✕";b.setAttribute("aria-label","dismiss");b.onclick=()=>d.remove();d.appendChild(b);return d}
 function note(html,extra){return dismissable(mk(html,"pcard unc-note unc-x "+(extra||"")))}
 const curHash=()=>location.hash||"#/";
 const postId=()=>{const m=curHash().match(/^#\/p\/([^?]+)/);return m?decodeURIComponent(m[1]):null};
 const subOf=()=>{const m=curHash().match(/^#\/r\/([^/?]+)/);return m?m[1]:null};
 const myName=()=>{const n=(typeof BOB!=="undefined"&&BOB.me&&BOB.me.name)||"you";return n};
 const twin=n=>n.length>2?n+n.slice(-1):n+"_";

 /* ---- Sanity toggle ---- */
 function footer(){
  const f=document.querySelector("footer");if(!f||document.getElementById("unc-sane"))return;
  const s=document.createElement("div");s.style.marginTop="6px";
  s.innerHTML=`<span id="unc-sane" role="button" tabindex="0" title="Turns all the weird effects off">📴 Sanity mode: <b></b></span><span id="unc-clock"></span>`;
  f.appendChild(s);
  const lab=()=>{s.querySelector("b").textContent=U.sane()?"ON (all calm)":"off"};lab();
  const flip=()=>{LS.set("unc_off",!U.sane());document.body.classList.toggle("unc-off",U.sane());
   if(U.sane()){document.querySelectorAll(".unc-x").forEach(x=>x.remove());stopCursor();trophy("unc_sane");toast("Sanity mode ON. Everything is normal. Probably.")}else{toast("Sanity mode off. Good luck.")}lab();clock()};
  s.querySelector("#unc-sane").onclick=flip;
  s.querySelector("#unc-sane").onkeydown=e=>{if(e.key==="Enter"||e.key===" ")flip()};
 }
 /* 7-minute-off clock */
 function clock(){const c=document.getElementById("unc-clock");if(!c)return;if(!U.on("clock")){c.textContent="";return}
  const d=new Date(Date.now()+7*60000);c.textContent="🕐 factory time "+hhmm(d)+" (local time is probably this)"}
 setInterval(clock,20000);

 /* ---- bars on first page of session ---- */
 function bars(){
  if(U.sane())return;const msgs=[];
  const h=new Date().getHours();
  if(U.on("night")&&(FORCE||h<5))msgs.push(`It's ${hhmm(new Date())} where you are. We're still here.`);
  if(U.on("welcome")&&(FORCE||(V>=3&&Math.random()<.5))){
   const days=Math.floor(gap/864e5);
   msgs.push(FORCE||days<1?U.pick(["Welcome back. We kept your seat warm. It's still warm.","Welcome back. Take your time. We have all of it."]):`Welcome back. It's been ${days} day${days>1?"s":""}. We counted.`)}
  msgs.slice(0,FORCE?2:1).reverse().forEach(m=>document.querySelector("header").insertAdjacentElement("afterend",dismissable(mk(m,"unc-bar unc-x"))));
 }

 /* ---- spinner: slightly longer each visit ---- */
 function spinner(){
  if(!U.on("spinner")||V<2)return;const ms=Math.min(2600,500+V*190);
  const c=mk(`${RM?"⏳":"<span style='display:inline-block;animation:uncd 1s infinite'>⏳</span>"} loading bullshit… visit ${V}: ${(ms/1000).toFixed(1)} s`,"unc-chip unc-x");document.body.appendChild(c);
  setTimeout(()=>{c.textContent="✔ loaded (eventually)";setTimeout(()=>{c.style.opacity=0;setTimeout(()=>c.remove(),1100)},1400)},ms);
 }

 /* ---- scroll speed noticed ---- */
 let lastY=scrollY,lastT=performance.now(),lastNote=0;
 addEventListener("scroll",()=>{
  if(!U.on("scrollSpeed"))return;const t=performance.now(),dy=Math.abs(scrollY-lastY),dt=t-lastT;
  if(dt>0&&dy>180){const v=dy/dt;
   if(v>3&&Date.now()-lastNote>120000&&(FORCE||Math.random()<.3)){
    const e=document.elementFromPoint(innerWidth/2,innerHeight/2);const p=e&&e.closest&&e.closest(".post");const h=p&&p.querySelector("h2.t");
    if(h){lastNote=Date.now();const ti=h.firstChild?(h.firstChild.textContent||h.textContent):h.textContent;toast(`You scrolled past “${ti.slice(0,48)}” in ${(dt/1000).toFixed(1)} s. It noticed.`,3200)}}
  }
  lastY=scrollY;lastT=t},{passive:true});

 /* ---- tab blur: things change while you're gone ---- */
 let hiddenAt=0;
 function swapWord(txt){const w=txt.split(" ");const idx=w.map((x,i)=>x.length>=4&&/^[a-z]+$/i.test(x)?i:-1).filter(i=>i>=0);if(!idx.length)return txt;
  const i=idx[Math.floor(Math.random()*idx.length)],s=w[i].split("");const k=1+Math.floor(Math.random()*(s.length-2));[s[k],s[k+1]]=[s[k+1],s[k]];w[i]=s.join("");return w.join(" ")}
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){hiddenAt=Date.now();return}
  const away=Date.now()-hiddenAt;
  if(!hiddenAt||!U.P("blurSwap",.55)||(away<4000&&!FORCE))return;
  const hs=[...document.querySelectorAll("#app h2.t")];if(!hs.length)return;
  const h=hs[Math.floor(Math.random()*Math.min(hs.length,6))];
  const a=h.querySelector("a")||h;const tn=[...a.childNodes].find(n=>n.nodeType===3&&n.textContent.trim().length>8);
  if(tn)tn.textContent=swapWord(tn.textContent);
  const n=document.querySelector("#app .post .votes .n");if(n&&/^\d+$/.test(n.textContent))n.textContent=String(+n.textContent+(Math.random()<.5?-1:1));
 });

 /* ---- upvote quietly returned ---- */
 document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("#app .post .votes .up");if(!b||!U.P("upvoteBack",.2))return;
  const n=b.parentElement.querySelector(".n");const before=n.textContent;
  setTimeout(()=>{if(!b.classList.contains("on"))return;setTimeout(()=>{if(U.sane())return;if(b.classList.contains("on")){n.textContent=before}},3500)},50);
 },true);

 /* ---- cursor shadow lag + runaway button ---- */
 let dot=null,raf=0,mx=0,my=0,dx=0,dy=0,cursorOn=false,runN=0,runCool=0;
 function stopCursor(){cursorOn=false;if(dot){dot.remove();dot=null}cancelAnimationFrame(raf);const pb=document.getElementById("postbtn");if(pb)pb.style.transform=""}
 function startCursor(){
  if(!FINE||RM||cursorOn||!U.P("cursor",.25))return;cursorOn=true;dot=mk("","unc-dot unc-x");document.body.appendChild(dot);
  const loop=()=>{if(!dot)return;dx+=(mx-dx)*.08;dy+=(my-dy)*.08;dot.style.transform=`translate(${dx}px,${dy}px)`;
   if(Math.abs(mx-dx)>.3||Math.abs(my-dy)>.3)raf=requestAnimationFrame(loop);else raf=0};
  addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;if(dot&&!raf)raf=requestAnimationFrame(loop)},{passive:true});
  if(FORCE){mx=innerWidth/2+90;my=140;dx=mx-60;dy=my+30;dot.style.transform=`translate(${dx}px,${dy}px)`}
 }
 addEventListener("pointermove",e=>{
  if(!U.on("runaway")||RM||!FINE)return;const pb=document.getElementById("postbtn");if(!pb)return;
  const r=pb.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,d=Math.hypot(e.clientX-cx,e.clientY-cy);
  if(d<70&&Date.now()>runCool&&runN<3){runCool=Date.now()+4000;runN++;const ang=Math.atan2(cy-e.clientY,cx-e.clientX);pb.style.transform=`translate(${(Math.cos(ang)*runN).toFixed(1)}px,${(Math.sin(ang)*runN).toFixed(1)}px)`}
 },{passive:true});

 /* ---- eyes at the screen edge ---- */
 function eyes(delay){
  if(RM||!U.P("eyes",.14))return;
  setTimeout(()=>{if(!U.on("eyes"))return;
   const side=Math.random()<.5;const e=mk(`<div class="e"><div class="p"></div></div><div class="e"><div class="p"></div></div>`,"unc-eyes unc-x");
   e.style.bottom=(20+Math.random()*50)+"%";e.style[side?"left":"right"]="-6px";e.title="a raccoon mod (click to dismiss)";e.style.cursor="pointer";
   document.body.appendChild(e);
   const look=(x,y)=>e.querySelectorAll(".e").forEach(eye=>{const r=eye.getBoundingClientRect(),a=Math.atan2(y-(r.top+11),x-(r.left+11));eye.firstChild.style.transform=`translate(${Math.cos(a)*5}px,${Math.sin(a)*5}px)`});
   const mv=ev=>look(ev.clientX,ev.clientY);addEventListener("pointermove",mv,{passive:true});look(innerWidth/2,innerHeight/2);
   const gone=()=>{removeEventListener("pointermove",mv);e.remove()};e.onclick=gone;setTimeout(gone,FORCE?60000:8000);
  },FORCE?1500:delay);
 }

 /* ---- search: autocomplete 5% off + give up ---- */
 function searchHook(){
  const q=document.getElementById("q");if(!q||q._unc)return;q._unc=1;
  const sug=document.createElement("div");sug.className="unc-sug unc-x";sug.style.display="none";document.body.appendChild(sug);
  q.addEventListener("input",()=>{
   const v=q.value;sug.style.display="none";if(v.length<4||!U.P("ghost",.3))return;
   const s=v.split("");const k=1+Math.floor(Math.random()*(s.length-2));s[k]=s[k]==="e"?"a":s[k]==="a"?"e":String.fromCharCode(s[k].charCodeAt(0)+1);const alt=s.join("");
   const r=q.getBoundingClientRect();sug.style.left=r.left+"px";sug.style.top=(r.bottom+4)+"px";sug.textContent="🔎 "+alt;sug.style.display="block";
   sug.onclick=()=>{q.value=alt;sug.style.display="none";q.focus()};setTimeout(()=>sug.style.display="none",5000)});
  q.addEventListener("blur",()=>setTimeout(()=>sug.style.display="none",300));
 }
 /* ---- comment box: sentence finisher, mod typing, factory proof ---- */
 const FIN=["and honestly that's what the PRD said too.","which is why we can't have nice things.","and then the raccoon stopped replying.","(you were going to say “banana”).","anyway, you know how this ends.","and that's how the sample became golden.","— sorry, were you still typing?"];
 function commentHook(){
  const cin=document.getElementById("cin");if(!cin||cin._unc)return;cin._unc=1;
  const box=cin.closest(".cbox");let t=0,ghost=null;
  cin.addEventListener("input",()=>{
   if(ghost){ghost.remove();ghost=null}clearTimeout(t);
   if(cin.value.length<14||!U.P("ghost",.35))return;
   t=setTimeout(()=>{if(!U.on("ghost")||!document.body.contains(cin))return;
    ghost=mk(`✍️ …${esc(U.pick(FIN))} <span style="opacity:.6">(tap to accept)</span>`,"unc-ghost unc-x");
    ghost.onclick=()=>{cin.value=cin.value.replace(/\s*$/," ")+ghost.textContent.replace(/^✍️ …/,"").replace(/\(tap to accept\)\s*$/,"").trim();ghost.remove();ghost=null;cin.focus()};
    box.appendChild(ghost);setTimeout(()=>{if(ghost){ghost.remove();ghost=null}},9000)},FORCE?400:1200)});
  if(U.P("typing",.35)){setTimeout(()=>{if(!document.body.contains(box)||!U.on("typing"))return;
   const d=mk(`🦝 u/raccoon_mod_${1+Math.floor(Math.random()*3)} is typing<i>.</i><i>.</i><i>.</i>`,"unc-type unc-x");box.appendChild(d);
   setTimeout(()=>{if(document.body.contains(d))d.textContent="u/raccoon_mod stopped typing."},FORCE?9000:14000);setTimeout(()=>d.remove(),FORCE?30000:26000)},FORCE?1200:3500)}
  const send=document.getElementById("csend");
  if(send)send.addEventListener("click",()=>{
   if(!cin.value.trim()&&!FORCE)return;
   if(!U.P("factoryProof",.3))return;
   setTimeout(()=>{if(box.querySelector(".unc-proof"))return;
    const d=note(`🤖? Quick verification. <b>Prove you are a factory.</b><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost" data-a="y">I am a factory</button><button class="btn ghost" data-a="n">I am not a factory</button><button class="btn ghost" data-a="s">skip</button></div>`,"unc-proof");
    d.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;toast(a==="y"?"Verified. Capacity: 0 units/month.":a==="n"?"That's exactly what a factory would say.":"Noted. Everything is noted.");d.remove()});
    box.insertAdjacentElement("afterend",d)},500)});
 }

 /* ---- post page effects ---- */
 let postSince=0,postTitle="",postSinceId=null;
 function postPage(id){
  postSince=Date.now();postSinceId=id;
  reads[id]=(reads[id]||0)+1;LS.set("unc_reads",reads);const n=reads[id];
  const pc=document.getElementById("pc");if(!pc)return;
  const h=pc.querySelector("h2.t");postTitle=h?h.textContent:"";
  LS.set("unc_lastpost",{t:postTitle,at:Date.now()});
  const lead=document.createDocumentFragment();
  if(n>=2&&U.P("readBefore",.7)||(FORCE&&U.on("readBefore"))){pc.insertAdjacentElement("beforebegin",note(`👁️ You've read this post before. <b>${FORCE?Math.max(n-1,4):n-1} time${n-1===1?"":"s"}.</b>`))}
  if(U.P("archived",.2))pc.insertAdjacentElement("beforebegin",note(`🗄️ This thread was archived in <b>2031</b>. Comments are closed in 2031. (You can still comment. It's fine. Probably.)`));
  /* doppelgänger */
  if(U.P("doppel",.3)){setTimeout(()=>{
   const cl=document.getElementById("cl");if(!cl||!U.on("doppel")||postId()!==id)return;
   const ls=LS.get("unc_lastsub",null),me=myName();
   const lines=[ls?`i was just in r/${ls}. you were too.`:"i was just here. you were too.",`that's ${n>1?"the "+(n>2?n+"th":"second")+" time":"the first time"} you read this. i counted too.`,`i read this at ${hhmm(new Date())}. same chair.`,"you're going to scroll down now."];
   const d=document.createElement("div");d.className="c unc-x";
   d.innerHTML=`<div class="who"><a href="#/u/${encodeURIComponent(twin(me))}">${esc(twin(me))}</a> · 1 point · just now</div><div class="ctxt">${esc(U.pick(lines))}</div>`;cl.insertBefore(d,cl.firstChild)},FORCE?1500:5000+Math.random()*7000)}
  postB(id,n);
 }
 function leavePost(){
  if(!postSince)return;const s=Math.round((Date.now()-postSince)/1000);postSince=0;postSinceId=null;
  if(U.on("readTime")&&(s<6||FORCE)&&(FORCE||Math.random()<.5))chipMsg(`You read that in ${Math.max(1,s)} second${s===1?"":"s"}. Estimated reading time: 4 min. We believe you.`);
 }

 /* ---- page decorators (wrapping existing views) ---- */
 const wrap=(name,fn)=>{try{const old=window[name];if(typeof old!=="function")return;window[name]=function(){const r=old.apply(this,arguments);try{fn.apply(this,arguments)}catch(e){console.warn("uncanny",name,e)}return r}}catch(e){}};
 const prep=html=>{app.insertAdjacentElement("afterbegin",note(html))};
 const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

 wrap("view404",()=>{
  if(!U.P("four04",.9))return;const raw=decodeURIComponent((curHash()||"").replace(/^#/,""))||"/";
  prep(`🚪 You were going to <code>${esc(raw.slice(0,60))}</code>. We know. It was there yesterday.${Math.random()<.5||FORCE?` <a href="#/backrooms">There is another door.</a>`:""}`)});
 wrap("viewCanteen",()=>{
  if(!U.P("canteen",.9))return;const lv=LS.get("unc_canteen",0);LS.set("unc_canteen",Date.now());
  const d=lv?DAYS[new Date(lv).getDay()]:null;
  prep(d?`🧓 Auntie looks up. “Same as last time?” <i>You came on a ${d}. You always arrive hungry.</i>`:`🧓 Auntie looks up. “You're new. I already know your order.”`)});
 wrap("viewHoroscope",()=>{
  if(!U.P("horoscope",.9))return;const ent=Object.entries(subs).sort((a,b)=>b[1]-a[1])[0];const lp=LS.get("unc_lastpost",null);
  const parts=[];
  parts.push(ent?`Today you will open <b>r/${esc(ent[0])}</b> again. You have opened it ${ent[1]} time${ent[1]>1?"s":""}.`:`Today you will open the first sub that makes you feel nothing.`);
  if(lp&&lp.t)parts.push(`Avoid re-reading “${esc(lp.t.slice(0,44))}”. You read it at ${hhmm(new Date(lp.at))}.`);
  parts.push(`Lucky time: ${hhmm(new Date(Date.now()+7*60000))}. (Not ours. Yours, plus seven minutes.)`);
  prep(`🔮 <b>Your reading is oddly specific today.</b><br>${parts.join(" ")}`)});
 wrap("viewFactory",()=>{
  if(!U.P("factory",.9))return;const lv=LS.get("unc_fac",0);LS.set("unc_fac",Date.now());
  const days=lv?Math.floor((Date.now()-lv)/864e5):0;
  prep(lv?(days>=1||FORCE?`🏭 It's been ${FORCE&&days<1?3:days} day${(FORCE&&days<1?3:days)>1?"s":""}. The machines were quiet. <b>One of them said your name.</b>`:`🏭 You were just here. It didn't notice. It noticed.`):`🏭 It already knows your name. It's practising the pronunciation.`)});
 wrap("viewSearch",q=>{
  if(!U.P("didYouMean",.5))return;const h=app.querySelector("h1");if(!h)return;
  const d=mk(`Did you mean: <a href="#/" id="unc-gu"><b>give up?</b></a>`,"meta unc-x");d.style.cssText="margin:4px 0;font-size:14px";h.insertAdjacentElement("afterend",d);
  const a=d.querySelector("#unc-gu");a.onclick=()=>toast("Good choice.")});
 wrap("viewGolden",()=>{
  if(!U.P("golden",.9))return;
  const d=mk(`<div class="pcard unc-sw"><h2>🔬 Colour check: spec vs photo</h2><div class="meta">Spec <b>#FFD700</b> <span style="background:#FFD700"></span> &nbsp; Photo <b>#FDD400</b> <span style="background:#FDD400"></span> &nbsp;Δ = 2 %. Within tolerance. <i>Probably.</i></div>
  <h3 style="margin:10px 0 4px">BOM (as written)</h3><table class="unc-table"><tr><th>#</th><th>Item</th><th>Qty</th><th>Written by</th></tr>
  <tr><td>1</td><td>Golden sample housing</td><td>1</td><td>you</td></tr><tr><td>2</td><td>Sparkle (tiny)</td><td>1</td><td>you</td></tr><tr><td>3</td><td>Tiny crown (decorative)</td><td>1</td><td>you</td></tr>
  <tr><td>4</td><td>R47 — <i>something you'll notice later</i></td><td>1</td><td><b>not you</b></td></tr><tr><td>5</td><td>Warranty (void)</td><td>1</td><td>you</td></tr></table></div>`,"unc-x");
  app.appendChild(d)});

 /* ---- routes: backrooms + r/0members ---- */
 function backrooms(){
  trophy("unc_back");document.title="Level 3 AM · bunchofbullshit";
  const cell="▯ stall 3-14   ▯ stall 3-14   ▯ stall 3-14   ▯ stall 3-14   ▯ stall 3-14   ▯ stall 3-14";
  app.innerHTML=`<div class="pcard unc-c"><h1 style="margin:0 0 6px">🏭 Level 3 AM — Factory (empty)</h1>
  <div>The lights are on. Nobody is here. The line is running anyway. It makes no sound. <span id="unc-t">03:07</span> — the clock hasn't moved.</div>
  <div class="meta" style="color:#8f8a60">0 people here. 0 units/hour. 100 % yield.</div>
  <div id="unc-rows" class="unc-corr" style="margin:12px 0"></div>
  <div style="margin-top:10px"><button class="btn ghost" id="unc-door">🚪 OPEN</button> <span class="meta">(the sign says OPEN. It's not.)</span> · <a href="#/backrooms/stalls">🚶 stall corridor →</a></div>
  <div style="margin-top:10px"><a href="#/r0">r/0members</a> · <a href="#/" id="unc-exit">exit</a></div></div>`;
  const rows=$("#unc-rows");let n=0;const add=k=>{for(let i=0;i<k&&n<500;i++,n++)rows.textContent+=cell+"\n"};add(26);
  const more=()=>{if(!document.getElementById("unc-rows")){removeEventListener("scroll",more);return}if(innerHeight+scrollY>document.body.scrollHeight-300)add(10)};addEventListener("scroll",more,{passive:true});
  $("#unc-door").onclick=()=>toast("It's not open. The sign is wrong. The sign is always wrong.");
  $("#unc-exit").onclick=()=>toast("You can leave. You've been here longer than you think.");
  setSide("")}
 const R0L=["hello?","anyone","is this the right room","who is online (4,812)","i can see you're typing","please don't leave","hello? hello?","this sub has 0 members and I'm one of them","did you also come in through the 404","we were here before the site","shift change in 3 minutes (it's been 3 minutes)","is it 03:07 for you too"];
  function r0(){
  trophy("unc_r0");document.title="r/0members · bunchofbullshit";
  app.innerHTML=`<div class="pcard"><h1>👻 r/0members</h1><div class="meta"><b>0</b> members · <b>4,812</b> online · created before the site existed</div></div><div id="unc-r0"></div>`;
  const box=$("#unc-r0");let n=0;
  const add=()=>{const p=mk(`<div class="votes"><div class="n">${Math.floor(Math.random()*3)}</div></div><div class="body"><div class="meta">Posted by <a href="#/u/${encodeURIComponent("nobody_"+(1000+Math.floor(Math.random()*8999)))}">u/nobody_${1000+Math.floor(Math.random()*8999)}</a> just now</div><h2 class="t">${esc(U.pick(R0L))}</h2></div>`,"post");box.insertBefore(p,box.firstChild)};
  for(let i=0;i<4;i++)add();
  const iv=setInterval(()=>{if(!document.getElementById("unc-r0")||++n>30){clearInterval(iv);if(document.getElementById("unc-r0")&&n>30)box.insertBefore(mk(`<div class="body meta">…they stopped. all 4,812 of them. at once.</div>`,"post"),box.firstChild);return}add()},FORCE?900:3500);
  setSide("")}
 try{const oldR=window.r12Route;window.r12Route=function(k,seg){if(k==="backrooms"){if(seg&&seg[1]==="stalls")stalls();else backrooms();return true}if(k==="r0"){r0();return true}return typeof oldR==="function"?oldR(k,seg):false}}catch(e){}

 /* ---- helper bubble (apologises too much) ---- */
 const SORRY=["Hi! I'm Helper. Sorry. I'm here to help. Sorry.","Sorry, did I interrupt you? I'm sorry for asking.","I noticed you looked at the screen. Sorry. Do you need anything? Sorry.","Sorry for apologising. Sorry for saying sorry about sorry.","I could help. Or I could stay quiet. I'm sorry I can't decide."];
 function helper(delay){
  if(!U.P("helper",.22))return;
  setTimeout(()=>{if(!U.on("helper")||document.querySelector(".unc-helper"))return;
   const h=dismissable(mk(`🤖 <b>Helper</b><div class="hmsg">${esc(SORRY[0])}</div>`,"unc-helper unc-x"));document.body.appendChild(h);
   let i=0;const iv=setInterval(()=>{if(!document.body.contains(h)){clearInterval(iv);return}i++;if(i>=SORRY.length){clearInterval(iv);return}h.querySelector(".hmsg").textContent=SORRY[i]},FORCE?3500:7000)},FORCE?2200:delay)}

 /* =====================================================================
    BATCH B (round 14). Same rules: rare, dismissable, Sanity-mode aware, no motion.
    ===================================================================== */
 Object.assign(U.flags,{viewing:1,readTime:1,echo:1,tickerSelf:1,blurComment:1,footCount:1,titleBlur:1,selfPost:1,modsQuirk:1,dave:1,typo:1,frozen:1,logoTilt:1,emojiBig:1,hgLast:1,usual:1,boss:1,stalls:1,lost:1,draft:1,goldenNote:1,arcDefects:1,crumb:1,modTomorrow:1,faster:1,chatPast:1});
 const hash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
 const dayKey=()=>typeof todayKey==="function"?todayKey():new Date().toISOString().slice(0,10);
 function waitFor(fn,cb,tries){tries=tries===undefined?24:tries;const r=fn();if(r){cb(r);return}if(tries>0)setTimeout(()=>waitFor(fn,cb,tries-1),150)}
 function chipMsg(t,ms){const c=mk(esc(t),"unc-chip unc-x unc-wrapchip");c.style.cursor="pointer";c.title="click to dismiss";c.onclick=()=>c.remove();document.body.appendChild(c);
  setTimeout(()=>{c.style.opacity=0;setTimeout(()=>c.remove(),1100)},ms||5200)}
 function fakeComment(who,text,o){o=o||{};const d=document.createElement("div");d.className="c unc-x";
  const pts=o.pts===undefined?1:o.pts;
  d.innerHTML=`<div class="who"><a href="#/u/${encodeURIComponent(who)}">${esc(who)}</a>${o.bot?` <span class="stamp">bot?</span>`:""} · ${pts} point${pts===1?"":"s"} · ${o.ago||"just now"}</div><div class="ctxt">${esc(text)}</div><div class="kids"></div>`;return d}
 function putComment(d,where){const cl=document.getElementById("cl");if(!cl)return false;
  if(where==="top")cl.insertBefore(d,cl.firstChild);
  else if(where==="mid"&&cl.children.length>2){const k=2+Math.floor(Math.random()*Math.min(4,cl.children.length-2));cl.insertBefore(d,cl.children[k]||null)}
  else cl.appendChild(d);return true}

 /* ---- extra css ---- */
 const cssB=document.createElement("style");cssB.textContent=`
 .unc-wrapchip{max-width:min(320px,calc(100vw - 20px));line-height:1.35}
 body.unc-tilt:not(.unc-off) #logo{transform:rotate(.4deg)}
 .unc-big{display:inline-block;transform:scale(1.02);transform-origin:left center}
 body.unc-off .unc-big{transform:none}
 body.unc-off .unc-hasq .unc-o{display:inline!important}
 .unc-hasq .unc-o{display:none}
 .unc-view{font-size:12px;color:var(--mute);margin:-4px 0 8px 4px}
 .unc-self .hide{cursor:pointer;margin-left:10px;color:var(--mute);font-size:12px}
 .unc-draft{font-size:12px;color:var(--mute);font-style:italic;margin-top:4px;cursor:pointer}
 .unc-bot b{font-weight:600}
 @media (max-width:640px){
  .unc-helper{right:8px;left:8px;max-width:none;bottom:8px}
  .unc-chip{left:8px;right:8px;bottom:8px;max-width:none;text-align:center}
  .unc-bar{font-size:12px;padding:6px 32px 6px 8px}
 }`;document.head.appendChild(cssB);

 /* ---- visit counters / small global things (59, 20, 8) ---- */
 const t0=Date.now();
 function logoTilt(){if(V>=3&&U.on("logoTilt"))document.body.classList.add("unc-tilt")}
 function footCount(){
  if(!U.on("footCount"))return;const f=document.querySelector("footer");if(!f||document.getElementById("unc-count"))return;
  const base=(typeof SUBLIST!=="undefined"&&SUBLIST.length)||107;let n=Math.max(100,base-(V-1));
  const s=mk(`${n} communities`,"unc-x");s.id="unc-count";s.style.cssText="margin-top:4px;font-size:11px;color:var(--mute)";f.appendChild(s);
  setTimeout(()=>{if(U.on("footCount")&&document.body.contains(s)&&n>100){n--;s.textContent=n+" communities"}},FORCE?5000:90000);
 }
 function tickerSelf(){
  const tk=document.getElementById("ticker");if(!tk||!U.on("tickerSelf"))return;
  setTimeout(()=>{if(!U.on("tickerSelf")||document.getElementById("unc-tk"))return;
   const m=Math.max(10,Math.round((Date.now()-t0)/60000));
   const s=mk("     ·     🐂 visitor has been here "+(FORCE?12:m)+" minutes. no pressure.","unc-x");s.id="unc-tk";s.style.display="inline";tk.appendChild(s)},FORCE?4000:10*60000);
 }

 /* ---- tab title (24) + blur comment (18) ---- */
 let titleSaved=null;
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
   if(U.P("titleBlur",.5)){titleSaved=document.title;document.title="are you still there?"}else titleSaved=null;return}
  const away=hiddenAt?Math.round((Date.now()-hiddenAt)/1000):0;
  if(titleSaved!==null){const keep=titleSaved;titleSaved=null;
   if(document.title==="are you still there?"){document.title=U.sane()?keep:`welcome back (it was ${away} s)`;const mine=document.title;
    setTimeout(()=>{if(document.title===mine||document.title==="are you still there?")document.title=keep},6000)}}
  const pid=postId();
  if(pid&&document.getElementById("cl")&&(away>=5||(FORCE&&away>=0))&&U.P("blurComment",.5)){
   putComment(fakeComment(twin(myName()),"hi again"),"top")}
 });

 /* ---- post page, batch B ---- */
 function postB(id,n){
  const same=()=>postId()===id&&U.on();
  /* 97 breadcrumb */
  if(U.P("crumb",.4)){const cr=document.querySelector("#app .crumb");if(cr&&!cr.querySelector(".unc-crumb"))cr.insertAdjacentHTML("beforeend",`<span class="unc-crumb unc-x"> › this page</span>`)}
  /* 2 viewing count */
  if(U.P("viewing",.4)){const pc=document.getElementById("pc");
   if(pc){const v=mk(`👁 <b>1 person</b> is viewing this (you)`,"unc-view unc-x");pc.insertAdjacentElement("afterend",v);
    setTimeout(()=>{if(same()&&document.body.contains(v))v.innerHTML="👁 <b>2 people</b> are viewing this"},FORCE?4000:20000)}}
  /* 4 echo (2nd+ visit) */
  if(V>=2&&U.P("echo",.2)){setTimeout(()=>{if(!same())return;const ls=LS.get("unc_lastsub",null);
   putComment(fakeComment("nobody_in_particular",ls?`saw you in r/${ls} earlier. nice.`:"saw you earlier. nice.",{bot:1,pts:0}),"bottom")},FORCE?2500:8000+Math.random()*6000)}
  /* 42 Dave */
  if(U.P("dave",.15)){setTimeout(()=>{if(!same())return;
   putComment(fakeComment("Dave_4821","As a fellow organic being, I also enjoy reading posts with my eyes. Please continue.",{pts:14,ago:"2 hours"}),"mid")},FORCE?3200:9000+Math.random()*8000)}
  /* 43 typo trail */
  if(U.P("typo",.15)){setTimeout(()=>{if(!same())return;
   const a=fakeComment("helpful_bot_7","this is teh answer",{bot:1,pts:3,ago:"3 min"});let k=a.querySelector(".kids");
   ["*the","*teh","*the"].forEach((t,i)=>{const c=fakeComment("helpful_bot_7",t,{bot:1,pts:1,ago:(2-Math.min(i,1))+" min"});k.appendChild(c);k=c.querySelector(".kids")});
   putComment(a,"mid")},FORCE?3600:11000+Math.random()*8000)}
  /* 99 faster than 94% */
  if(U.P("faster",.2)){setTimeout(()=>{if(!same())return;
   putComment(fakeComment("reading_speed_bot","you're reading this faster than 94% of readers.",{bot:1,pts:2,ago:"1 min"}),"bottom")},FORCE?4200:10000+Math.random()*8000)}
 }

 /* ---- feed, batch B (29, 52, 60) ---- */
 function feedB(){
  const feed=document.getElementById("feed");if(!feed)return;
  const posts=[...feed.querySelectorAll(".post:not(.ad)")];if(posts.length<3)return;
  /* 52 frozen age */
  if(U.P("frozen",.9)){const ix=hash(dayKey()+"|frozen")%Math.min(8,posts.length);const m=posts[ix].querySelector(".body > .meta");
   if(m){const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(/(just now|\d+ \w+) ago/.test(t.textContent)&&!/from now/.test(t.textContent)){t.textContent=t.textContent.replace(/(just now|\d+ \w+) ago/,"4 minutes ago");break}}}}
  /* 60 one emoji 2% larger */
  if(U.P("emojiBig",.9)){const sl=[...feed.querySelectorAll(".post:not(.ad) a.sl")].slice(0,12);
   if(sl.length){const a=sl[hash(dayKey()+"|emoji")%sl.length];const txt=a.textContent;const sp=txt.indexOf(" ");
    if(sp>0&&!a.querySelector(".unc-big")){a.textContent="";const s=document.createElement("span");s.className="unc-big";s.textContent=txt.slice(0,sp);a.appendChild(s);a.appendChild(document.createTextNode(txt.slice(sp)))}}}
  /* 29 post by your twin */
  if(U.P("selfPost",.2)&&!feed.querySelector(".unc-self")){
   const q=(LS.get("unc_lastq","")||"").trim().slice(0,60),title=q||"i found the same thing you did",me=twin(myName());
   const sb=(typeof SUBLIST!=="undefined"&&SUBLIST.length)?SUBLIST[hash(dayKey()+me)%SUBLIST.length]:"all";const e=(typeof SUBS!=="undefined"&&SUBS[sb]&&SUBS[sb].e)||"🐂";
   const p=mk(`<div class="votes"><div class="n">1</div></div><div class="body"><div class="meta"><a class="sl" href="#/r/${esc(sb)}">${e} r/${esc(sb)}</a> · Posted by <a href="#/u/${encodeURIComponent(me)}">u/${esc(me)}</a> just now</div>
    <h2 class="t"><a href="#/search?q=${encodeURIComponent(title)}">${esc(title)}</a></h2><div class="acts"><span class="meta">💬 0 comments</span><span class="hide" role="button" tabindex="0">✕ hide</span></div></div>`,"post unc-x unc-self");
   p.querySelector(".hide").onclick=()=>p.remove();
   const ref=posts[Math.min(2,posts.length-1)];ref.insertAdjacentElement("afterend",p)}
 }

 /* ---- wraps: sidebar mods (30), canteen (72), haggle (71,73), golden (91), arcade (92), modlog (98) ---- */
 let modQ=null;
 function modsQuirk(){
  if(modQ===null)modQ=U.P("modsQuirk",.5);if(!modQ||!U.on("modsQuirk"))return;
  const box=[...side.querySelectorAll(".box")].find(b=>{const h=b.querySelector("h3");return h&&/Moderators/.test(h.textContent)});
  if(!box||box.classList.contains("unc-hasq"))return;const ul=box.querySelector("ul"),mt=box.querySelector(".meta");if(!ul||!mt)return;
  box.classList.add("unc-hasq");mt.classList.add("unc-o");
  const li=document.createElement("li");li.className="unc-x";li.innerHTML=`<a href="${lu("raccoon_mod_4")}">🦝 u/raccoon_mod_4</a> <span class="meta">(listed)</span>`;ul.appendChild(li);
  const q=document.createElement("span");q.className="meta unc-x";q.textContent="3 mods · 4 listed";mt.insertAdjacentElement("afterend",q)}
 wrap("setSide",modsQuirk);
 wrap("viewCanteen",()=>{
  if(!U.P("usual",.9))return;const g=app.querySelector(".cn-grid");if(!g)return;const mah=1100+hash(myName()+"|usual")%2900;
  g.insertAdjacentElement("afterend",mk(`<div class="meta"><b>Not on the menu</b></div><h2 class="cn-dish">🍚 The usual</h2><div class="meta">⚡ ${mah.toLocaleString("en")} mAh · queue 0 min · 1 person</div><div class="meta" style="margin-top:6px">Auntie made it already. You didn't order it. It's the same as last time.</div>`,"pcard cn-card unc-x"))});
 /* haggle: 73 first visit line + 71 last number */
 wrap("viewHaggle",()=>{
  const seen=LS.get("unc_hgseen",0);if(!seen){LS.set("unc_hgseen",1)}
  if((FORCE||!seen)&&U.P("boss",.9))prep(`🧔 <b>Boss Wang:</b> “Good to see you again.” <i>(You have never been here.)</i>`)});
 const hgLine=()=>{
  if(!U.P("hgLast",.9))return;const mb=document.querySelectorAll("#hgl .mb");if(mb.length!==1||mb[0].querySelector(".unc-x"))return;
  const l=LS.get("unc_hglast",null);const s=document.createElement("span");s.className="unc-x";
  s.textContent=l?` Last time you said $${(+l.p).toFixed(2)}, ${(+l.q).toLocaleString("en")} pieces. Same as last time?`:" Same as last time?";mb[0].appendChild(s)};
 try{const oldW=window.haggleWire;if(typeof oldW==="function")window.haggleWire=function(){
  const S0=LS.get("bhaggle",null);if(S0&&S0.turns>0)LS.set("unc_hglast",{p:S0.price,q:S0.qty});
  const r=oldW.apply(this,arguments);try{hgLine()}catch(e){}return r}}catch(e){}
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#hgre");if(!b)return;
  const S0=LS.get("bhaggle",null);if(S0&&S0.turns>0)LS.set("unc_hglast",{p:S0.price,q:S0.qty});setTimeout(()=>{try{hgLine()}catch(x){}},60)},true);
 wrap("viewGolden",()=>{if(!U.P("goldenNote",.9))return;app.appendChild(mk(`¹ dimension C is 0.2 mm off. we didn't say which.`,"meta unc-x"))});
 wrap("viewArcade",()=>{
  if(!U.P("arcDefects",.9))return;const rat=app.querySelector(".arc-rat");if(!rat||typeof ARC==="undefined")return;
  const n=ARC.played().length;rat.insertAdjacentElement("afterend",mk(`🔧 defects: ${n+1} <span style="opacity:.6">(you found ${n})</span>`,"arc-note unc-x"))});
 wrap("viewModlog",()=>{
  if(!U.P("modTomorrow",.6))return;const mt=document.getElementById("mt");if(!mt||!mt.rows.length)return;
  const tr=document.createElement("tr");tr.className="unc-x";tr.innerHTML=`<td>tomorrow</td><td><a href="${lu("raccoon_mod_3")}">u/raccoon_mod_3</a></td><td>removed comment <a href="${lu("you")}">u/you</a></td><td>(not yet)</td>`;
  mt.rows[0].insertAdjacentElement("afterend",tr)});
 wrap("viewSearch",q=>{if(q&&String(q).trim())LS.set("unc_lastq",String(q).slice(0,60))});

 /* ---- chat bots (100) ---- */
 let prevRoute="";
 function pastPage(h){
  if(!h||h==="#"||h==="#/")return "the front page";
  let m=h.match(/^#\/r\/([^/?]+)/);if(m)return "r/"+decodeURIComponent(m[1]);
  if(/^#\/p\//.test(h)){const lp=LS.get("unc_lastpost",null);return lp&&lp.t?"“"+lp.t.slice(0,40)+"”":"a post"}
  m=h.match(/^#\/([a-z0-9_-]+)/i);return m?m[1]:"somewhere"}
 wrap("viewChat",()=>{
  let armed=false;try{armed=!sessionStorage.getItem("unc_chat")&&U.P("chatPast",.7)}catch(e){}
  const c=document.getElementById("chat");if(!armed||!c)return;
  const ob=new MutationObserver(()=>{
   if(!armed||!document.body.contains(c)){ob.disconnect();return}
   const L=chatLog[chatBot];if(!L||L.length<3)return;const last=L[L.length-1];
   if(last[0]==="bot"&&L[L.length-2][0]==="me"&&!/^\(you were/.test(last[1])){armed=false;ob.disconnect();try{sessionStorage.setItem("unc_chat","1")}catch(e){}
    const pg=!prevRoute||/^#\/chat/.test(prevRoute)?"the front page":pastPage(prevRoute);
    last[1]=`(you were on ${pg}. past tense.) `+last[1];
    const nodes=c.querySelectorAll(".msg.bot");const nd=nodes[nodes.length-1];if(nd)nd.textContent=BOTS[chatBot].e+" "+last[1]}});
  ob.observe(c,{childList:true})});

 /* ---- post modal (86) ---- */
 function modalHook(){
  const pb=document.getElementById("pb");if(!pb||pb._unc)return;pb._unc=1;let st=0,t=0,note=null;
  const clear=()=>{clearTimeout(t);t=0;st=0;if(note){note.remove();note=null}};
  pb.addEventListener("input",()=>{
   if(!pb.value.trim()){clear();return}
   if(st!==0)return;if(!U.P("draft",.5)){st=-1;return}st=1;
   t=setTimeout(()=>{if(!U.on("draft")||!pb.value.trim()){st=0;return}st=2;
    note=dismissable(mk(`🤖 I read your draft. I'm fine with it.`,"unc-draft unc-x"));note.style.position="relative";note.style.paddingRight="26px";pb.insertAdjacentElement("afterend",note)},FORCE?1200:3000)});
  ["pcancel","psubmit"].forEach(i=>{const b=document.getElementById(i);if(b)b.addEventListener("click",clear)});
 }

 /* ---- stall corridor (78) ---- */
 function stalls(){
  trophy("unc_stalls");document.title="Stall corridor · bunchofbullshit";
  app.innerHTML=`<div class="pcard unc-c"><h1 style="margin:0 0 6px">🏭 Stall corridor</h1>
  <div>The stalls look identical. They are identical. You've passed this one before. <span class="meta" style="color:#8f8a60">(60 rows. Then 60 more. It's a loop.)</span></div>
  <div id="unc-st" class="unc-corr" style="margin:12px 0"></div>
  <div><button class="btn ghost" id="unc-more">⬇ keep walking</button> <span class="meta" id="unc-sn" style="color:#8f8a60"></span></div>
  <div style="margin-top:10px"><a href="#/backrooms">← back to the empty factory</a> · <a href="#/">exit</a></div></div>`;
  const box=$("#unc-st");let rows=0,loops=0;
  const add=()=>{let s="";for(let i=0;i<60;i++)s+="▯ stall 14-B  ▯ stall 14-B  ▯ stall 14-B  ▯ stall 14-B  ▯ stall 14-B\n";box.textContent+=s;rows+=60;loops++;
   $("#unc-sn").textContent=loops>1?`lap ${loops}. same stall.`:"";if(loops>=8){$("#unc-more").disabled=true;$("#unc-sn").textContent="you've walked far enough. it's the same stall."}};
  add();$("#unc-more").onclick=add;setSide("")}

 /* ---- “just in case you got lost” (85) ---- */
 let pageAt=Date.now();
 function lostCheck(){
  const dwell=Date.now()-pageAt;pageAt=Date.now();
  let done=false;try{done=!!sessionStorage.getItem("unc_lost")}catch(e){}
  if(done||(dwell<8000&&!FORCE)||document.querySelector(".unc-helper")||!U.P("lost",.35))return;
  try{sessionStorage.setItem("unc_lost","1")}catch(e){}
  setTimeout(()=>{if(!U.on("lost")||document.querySelector(".unc-helper"))return;const h=dismissable(mk(`🤖 <b>Helper</b><div class="hmsg">Just in case you got lost.</div>`,"unc-helper unc-x"));document.body.appendChild(h);setTimeout(()=>h.remove(),FORCE?30000:9000)},700)}
 /* =================== end batch B =================== */


 /* =================== BATCH C (round 19): #13 resize, #38 idle placeholder, #25 karma hover =================== */
 Object.assign(U.flags,{resizeToast:1,idlePh:1,karmaHover:1});
 (function(){
  let rt=0,w0=innerWidth,shown=0;
  addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{
   const w=innerWidth,d=w-w0;w0=w;
   if(shown>=2||Math.abs(d)<80||!U.P("resizeToast",.5))return;shown++;
   toast(d<0?"Smaller. Cosy.":"Bigger. Lonely.")},700)});
  document.addEventListener("focusin",e=>{
   const t=e.target;if(!t||t.id!=="cin"||t._ph)return;t._ph=1;const orig=t.placeholder;
   setTimeout(()=>{if(U.on("idlePh")&&document.activeElement===t&&!t.value&&(FORCE||Math.random()<.4))t.placeholder="What are your thoughts? (We know.)"},FORCE?2500:10000);
   t.addEventListener("input",()=>{t.placeholder=orig},{once:true})});
  document.addEventListener("mouseover",e=>{
   const k=e.target&&e.target.closest&&e.target.closest("#karma");if(!k||k._kh)return;k._kh=1;
   const tm=setTimeout(()=>{if(!U.on("karmaHover"))return;const o=k.textContent;k.textContent=o.replace(/([\d,]+)/,m=>{const n=parseInt(m.replace(/,/g,""),10);return isNaN(n)?m:(n-1).toLocaleString()});
    k.addEventListener("mouseleave",()=>{k.textContent=o},{once:true})},FORCE?1500:3000);
   k.addEventListener("mouseleave",()=>{clearTimeout(tm);k._kh=0},{once:true})});
 })();
 /* =================== end batch C =================== */

 /* ---- per-page hook ---- */
 let lastRoute="";
 function onPage(){
  if(!U.on())return;const hsh=curHash();
  lostCheck();
  const pid0=postId();
  if(postSince&&postSinceId!==pid0)leavePost();
  const sub=subOf();if(sub){subs[sub]=(subs[sub]||0)+1;LS.set("unc_subs",subs);LS.set("unc_lastsub",sub)}
  const pid=postId();
  setTimeout(()=>{ if(!U.on())return;
   if(pid)waitFor(()=>document.getElementById("pc")&&document.getElementById("cl")&&postId()===pid&&document.querySelector("#pc *"),()=>postPage(pid));
   feedB();
   commentHook();searchHook();
   /* future-dated post in a feed */
   if(document.getElementById("feed")&&U.P("future",.35)){
    const metas=[...document.querySelectorAll("#feed .post:not(.ad) .body > .meta")];const m=metas[Math.floor(Math.random()*Math.min(metas.length,5))];
    if(m){const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(/\d+ (min|hours|days) ago/.test(t.textContent)){t.textContent=t.textContent.replace(/(\d+ (?:min|hours|days)) ago/,"in $1 (from now)");break}}}}
  },90);
 }
 addEventListener("hashchange",()=>{if(curHash()!==lastRoute){prevRoute=lastRoute;lastRoute=curHash();onPage()}});

 /* ---- boot ---- */
 U.boot=function(){
  footer();modsQuirk();footCount();logoTilt();tickerSelf();modalHook();clock();lastRoute=curHash();
  bars();spinner();startCursor();eyes(15000+Math.random()*30000);helper(20000+Math.random()*30000);
  if(/^#\/(backrooms|r0|canteen|horoscope|myfactory|golden|search|modlog|haggle|chat|arcade)/.test(curHash())||/never in the PRD/.test(app.textContent))route();
  onPage();
 };
 return U})();
UNC.boot();
