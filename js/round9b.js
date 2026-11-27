/* bunchofbullshit — round 9 (part B): My Factory, Meeting Bingo, Excuse Hotline, Matchmaking, Diploma, Golden Sample, router. */

/* ================= 4. TAMAGOTCHI FACTORY ================= */
const FAC_KEY="r9fac",HR=3600e3;
function facNew(){const n=Date.now();return{born:n,last:n,care:n,cash:600,orders:60,oven:30,power:70,fed:70,recv:[],status:"open",ev:null,evAt:n-5*HR,log:["Day 1. A tiny factory. Auntie Mei sends her regards."],lesson:0}}
function facLoad(){let S=LS.get(FAC_KEY,null);if(!S||typeof S!=="object"||!S.born){S=facNew();LS.set(FAC_KEY,S)}return S}
function facSave(S){LS.set(FAC_KEY,S)}
function facLog(S,m){S.log.unshift(m);S.log=S.log.slice(0,8)}
function facTick(S,now){
 now=now||Date.now();if(S.status==="bubble")return S;
 let t=S.last,n=0;
 while(now-t>=HR&&n<150){t+=HR;n++;
  S.orders=Math.max(0,S.orders-4);S.oven=Math.min(100,S.oven+5);S.power=Math.max(0,S.power-4);S.fed=Math.max(0,S.fed-(S.cash<0?8:5));S.cash-=10;
  S.recv=S.recv.filter(r=>{if(r.due<=t){S.cash+=r.amt;return false}return true});
  if(S.orders>20&&S.power>15&&S.fed>15&&S.oven<85&&S.cash>=0)S.cash+=26;
  if(S.oven>=100){S.cash-=15}}
 S.last=t;S.cash=Math.round(S.cash);
 if(S.ev&&now-S.ev.at>4*HR){S.cash-=60;facLog(S,"⏰ You ignored the "+S.ev.id+". It resolved itself. Expensively (−60).");S.ev=null}
 const idle=(now-S.care)/HR;
 if(idle>=72&&S.status!=="bubble"){S.status="bubble";facLog(S,"🧋 3 days of neglect. The factory is now a bubble-tea shop.");trophy("r9_bubble")}
 else if(idle>=24&&S.status==="open"){S.status="cny";facLog(S,"🧧 Closed for CNY (it moved again).")}
 if(S.cash<0&&S.orders>=50)S.lesson=1;
 return S}
function facEvent(S){
 const now=Date.now();if(S.ev||S.status!=="open"||now-S.evAt<5*HR)return;
 const r=RNG("fev|"+Math.floor(now/HR));if(!r.chance(.4))return;
 S.ev={id:r.pick(["typhoon","audit","bosswang","mingtian","hqbcraze"]),at:now};S.evAt=now;facLog(S,"❗ Event: "+S.ev.id)}
const FAC_EV={
 typhoon:{t:"🌀 Typhoon Mango is 800 km away and your paint is already unhappy.",o:[["Board up the windows (−60)",S=>{S.cash-=60;return"Windows boarded. The typhoon changed course. Of course."}],["Ride it out",S=>{if(Math.random()<.5){S.power=Math.max(0,S.power-40);return"The power went out. The cat stayed dry."}return"Nothing happened. You feel clever. Do not feel clever."}]]},
 audit:{t:"📋 A surprise audit! The auditor is already at the gate. He has a clipboard and a thermos.",o:[["Show them around",S=>{if(S.oven<70&&S.fed>40){S.cash+=100;return"Passed. Suspiciously. +100 for a clean report."}S.cash-=120;return"Findings: oven too hot or workers too hungry. −120 and a 14-page report."}],["Offer tea",S=>{S.cash-=20;return"Tea accepted. Mood improved. Findings: 'observations'. −20."}]]},
 bosswang:{t:"🤝 Boss Wang visits for 'friend price'. He brought tea and a very small number.",o:[["Accept 'friend price' (+200 now, −20 orders)",S=>{S.cash+=200;S.orders=Math.max(0,S.orders-20);return"Cash now, margin never. +200, orders −20."}],["Haggle",S=>{if(Math.random()<.5){S.cash+=120;S.orders=Math.min(100,S.orders+10);return"Friends! +120 and a few new orders."}return"Boss Wang left. He took the tea."}]]}};
function facDraw(c,S,fr){
 const g=c.getContext("2d");g.imageSmoothingEnabled=false;const hr=new Date().getHours(),night=hr<7||hr>=19;
 const st=S.status,sky=st==="bubble"?"#ffe4ef":night?"#1b2240":"#bfe6ff";g.fillStyle=sky;g.fillRect(0,0,96,60);
 g.fillStyle=night?"#fff6b0":"#ffd23f";g.beginPath();g.arc(8,9,4,0,7);g.fill();
 if(night){g.fillStyle="#fff";for(let i=0;i<10;i++)g.fillRect((i*37)%96,(i*13)%24,1,1)}
 g.fillStyle=st==="bubble"?"#f7b2d1":"#6b8e4e";g.fillRect(0,50,96,10);g.fillStyle="#555";g.fillRect(0,54,96,2);
 const on=S.power>15&&st==="open";
 if(st==="bubble"){
  g.fillStyle="#fff";g.fillRect(16,26,52,24);g.fillStyle="#f48fb1";for(let i=0;i<9;i++)if(i%2===0)g.fillRect(14+i*6,22,6,6);g.fillStyle="#fff";for(let i=0;i<9;i++)if(i%2===1)g.fillRect(14+i*6,22,6,6);
  g.fillStyle="#ffe066";g.fillRect(22,32,12,8);g.fillRect(40,32,12,8);g.fillStyle="#4a3426";g.fillRect(56,36,8,14);
  g.fillStyle="#d7a86e";g.fillRect(72,26,14,22);g.fillStyle="#fff";g.fillRect(72,24,14,3);g.fillStyle="#e53935";g.fillRect(78,14,2,12);g.fillStyle="#3b2a1a";for(let i=0;i<6;i++)g.fillRect(74+(i%3)*4,42-Math.floor(i/3)*3,2,2);
  return}
 g.fillStyle="#b5533c";g.fillRect(12,24,54,26);g.fillStyle="#8e3f2c";for(let i=0;i<6;i++)g.fillRect(12,28+i*4,54,1);
 g.fillStyle="#7a3b2e";for(let i=0;i<4;i++){g.beginPath();g.moveTo(12+i*14,24);g.lineTo(12+i*14+14,24);g.lineTo(12+i*14+14,18);g.closePath();g.fill()}
 g.fillStyle="#6e6e6e";g.fillRect(56,6,6,20);g.fillStyle="#444";g.fillRect(55,5,8,2);
 if(st==="open"){g.fillStyle="rgba(230,230,230,.85)";for(let i=0;i<4;i++){const y=3-((fr+i*6)%24)*.5,x=59+Math.sin((fr+i*6)/4)*3;g.fillRect(x,y,3,2)}}
 for(let i=0;i<4;i++){g.fillStyle=on?"#ffe066":"#2b2b3a";g.fillRect(17+i*12,30,8,6)}
 g.fillStyle="#4a3426";g.fillRect(36,40,10,10);
 const heat=S.oven;g.fillStyle="#3b3b3b";g.fillRect(70,34,14,16);g.fillStyle=`rgb(${Math.round(70+heat*1.8)},${Math.round(60-heat*.4)},40)`;g.fillRect(72,38,10,8);if(heat>80&&Math.floor(fr/2)%2)g.fillStyle="#ffcf40",g.fillRect(75,40,4,3);
 const nw=Math.max(0,Math.round(S.fed/25));for(let i=0;i<nw;i++){g.fillStyle=["#2a9d8f","#e76f51","#264653","#f4a261"][i%4];g.fillRect(20+i*9,44,3,5);g.fillStyle="#f1c27d";g.fillRect(20+i*9,42,3,2)}
 g.fillStyle="#ffd23f";g.fillRect(26,17,28,5);g.fillStyle="#7a5c00";for(let i=0;i<7;i++)g.fillRect(28+i*4,19,2,1);
 if(st==="cny"){g.fillStyle="#9e9e9e";g.fillRect(14,28,50,10);g.fillRect(36,40,10,10);g.fillStyle="#777";for(let i=0;i<8;i++)g.fillRect(14,28+i*1.5,50,.6);
  [[18,12],[30,12],[46,12],[62,12]].forEach(p=>{g.fillStyle="#c62828";g.fillRect(p[0],p[1],5,6);g.fillStyle="#ffca28";g.fillRect(p[0]+2,p[1]-2,1,2);g.fillRect(p[0]+2,p[1]+6,1,3)});
  g.fillStyle="#fff";g.fillRect(24,4,36,6);g.fillStyle="#c62828";g.fillRect(26,6,32,2)}}
const facBar=(l,v,c,warn)=>`<div class="fbar"><span>${l}</span><div><i style="width:${Math.max(0,Math.min(100,v))}%;background:${warn&&v>warn?"#e63946":v<20?"#e63946":c}"></i></div><b>${Math.round(v)}</b></div>`;
function viewFactory(){
 trophy("r9_factory");stat("r9fac");document.title="My Tiny Factory · bunchofbullshit";
 let S=facTick(facLoad());facEvent(S);facSave(S);
 app.innerHTML=R9.head("🏭","My Tiny Factory","Your own pixel factory. It runs in <b>real time</b>, even when you are away. Feed orders, cool the oven, pay the electricity, feed the workers. Neglect it for a day and it closes for CNY. Three days and it becomes a bubble-tea shop.")+`<div class="pcard" id="facbox"></div>`;
 setSide("");
 const draw=()=>{
  const box=$("#facbox");if(!box)return;facEvent(S);const now=Date.now();
  const age=Math.floor((now-S.born)/(24*HR))+1,idle=Math.floor((now-S.care)/HR);
  const dish=typeof canteenFor==="function"?canteenFor().slots[1].name:"rice";
  const cap=S.status==="open"?"🟢 Open for business":S.status==="cny"?"🧧 Closed for CNY (it moved again)":"🧋 Bubble Tea & Co.";
  box.innerHTML=`<div class="fachead"><canvas id="facc" width="96" height="60"></canvas><div><h2 style="margin:0">${cap}</h2><div class="meta">Day ${age} · last cared for ${idle<1?"just now":idle+" h ago"}${S.status==="open"&&idle>=12?" · <b style='color:#e63946'>closing for CNY in "+(24-idle)+" h</b>":""}</div>
  <div class="faccash ${S.cash<0?"neg":""}">💶 Cash: ${S.cash<0?"−":""}€${Math.abs(S.cash)}</div>${S.recv.length?`<div class="meta">Receivables: ${S.recv.map(r=>"€"+r.amt+" in "+Math.max(1,Math.ceil((r.due-now)/HR))+"h").join(", ")} (customers pay net-60. Real time.)</div>`:`<div class="meta">No receivables. Nobody owes you anything. A calm life.</div>`}</div></div>
  ${S.status==="bubble"?`<div class="facend">🧋 <b>Your factory is now a bubble-tea shop.</b><br>You ignored it for 3 days. The orders turned into boba, the oven into a kettle, and the workers into a very loyal queue.<div class="facl">💡 Lesson: <b>cash flow beats orders.</b> A full order book does not pay the electricity bill.</div><button class="btn" id="facnew">🏭 Build a new factory</button></div>`:
  `<div class="facbars">${facBar("📦 Orders",S.orders,"#2a9d8f")}${facBar("🌡️ Oven",S.oven,"#f4a261",70)}${facBar("⚡ Power",S.power,"#264653")}${facBar("🍜 Workers fed",S.fed,"#e76f51")}</div>
  ${S.status==="cny"?`<div class="facend">🧧 <b>Closed for CNY</b> (the date moved again). Reopening costs €100 and some apologies.<br><button class="btn" id="facre">Reopen the factory</button></div>`:""}
  ${S.ev&&S.status==="open"?`<div class="facev"><b>${esc(FAC_EV[S.ev.id].t)}</b><div class="meta">(it resolves itself, expensively, in ${Math.max(1,Math.ceil((4*HR-(now-S.ev.at))/HR))} h)</div><div class="facbtns">${FAC_EV[S.ev.id].o.map((o,i)=>`<button class="btn ghost" data-ev="${i}">${esc(o[0])}</button>`).join("")}</div></div>`:""}
  <div class="facbtns"><button class="btn" data-a="orders">📦 Feed orders <small>(−€120 materials, +30)</small></button><button class="btn" data-a="oven">🌡️ Cool oven <small>(free)</small></button><button class="btn" data-a="power">⚡ Pay electricity <small>(−€70)</small></button><button class="btn" data-a="food">🍜 Feed workers <small>(−€40: ${esc(dish)})</small></button></div>`}
  ${S.lesson?`<div class="facl">💡 <b>Hidden lesson unlocked:</b> a full order book and an empty bank account is still a closed factory. Cash flow &gt; orders.</div>`:`<div class="meta">Hint: every order is paid 6 hours after you spend the money. Wages run every hour.</div>`}
  <div class="facog"><b>Log</b><ul>${S.log.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div>`;
  if(S.status!=="bubble")facDraw($("#facc"),S,fr);else facDraw($("#facc"),S,fr);
  box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>act(b.dataset.a));
  box.querySelectorAll("[data-ev]").forEach(b=>b.onclick=()=>{const o=FAC_EV[S.ev.id].o[+b.dataset.ev];const m=o[1](S);S.ev=null;care(m)});
  const nb=$("#facnew");if(nb)nb.onclick=()=>{S=facNew();facSave(S);toast("A new factory! Optimism restored.");fr=0;draw()};
  const rb=$("#facre");if(rb)rb.onclick=()=>{S.cash-=100;S.status="open";S.care=Date.now();S.oven=Math.max(20,S.oven-30);facLog(S,"🧧 Reopened. Cost €100 and one apology.");facSave(S);toast("Reopened. The workers are cross.");draw()}};
 const care=m=>{S.care=Date.now();if(m){facLog(S,m);toast(m,3200)}facTick(S);facSave(S);draw()};
 const act=a=>{if(S.status!=="open"){toast("The factory is not open.");return}
  if(a==="orders"){if(S.cash<120){toast("Can't pay the materials. Nobody gives you orders on credit. (Cash flow!)");return}S.cash-=120;S.orders=Math.min(100,S.orders+30);S.recv.push({amt:260,due:Date.now()+6*HR});S.lesson=S.lesson;care("📦 Orders fed (+30). €260 arrives in 6 h.")}
  else if(a==="oven"){if(S.oven<20){toast("The oven is already cool.");return}S.oven=Math.max(0,S.oven-35);care("🌡️ Oven cooled. Reflow profile: acceptable.")}
  else if(a==="power"){if(S.cash<70){toast("No cash for the electricity. The lights know.");return}S.cash-=70;S.power=Math.min(100,S.power+40);care("⚡ Electricity paid (−€70).")}
  else{if(S.cash<40){toast("No cash for lunch. Auntie Mei is disappointed.");return}S.cash-=40;S.fed=Math.min(100,S.fed+40);care("🍜 Workers fed. Auntie Mei: 'Eat first. Then the audit.'")}};
 let fr=0;draw();
 const tk=setInterval(()=>{if(!$("#facc")){clearInterval(tk);return}fr++;facDraw($("#facc"),S,fr)},350);
 const tk2=setInterval(()=>{if(!$("#facc")){clearInterval(tk2);return}facTick(S);facSave(S);draw()},60000)}
function facBox(){const S=facTick(facLoad());facSave(S);const lbl=S.status==="open"?"Open":S.status==="cny"?"Closed for CNY":"Bubble Tea";
 return `<div class="box"><h3 style="background:#e76f51">🏭 My tiny factory</h3><div><a href="#/myfactory"><canvas id="facw" width="96" height="60" class="facw"></canvas></a><div class="meta"><b>${lbl}</b> · €${S.cash} · ${S.orders<20||S.power<20||S.fed<20||S.oven>80?"⚠️ needs care":"all good"}</div></div></div>`}
function facWidget(){const c=$("#facw");if(!c)return;const S=facLoad();facTick(S);facDraw(c,S,0)}

/* ================= 6. MEETING BINGO ================= */
const BINGO={
 supplier:{n:"Supplier call",e:"📞",p:["Same same but different","MOQ is just a number","Boss is in a meeting","Friend price","'Two weeks' (of unknown length)","We can do better","No problem!","Material shortage","Holiday soon","Quality is our priority","The drawing is unclear","Small change, small price","Sample is ready (photo)","We need a deposit","Tooling is almost done","Can you send the Gerber again?","Please confirm by tomorrow","That's a customer-specific problem","The inspector was sick","Let me check with my engineer","It's a standard part","It will be fine","Price valid until Friday","We are waiting for your PO","Shipping next week (which week?)","That's not in the specification","Just a small colour difference","Can you pay 100% first?","Typhoon delay","The cable is the same, trust me"]},
 design:{n:"Design review",e:"📐",p:["Can we make it thinner?","Who owns this requirement?","We'll fix it in firmware","That's out of scope","It worked on my bench","Let's take it offline","What's the BOM impact?","Can you share your screen?","Is that in the PRD?","It's a one-line change","That's a manufacturing problem","We should do a DFM review","Can we cut the battery?","Just add a connector","The antenna will be fine","It passed pre-scan (once)","Let's schedule a follow-up","I have a hard stop","Can it be an app?","We need more data","Who approved this?","Rev B will fix that","That's a nice-to-have","Can we reuse the old board?","Are we blocked on mechanical?","The spec is a living document","Is this a feature or a bug?","Let's circle back","Let's just ship it","Why is it brown?"]},
 investor:{n:"Investor meeting",e:"💼",p:["Can it be an app?","What's your moat?","How does it scale?","We love hardware, but…","What's the TAM?","Why now?","Where's the software margin?","Can you do a subscription?","What's your unfair advantage?","Hockey stick","AI-native","Platform play","We'll circle back","Send the deck","Are you pre-revenue?","What's the burn?","Sounds like a feature","How defensible is it?","Can you do it with less capex?","Why not license it?","Who's your lead?","Have you thought about services?","Very exciting. Keep us posted.","What's the exit?","What's the CAC?","It should be easy","Can you pivot to software?","We're sector-agnostic (mostly software)","FOMO","Let's take it offline"]},
};
const bSeed=()=>Math.random().toString(36).slice(2,8);
function bingoCard(type,seed){const r=RNG("bingo|"+type+"|"+seed);const c=R9.shuffle(r,BINGO[type].p).slice(0,24);c.splice(12,0,"FREE: “no problem!”");return c}
const bLines=(()=>{const L=[];for(let i=0;i<5;i++){L.push([0,1,2,3,4].map(j=>i*5+j));L.push([0,1,2,3,4].map(j=>j*5+i))}L.push([0,6,12,18,24]);L.push([4,8,12,16,20]);return L})();
function viewBingo(type,seed){
 if(!BINGO[type]){type="supplier"}if(!seed||!/^[a-z0-9]{3,10}$/.test(seed)){seed=bSeed();history.replaceState(null,"","#/bingo/"+type+"/"+seed)}
 trophy_noop();stat("r9bingo");document.title="Meeting Bingo · bunchofbullshit";
 const card=bingoCard(type,seed),key=type+"|"+seed;const all=LS.get("r9bingo",{});let marks=new Set(all[key]||[]);marks.add(12);
 const won=()=>bLines.filter(l=>l.every(i=>marks.has(i)));
 app.innerHTML=R9.head("🎱","Meeting Bingo",`Pick a meeting. Tap what you hear. First line wins. Card <b>${esc(seed)}</b> is the same for anyone with the link.`)+
 `<div class="pcard"><div class="tabs" style="border:0;padding:0;margin:0 0 8px">${Object.keys(BINGO).map(k=>`<span class="tab${k===type?" on":""}" data-t="${k}">${BINGO[k].e} ${BINGO[k].n}</span>`).join("")}</div>
 <div class="bingo" id="bgrid">${card.map((t,i)=>`<button class="bcell${marks.has(i)?" on":""}${i===12?" free":""}" data-i="${i}" aria-pressed="${marks.has(i)}">${esc(t)}</button>`).join("")}</div>
 <div class="facbtns" style="margin-top:10px"><button class="btn ghost" id="bnew">🎲 New card</button><button class="btn ghost" id="bshare">🔗 Copy card link</button><button class="btn ghost" id="breset">↺ Clear marks</button><button class="arc-mini" id="bsnd" title="Sound (off by default)" style="border-color:var(--bd);color:var(--ink)">${JUICE.on?"🔊":"🔇"}</button></div><div class="meta" id="bmsg">Lines: 0. Sound is off by default. Keyboard: Tab + Space.</div></div>`;
 setSide("");let shown=0;
 const upd=()=>{const w=won();$("#bmsg").textContent=`Lines: ${w.length}${w.length?" 🎉":". Keep listening."}`;all[key]=[...marks];LS.set("r9bingo",all);
  app.querySelectorAll(".bcell").forEach(b=>{const on=marks.has(+b.dataset.i);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  app.querySelectorAll(".bcell").forEach(b=>b.classList.toggle("win",w.some(l=>l.includes(+b.dataset.i))));
  if(w.length>shown){shown=w.length;celebrate()}};
 shown=won().length;
 app.querySelectorAll(".bcell").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===12){toast("Free space. The supplier says no problem. It is a problem.");return}marks.has(i)?marks.delete(i):marks.add(i);JUICE.sfx("hit");upd()});
 app.querySelectorAll("[data-t]").forEach(t=>t.onclick=()=>go("/bingo/"+t.dataset.t+"/"+bSeed()));
 $("#bnew").onclick=()=>go("/bingo/"+type+"/"+bSeed());$("#breset").onclick=()=>{marks=new Set([12]);shown=0;upd()};
 $("#bshare").onclick=()=>{const u=location.origin+"/#/bingo/"+type+"/"+seed;try{navigator.clipboard.writeText(u)}catch(e){}toast("Card link copied. Send it to someone who'll suffer the same call.")};
 $("#bsnd").onclick=()=>{$("#bsnd").textContent=JUICE.toggle()?"🔊":"🔇"};
 upd()}
function trophy_noop(){}
function celebrate(){
 trophy("r9_bingo");JUICE.sfx("win");[0,150,300].forEach((d,i)=>setTimeout(()=>JUICE.beep(520+i*180,.12,"square",.07),d));
 const o=document.createElement("div");o.className="bingo-ov";o.setAttribute("role","dialog");o.setAttribute("aria-label","Bingo!");
 o.innerHTML=`<div class="bingo-b">BINGO!</div><div class="bingo-s">Someone just said “${["it should be easy","same same","can it be an app","MOQ is just a number"][Math.floor(Math.random()*4)]}”.<br>Tap anywhere to continue.</div>`;
 document.body.appendChild(o);if(!JUICE.reduced()&&typeof rain==="function")rain(["🎉","🎊","✨","🎱","🍌"],70);
 const close=()=>{o.remove();document.removeEventListener("keydown",kd)};const kd=e=>{if(e.key==="Escape"||e.key==="Enter"||e.key===" ")close()};
 o.onclick=close;document.addEventListener("keydown",kd);setTimeout(close,9000)}

/* ================= 7. EXCUSE HOTLINE ================= */
const HOT_HOLD=["Your call is important to us.","All of our excuse specialists are busy generating excuses.","Please hold. Your call will be answered in the order it was not received.","You are being transferred to a department that is also on hold.","Thank you for your patience. We have not yet earned it.","Press 1 for 'it's in production'. Press 2 for 'it's shipping'. Press 3 for 'it's in a better place'.","Your ticket number is Rogue-Rogue-Rogue.","Our office is moving. So is your delivery date."];
const hotPick=a=>a[Math.floor(Math.random()*a.length)];
let HOT={music:false,voice:false,ac:null,mt:null};
function hotMusic(on){
 HOT.music=on;clearTimeout(HOT.mt);if(!on){return}
 try{HOT.ac=HOT.ac||new (window.AudioContext||window.webkitAudioContext)();if(HOT.ac.state==="suspended")HOT.ac.resume()}catch(e){HOT.music=false;return}
 const notes=[392,494,587,494,440,523,659,523,392,494,587,784,740,587,494,587];let i=0;
 const step=()=>{if(!HOT.music||!$("#hot")){HOT.music=false;return}const f=notes[i++%notes.length],ac=HOT.ac,t=ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.42);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.45);HOT.mt=setTimeout(step,i%8===0?650:380)};step()}
function hotSay(t){if(!HOT.voice||!("speechSynthesis" in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.95;u.pitch=1.1;speechSynthesis.speak(u)}catch(e){}}
function viewHotline(){
 trophy("r9_hotline");stat("r9hot");document.title="Excuse Hotline · bunchofbullshit";
 let Q=LS.get("r9hotq",null);if(!Q||Q<5)Q=RND.int(12,48);
 const t0=Date.now();HOT.music=false;
 app.innerHTML=R9.head("☎️","Excuse Hotline","Call our support team about your late order. Every message gets a hold message and a fresh excuse. Your position in the queue only ever goes <b>up</b>.")+
 `<div class="pcard" id="hot"><div class="hotbar"><span class="hotq">Queue position: <b id="hq">${Q}</b></span><span class="hotw">Estimated wait: <b id="hw">9 weeks</b></span><button class="arc-mini hbtn" id="hmus" style="border-color:var(--bd);color:var(--ink)">🎵 Hold music: OFF</button><button class="arc-mini hbtn" id="hvoc" style="border-color:var(--bd);color:var(--ink)">🗣️ Read aloud: OFF</button></div>
 <div class="chat" id="hlog"><div class="msg bot">☎️ Thank you for calling the Excuse Hotline. How can we <i>not</i> help you today?</div></div>
 <input class="chatin" id="hin" placeholder="Describe your late order (we will not read it)" autocomplete="off" maxlength="200"><div class="meta">Sound and speech are off by default. No audio is recorded. Nothing is sent anywhere.</div></div>`;
 setSide("");const log=$("#hlog");
 $("#hmus").onclick=()=>{hotMusic(!HOT.music);$("#hmus").textContent="🎵 Hold music: "+(HOT.music?"ON":"OFF")};
 $("#hvoc").onclick=()=>{HOT.voice=!HOT.voice;if(HOT.voice&&!("speechSynthesis" in window)){HOT.voice=false;toast("This browser can't speak. Neither can our excuses.")}else if(HOT.voice)hotSay("Voice enabled. Your call is important to us.");else{try{speechSynthesis.cancel()}catch(e){}}$("#hvoc").textContent="🗣️ Read aloud: "+(HOT.voice?"ON":"OFF")};
 const add=(c,t)=>{const d=document.createElement("div");d.className="msg "+c;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight};
 $("#hin").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const t=e.target.value.trim();if(!t)return;e.target.value="";add("me",t);
  const e1=`${hotPick(EX_OPEN)} ${hotPick(EX_CAUSE)}. ${hotPick(EX_EFFECT)} ${hotPick(EX_DATE)}`;
  Q+=RND.int(1,36);LS.set("r9hotq",Q);$("#hq").textContent=Q;
  setTimeout(()=>{add("bot","🎶 "+hotPick(HOT_HOLD)+" Your position in queue is now "+Q+".");},300);
  setTimeout(()=>{add("bot","🧾 Excuse #"+RND.int(100,999)+": "+e1);hotSay(e1)},1500);
  stat("r9hotmsg")});
 const wt=setInterval(()=>{if(!$("#hw")){clearInterval(wt);try{speechSynthesis.cancel()}catch(e){}HOT.music=false;return}const s=Math.floor((Date.now()-t0)/1000);$("#hw").textContent="9 weeks +"+s+"s"},1000)}

/* ================= 8. AUNTIE'S COMPONENT MATCHMAKING ================= */
const MM=[
 ["R","🟫","Resistor, 10k, 0402","Looking for a stable long-term relationship. No drift. No pulling up."],["R","🟫","Resistor, 330Ω, 0603","LED whisperer. Loves limiting others. For their own good."],["R","🟫","Resistor, 0Ω jumper","Not a resistor. Not a wire. Still in a relationship with the BOM."],["R","🟫","Resistor, 1MΩ, 0805","High impedance. Won't call you back. Great listener."],["R","🟫","Pull-up, 4.7k","Clingy, but in a good way. Keeps your I²C bus up."],
 ["C","🔋","Capacitor, 100nF X7R","Decoupling expert. Will sit within 2 mm of your heart."],["C","🔋","Capacitor, 10µF X5R","Big feelings, DC-bias-sensitive. Loses 60% at 5 V. Honest about it."],["C","🔋","Capacitor, 22pF C0G","Precise. Stable. A little too into crystals."],["C","🔋","Electrolytic, 470µF","Old school. Leaks when overheated. Emotionally."],["C","🔋","Supercap, 1F","Charges slow, stays long. Looking for a patient MCU."],
 ["L","🌀","Inductor, 10µH","Resists sudden change. Including you texting 'hey'."],["L","🌀","Ferrite bead","Quietly filters out your noise. Will not discuss it."],["L","🌀","Power inductor, 2.2µH","Big current, big heart. Saturates when it's all too much."],
 ["D","➡️","Diode, 1N4148","One-way street. Fast. Avoid reverse bias."],["D","➡️","Schottky, 0.3 V","Low drop-out energy. Leaves early. Efficient."],["D","➡️","TVS diode","Takes the hit for you. Expensive to date."],["D","➡️","Zener, 3.3 V","Knows exactly where their limits are. Rare."],
 ["LED","💡","LED, red, 0603","Bright. A bit of a show-off. Needs a resistor and structure."],["LED","💡","RGB LED","Can't decide what colour to be. Has 3 mood channels."],["LED","💡","IR LED","Invisible. Sees your remote. Doesn't call."],
 ["X","💎","Crystal, 32.768 kHz","Always on time. Allergic to bad layout."],["X","💎","Crystal, 25 MHz","Fast, but not rushed. Looking for a clean ground."],["Q","🚪","MOSFET, N-channel","Controls big loads with tiny gestures. High-side? Low-side? Open to it."],["Q","🚪","MOSFET, P-channel","Does the same, but upside-down. Confident."],["Q","🚪","Transistor, 2N3904","Vintage. Amplifies your attitude."],
 ["IC","🧠","MCU, 32-bit, 64 pins","Will do everything. Badly. Needs a watchdog."],["IC","🧠","ESP32 module","Wi-Fi and Bluetooth. Clingy. Reboots when upset."],["IC","🧠","LDO regulator, 3.3 V","Drops out. Loses heat. Keeps you steady."],["IC","🧠","Op-amp, rail-to-rail","Always amplifying your feelings. Loves feedback."],["IC","🧠","EEPROM, 32 kB","Remembers everything. Forgets nothing. Slightly creepy."],["IC","🧠","Temperature sensor","Takes your temperature. Reads the room."],["IC","🧠","Accelerometer","Feels every shake. Nervous in elevators."],
 ["BAT","🪫","LiPo cell, 3.7 V 1000 mAh","Warm, energetic, a bit swollen emotionally. Handle with care."],["BAT","🪫","CR2032","Small but long-lasting. Won't give 50 mA."],["BAT","🪫","AA, alkaline","Reliable, retro. Leaks eventually."],
 ["F","🧯","Fuse, 2 A slow-blow","Will sacrifice for you. Exactly once."],["SW","🔘","Tact switch","Bouncy. Loves attention. Needs debounce."],["CONN","🔌","USB-C connector","Reversible. Complicated. 24 pins of baggage."],["CONN","🔌","JST-PH 2-pin","Polarity matters to me. It really does."],["ANT","📡","Chip antenna, 2.4 GHz","Needs space. Keep clear of metal and your ex."],["ANT","📡","PCB trace antenna","Free. Cheap. Detuned by your hand."],["IC","🧠","Buzzer, passive","Loud in a relationship. Needs a drive signal."],["IC","🧠","Level shifter","Bridges the gap between you and 1.8 V people."],
];
const MM_CAPS=[["Ceramic cap 100nF X7R 0603","her mother is a nice lady, she makes good dumplings"],["MLCC 10µF X5R 0805","her mother is a nice lady, retired from QC"],["Ceramic cap 1µF 0402","her mother is a nice lady, runs the canteen"],["C0G 22pF 0402","her mother is a nice lady, teaches piano"]];
function mmSym(t,x,y){
 const s={R:`<path d="M0 10 h8 l3 -8 l6 16 l6 -16 l6 16 l6 -16 l3 8 h8" fill="none" stroke="currentColor" stroke-width="2"/>`,C:`<path d="M0 10 h20 M20 0 v20 M30 0 v20 M30 10 h22" fill="none" stroke="currentColor" stroke-width="2"/>`,L:`<path d="M0 10 h8 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 h8" fill="none" stroke="currentColor" stroke-width="2"/>`,D:`<path d="M0 10 h16 M16 0 v20 l18 -10 z M34 0 v20 M34 10 h18" fill="none" stroke="currentColor" stroke-width="2"/>`,LED:`<path d="M0 10 h16 M16 0 v20 l18 -10 z M34 0 v20 M34 10 h18 M24 -2 l8 -8 M30 -2 l8 -8" fill="none" stroke="currentColor" stroke-width="2"/>`,X:`<path d="M0 10 h14 M14 0 v20 M38 0 v20 M38 10 h14" fill="none" stroke="currentColor" stroke-width="2"/><rect x="20" y="2" width="12" height="16" fill="none" stroke="currentColor" stroke-width="2"/>`,F:`<rect x="8" y="3" width="36" height="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M0 10 h52 M8 10 h36" stroke="currentColor" stroke-width="2"/>`,Q:`<path d="M0 10 h14 M14 0 v20 M20 0 v6 M20 7 v6 M20 14 v6 M20 3 h14 M20 17 h14 M34 3 v-8 M34 17 v8" fill="none" stroke="currentColor" stroke-width="2"/>`,BAT:`<path d="M0 10 h18 M18 0 v20 M26 5 v10 M26 10 h26" fill="none" stroke="currentColor" stroke-width="2"/>`,SW:`<path d="M0 10 h14 M14 10 l22 -9 M38 10 h14" fill="none" stroke="currentColor" stroke-width="2"/>`};
 const body=s[t]||`<rect x="10" y="-4" width="32" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M0 4 h10 M0 16 h10 M42 4 h10 M42 16 h10" stroke="currentColor" stroke-width="2"/>`;
 return `<g transform="translate(${x},${y})">${body}</g>`}
function mmSchematic(p,i){
 const name=p[2].split(",")[0];
 return `<svg viewBox="0 0 320 150" class="mmsch" role="img" aria-label="A cheesy schematic of you and ${esc(name)}"><rect width="320" height="150" fill="none"/>
 <text x="8" y="14" font-size="9" fill="currentColor" font-family="monospace">+3V3 ─ LOVE rail</text><path d="M8 20 H312" stroke="currentColor" stroke-width="2"/>
 <path d="M60 20 v30" stroke="currentColor" stroke-width="2"/><rect x="30" y="50" width="60" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="71" font-size="12" text-anchor="middle" fill="currentColor" font-weight="700">YOU</text>
 <path d="M60 84 v10 h40" stroke="currentColor" stroke-width="2" fill="none"/>${mmSym(p[0],100,84)}<path d="M152 94 h40 v-74" stroke="currentColor" stroke-width="2" fill="none"/>
 <path d="M236 20 v22" stroke="currentColor" stroke-width="2"/><path d="M236 70 q-20 -16 0 -28 q20 12 0 28" fill="#e63946" stroke="#e63946"/><path d="M236 70 v36 M222 106 h28 M226 111 h20 M231 116 h10" stroke="currentColor" stroke-width="2"/>
 <text x="8" y="140" font-size="9" fill="currentColor" font-family="monospace">R1(${esc(name.slice(0,14))}) + YOU = stable forever. GND: shared.</text></svg>`}
function viewMatch(){
 trophy_noop();stat("r9match");document.title="Auntie's Matchmaking · bunchofbullshit";
 const day=R9.dkey();const deckR=RNG("mmdeck|"+day);const deck=R9.shuffle(deckR,MM.map((_,i)=>i));
 let pos=LS.get("r9mpos_"+day,0)%deck.length;let matches=LS.get("r9match",[]);let swipes=LS.get("r9msw_"+day,0);
 app.innerHTML=R9.head("💘","Auntie's Component Matchmaking","Swipe right on parts you like. Swipe left on parts you don't. Auntie Lin will interject. Her opinion is final. Use the buttons, arrow keys or your finger.")+
 `<div class="pcard"><div class="mm-wrap"><div class="mm-deck" id="mmdeck"></div><div class="facbtns" style="justify-content:center"><button class="btn ghost" id="mmL" aria-label="Pass (left arrow)">✖ Pass</button><button class="btn" id="mmR" aria-label="Like (right arrow)">❤ Like</button></div><div class="meta" style="text-align:center">← pass · → like (arrow keys). Matches: <b id="mmn">${matches.length}</b></div></div></div>
 <div class="pcard" id="mmlist"></div>`;
 setSide("");
 const prof=i=>MM[deck[i%deck.length]];
 const list=()=>{const l=$("#mmlist");if(!l)return;$("#mmn").textContent=matches.length;l.innerHTML=`<h2>💞 Your matches (${matches.length})</h2>`+(matches.length?`<div class="mm-ml">${matches.slice().reverse().map(m=>`<button class="mm-m" data-m="${esc(m.n)}">${m.e} ${esc(m.n)}</button>`).join("")}</div>`:`<div class="meta">None yet. Be less picky. (Auntie says so.)</div>`);
  l.querySelectorAll(".mm-m").forEach(b=>b.onclick=()=>{const m=matches.find(x=>x.n===b.dataset.m);const pp=MM.find(x=>x[2]===m.n)||[m.t||"IC",m.e,m.n,""];matchModal(pp)})};
 const card=()=>{const p=prof(pos);const d=$("#mmdeck");if(!d)return;d.innerHTML=`<div class="mm-card" id="mmc" tabindex="0"><div class="mm-e">${p[1]}</div><h2>${esc(p[2])}</h2><div class="mm-b">${esc(p[3])}</div><div class="meta">${Math.floor(RNG("km|"+p[2]).int(1,48))} mm from you · Likes: ${esc(["long walks on the ground plane","being decoupled","clean power","low ESR","good layout","thermal relief"][H(p[2])%6])}</div><div class="mm-stamp like">LIKE</div><div class="mm-stamp nope">NOPE</div></div>`;
  const c=$("#mmc");let sx=null,dx=0;
  const down=e=>{sx=e.clientX;c.setPointerCapture&&c.setPointerCapture(e.pointerId)};
  const move=e=>{if(sx===null)return;dx=e.clientX-sx;c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;c.classList.toggle("l",dx>30);c.classList.toggle("n",dx<-30)};
  const up=()=>{if(sx===null)return;const d0=dx;sx=null;dx=0;if(d0>90)decide(1);else if(d0<-90)decide(-1);else{c.style.transform="";c.classList.remove("l","n")}};
  c.addEventListener("pointerdown",down);c.addEventListener("pointermove",move);c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up)};
 let busy=false;
 const next=()=>{pos++;LS.set("r9mpos_"+day,pos);swipes++;LS.set("r9msw_"+day,swipes);card()};
 function decide(v){if(busy)return;busy=true;const p=prof(pos);const c=$("#mmc");if(c){c.classList.add(v>0?"outR":"outL")}
  setTimeout(()=>{busy=false;if(v>0){if(!matches.some(m=>m.n===p[2])){matches.push({n:p[2],e:p[1],t:p[0]});LS.set("r9match",matches);trophy("r9_match");list();next();matchModal(p);return}}
   next();if(swipes%4===0)auntie();list()},v>0||!c?0:220)}
 function auntie(){
  const cap=MM_CAPS[Math.floor(Math.random()*MM_CAPS.length)];
  const o=document.createElement("div");o.className="mm-aunt";o.innerHTML=`<div class="mm-ain"><div style="font-size:42px">🧓</div><b>Auntie Lin interjects</b><p>“Aiyo, why you swipe so fast? Look at this one: <b>${esc(cap[0])}</b>. Very stable. ${esc(cap[1][0].toUpperCase()+cap[1].slice(1))}. You meet her. Just one dumpling.”</p><div class="facbtns" style="justify-content:center"><button class="btn" id="au-y">Meet her</button><button class="btn ghost" id="au-n">No Auntie</button></div></div>`;
  document.body.appendChild(o);
  $("#au-y").onclick=()=>{o.remove();const p=["C","🔋",cap[0],"Auntie's pick. Her mother is a nice lady. You will like her. Do not argue."];if(!matches.some(m=>m.n===p[2])){matches.push({n:p[2],e:p[1],t:"C"});LS.set("r9match",matches);list()}trophy("r9_match");matchModal(p)};
  $("#au-n").onclick=()=>{o.remove();toast("Auntie Lin: 'Aiyo. You will be alone. With a very clean ground plane.'",3400)}}
 function matchModal(p){
  const o=document.createElement("div");o.className="mm-aunt";o.innerHTML=`<div class="mm-ain"><div class="mm-match">💘 IT'S A MATCH!</div><div style="font-size:42px">${p[1]}</div><b>${esc(p[2])}</b><p class="meta">Auntie Lin has already told her mother.</p>${mmSchematic(p)}<div class="facbtns" style="justify-content:center"><button class="btn" id="mmx">Aww</button></div></div>`;
  document.body.appendChild(o);if(!JUICE.reduced()&&typeof rain==="function")rain(["💘","❤️","✨"],24);JUICE.sfx("good");$("#mmx").onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()}}
 $("#mmL").onclick=()=>decide(-1);$("#mmR").onclick=()=>decide(1);
 const kd=e=>{if(!$("#mmdeck")){document.removeEventListener("keydown",kd);return}if(document.querySelector(".mm-aunt"))return;const t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(e.key==="ArrowRight"){e.preventDefault();decide(1)}else if(e.key==="ArrowLeft"){e.preventDefault();decide(-1)}};
 document.addEventListener("keydown",kd);card();list()}

/* ================= 9. CERTIFIED BULLSHIT DIPLOMA ================= */
const DEGREES=[
 {id:"msc",t:"Master of Science",f:"Lead Time Estimation",s:"MSc"},{id:"phd",t:"Doctor of Philosophy",f:"Blaming Firmware",s:"PhD"},{id:"ba",t:"Bachelor of Arts",f:"Ganbei Studies",s:"BA"},
 {id:"mba",t:"Master of Business Administration",f:"Minimum Order Quantities",s:"MBA"},{id:"bsc",t:"Bachelor of Science",f:"Golden Sample Appreciation",s:"BSc"},{id:"meng",t:"Master of Engineering",f:"Excuse Engineering",s:"MEng"},
 {id:"egg",t:"Doctor of Egg Studies",f:"蛋学 (Dànxué)",s:"DEgg",lock:()=>eggsDone().length>=10,hint:"Crack 10 hidden eggs (r/eggsplained)."},
 {id:"arc",t:"Master of Arts",f:"Arcade Cabinet Operations",s:"MA",lock:()=>!!TR.arcrat,hint:"Play all 8 Bullshit Arcade games."},
 {id:"can",t:"Professor of",f:"Canteen Logistics",s:"Prof.",lock:()=>!!TR.canteen,hint:"Read the Factory Canteen menu."},
 {id:"ban",t:"Honorary Doctorate in",f:"Banana Engineering (potassium)",s:"Hon.",lock:()=>!!TR.banana,hint:"Say the word. (Hint: it's a mineral.)"},
 {id:"hag",t:"Master of Negotiation",f:"Friend Price & Tea",s:"MN",lock:()=>!!TR.haggle,hint:"Finish a haggle with Boss Wang."},
];
const DIP_FONT="'Snell Roundhand','Brush Script MT','Apple Chancery','Segoe Script','URW Chancery L',cursive";
function dipSerial(name,deg){return "USS-"+new Date().getFullYear()+"-"+String(H((name||"x")+"|"+deg+"|"+todayKey())%1000000).padStart(6,"0")}
function dipDraw(cv,name,deg){
 const W=1600,Hh=1131,g=cv.getContext("2d");g.clearRect(0,0,W,Hh);
 const gr=g.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,"#fff8e1");gr.addColorStop(.5,"#fffdf4");gr.addColorStop(1,"#fbeec1");g.fillStyle=gr;g.fillRect(0,0,W,Hh);
 g.strokeStyle="#7b2ff7";g.lineWidth=14;g.strokeRect(34,34,W-68,Hh-68);g.strokeStyle="#c9a227";g.lineWidth=5;g.strokeRect(58,58,W-116,Hh-116);g.lineWidth=2;g.strokeRect(70,70,W-140,Hh-140);
 for(const [x,y] of [[84,84],[W-84,84],[84,Hh-84],[W-84,Hh-84]]){g.fillStyle="#c9a227";g.beginPath();g.arc(x,y,12,0,7);g.fill();g.fillStyle="#7b2ff7";g.beginPath();g.arc(x,y,5,0,7);g.fill()}
 g.fillStyle="rgba(123,47,247,.05)";g.font="900 360px Georgia,serif";g.textAlign="center";g.fillText("🐂",W/2,Hh/2+130);
 g.fillStyle="#2b1a5a";g.font="700 28px Georgia,serif";g.fillText("★  ★  ★   EST. IN A SHENZHEN STAIRWELL, SOMEWHERE AROUND LUNCH   ★  ★  ★",W/2,140);
 g.font="900 76px Georgia,serif";g.fillStyle="#7b2ff7";g.fillText("UNIVERSITY OF SHENZHEN",W/2,232);g.fillStyle="#c9a227";g.font="900 96px Georgia,serif";g.fillText("SPEEDRUN",W/2,325);
 g.fillStyle="#2b1a5a";g.font="italic 30px Georgia,serif";g.fillText("Faculty of Unfounded Optimism · Department of Things That Should Be Easy",W/2,380);
 g.font="26px Georgia,serif";g.fillText("by the authority vested in us by three raccoons (two are coats), hereby certify that",W/2,444);
 const nm=(name||"Your Name Here").trim().slice(0,38);let fs=118;g.font=`${fs}px ${DIP_FONT}`;while(g.measureText(nm).width>W-340&&fs>40){fs-=6;g.font=`${fs}px ${DIP_FONT}`}
 g.fillStyle="#1c1c1c";g.fillText(nm,W/2,570);g.strokeStyle="#c9a227";g.lineWidth=2;const lw=Math.min(W-300,g.measureText(nm).width+120);g.beginPath();g.moveTo(W/2-lw/2,596);g.lineTo(W/2+lw/2,596);g.stroke();
 g.fillStyle="#2b1a5a";g.font="26px Georgia,serif";g.fillText("has completed all requirements (none) and is hereby awarded the degree of",W/2,656);
 g.font="900 54px Georgia,serif";g.fillStyle="#7b2ff7";g.fillText(deg.t,W/2,730);g.font="900 62px Georgia,serif";g.fillStyle="#c62828";g.fillText(deg.f,W/2,802);
 g.fillStyle="#2b1a5a";g.font="italic 24px Georgia,serif";g.fillText("with Distinction in Lead Time Estimation (± 9 weeks), cum laude, cum café, cum lunch at 11:30 sharp.",W/2,850);g.fillStyle="#8a8a8a";g.font="16px Georgia,serif";g.fillText("Entirely satirical. Certifies nothing. Do not put it on your CV. (Put it on the fridge.)",W/2,890);
 const sig=(x,label,who,emoji)=>{g.textAlign="center";g.font="52px serif";g.fillStyle="#1c1c1c";g.fillText(emoji,x,975);g.font=`44px ${DIP_FONT}`;g.fillText(who,x,1020);g.strokeStyle="#2b1a5a";g.lineWidth=2;g.beginPath();g.moveTo(x-150,1032);g.lineTo(x+150,1032);g.stroke();g.font="18px Georgia,serif";g.fillStyle="#555";g.fillText(label,x,1056)};
 sig(250,"Chief Raccoon Moderator","raccoon_mod_1","🦝");sig(560,"Registrar (the other coat)","raccoon_mod_2","🧥");sig(1040,"Dean of Canteen","Auntie Mei","🧓");sig(1350,"Keeper of the Seal","raccoon_mod_3","🦝");
 const cx=W/2+5,cy=980;g.save();g.translate(cx,cy);for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.fillStyle=i%2?"#c9a227":"#e0b93b";g.beginPath();g.moveTo(0,-62);g.lineTo(9,-80);g.lineTo(-9,-80);g.closePath();g.fill()}g.restore();
 g.fillStyle="#d4a62a";g.beginPath();g.arc(cx,cy,64,0,7);g.fill();g.strokeStyle="#8a6a10";g.lineWidth=4;g.beginPath();g.arc(cx,cy,56,0,7);g.stroke();g.fillStyle="#8a6a10";g.font="44px serif";g.textAlign="center";g.fillText("🐂",cx,cy+14);
 g.fillStyle="#555";g.font="20px monospace";g.textAlign="left";g.fillText("Serial: "+dipSerial(nm,deg.id),110,1085);g.textAlign="right";g.fillText("bunchofbullshit.com · "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),W-110,1085);g.textAlign="center"}
function viewDiploma(){
 stat("r9dip");document.title="Certified Bullshit Diploma · bunchofbullshit";
 const have=DEGREES.map(d=>!d.lock||d.lock());let sel=LS.get("r9dipdeg","msc");if(!DEGREES.find(d=>d.id===sel&&(!d.lock||d.lock())))sel="msc";
 let name=LS.get("r9dipname","");
 app.innerHTML=R9.head("🎓","Certified Bullshit Diploma","Get your degree from the <b>University of Shenzhen Speedrun</b>. Free. Printable. Worthless. Looks fantastic on LinkedIn.")+
 `<div class="pcard dip-ui"><div class="r9form"><label class="meta">Your name</label><input id="dn" maxlength="38" placeholder="Your name (as you want it on the fridge)" value="${esc(name)}"><label class="meta">Degree</label><select id="dd">${DEGREES.map((d,i)=>`<option value="${d.id}" ${have[i]?"":"disabled"} ${d.id===sel?"selected":""}>${have[i]?"":"🔒 "}${esc(d.s+" "+d.f)}${have[i]?"":" — "+esc(d.hint)}</option>`).join("")}</select><div class="meta">${have.filter(Boolean).length}/${DEGREES.length} degrees unlocked. Extra degrees unlock by playing the arcade, cracking eggs and eating in the canteen.</div></div></div>
 <div class="pcard dipwrap"><canvas id="dipcv" width="1600" height="1131" style="width:100%;height:auto;border:1px solid var(--bd)"></canvas></div>
 <div class="pcard dip-ui"><div class="facbtns"><button class="btn" id="dpng">⬇ Download PNG</button><button class="btn ghost" id="dprint">🖨 Print (A4 landscape)</button><button class="btn ghost" id="dli">in Share on LinkedIn</button><button class="btn ghost" id="dcopy">🔗 Copy link</button></div><div class="meta">The LinkedIn button opens a share dialog for bunchofbullshit.com/#/diploma. (Attach your PNG to the post yourself.) Your name stays in your browser.</div></div>`;
 setSide("");const cv=$("#dipcv");
 const redraw=()=>{name=$("#dn").value;LS.set("r9dipname",name);sel=$("#dd").value;LS.set("r9dipdeg",sel);dipDraw(cv,name,DEGREES.find(d=>d.id===sel))};
 $("#dn").oninput=redraw;$("#dd").onchange=redraw;redraw();
 const got=()=>{if(!name.trim()){toast("Put your name on it first. Even bullshit needs a name.");return false}trophy("r9_diploma");return true};
 $("#dpng").onclick=()=>{if(!got())return;cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="diploma-"+(name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-")||"you")+".png";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},"image/png")};
 $("#dprint").onclick=()=>{if(!got())return;window.print()};
 $("#dli").onclick=()=>{if(!got())return;window.open("https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://bunchofbullshit.com/#/diploma"),"_blank","noopener")};
 $("#dcopy").onclick=()=>{try{navigator.clipboard.writeText("https://bunchofbullshit.com/#/diploma")}catch(e){}toast("Link copied. Brag responsibly.")}}

/* ================= 10. DAILY GOLDEN SAMPLE ================= */
function goldSpotId(){const raw=location.hash.slice(1)||"/";const seg=raw.split("?")[0].split("/").filter(Boolean).map(decodeURIComponent);const k=seg[0];
 if(!k)return"home";if(k==="r")return(!seg[1]||seg[1]==="all")?"home":"r/"+seg[1];if(k==="tool"&&seg[1])return"tool/"+seg[1];if(k==="arcade")return"arcade";return k}
let GOLDEN={winner:null};
function goldFlair(name){const w=GOLDEN.winner;return !!(w&&w.name&&name&&w.name.toLowerCase()===String(name).toLowerCase()&&Date.now()-w.found_at<864e5)}
async function goldRefresh(){try{const d=await BOB.api("GET","/api/golden/today");GOLDEN.winner=d.winner;if(typeof bobHeader==="function")bobHeader()}catch(e){}}
function r9Golden(){
 document.querySelectorAll(".gold-s").forEach(e=>e.remove());
 const spot=goldSpotId(),day=new Date().toISOString().slice(0,10);const ck="r9gp_"+day+"_"+spot;
 if(sessionStorage.getItem(ck)==="0"||LS.get("r9gdone_"+day,false))return;
 BOB.api("GET","/api/golden/peek?spot="+encodeURIComponent(spot)).then(d=>{
  if(!d.here){try{sessionStorage.setItem(ck,"0")}catch(e){}return}
  if(goldSpotId()!==spot)return;
  const r=RNG("gpos|"+day+"|"+spot);app.style.position="relative";
  const b=document.createElement("button");b.className="gold-s";b.setAttribute("aria-label","A tiny golden sample. Click it.");b.title="";
  b.style.top=r.int(120,Math.max(300,Math.min(1500,app.scrollHeight-200)))+"px";b.style.left=r.int(6,90)+"%";
  b.innerHTML="<i></i>";app.appendChild(b);
  b.onclick=async()=>{b.disabled=true;try{const c=await BOB.api("POST","/api/golden/claim",{spot});
   if(c.login){toast("✨ You found the Golden Sample! Log in to claim it.",5200);b.disabled=false;b.classList.add("seen");return}
   if(c.claimed){b.remove();LS.set("r9gdone_"+day,true);trophy("r9_golden");if(typeof confetti==="function")confetti();toast("🏆 GOLDEN SAMPLE! You were first today. Flair for 24 h.",6000);goldRefresh()}
   else if(c.taken){b.remove();LS.set("r9gdone_"+day,true);toast("🏆 You found it, but "+(c.winner?"u/"+c.winner:"someone")+" was first today. Faster tomorrow.",5200)}
   else{b.remove()}}catch(e){toast(e.message);b.disabled=false}};
 }).catch(()=>{})}
function viewGolden(){
 document.title="Daily Golden Sample · bunchofbullshit";
 app.innerHTML=R9.head("🏆","Daily Golden Sample","One tiny golden object hides somewhere on this site every day. The first logged-in member to click it gets the <b>🏆 Golden Sample</b> flair for 24 hours. Guests who find it get told to log in.")+
 `<div class="pcard"><h2>Today's hint</h2><div id="gh" class="goldh">…</div><div class="meta" id="gw"></div></div>
 <div class="pcard meta"><b>How it works</b><br>• The hiding place is chosen on the server every day (UTC). Nobody can guess it from the page source.<br>• It can be on any page: a community, a tool, a game, a toy.<br>• It's tiny and shiny. If it's your page, you'll see it sparkle. Click it.<br>• Log in to claim. One winner per day. The flair shows next to your name for 24 hours.<br>• A new hint goes into the dispatch emails every morning.</div>`;
 setSide("");
 BOB.api("GET","/api/golden/hint").then(d=>{$("#gh").innerHTML=`“${esc(d.hint)}”${d.solved?'<div class="meta">✅ Already found today. Come back tomorrow.</div>':""}`}).catch(()=>{$("#gh").textContent="The raccoons are hiding it. (Offline.)"});
 BOB.api("GET","/api/golden/today").then(d=>{$("#gw").innerHTML=d.winner?`🏆 Latest finder: <a href="${bobU(d.winner.name)}">u/${esc(d.winner.name)}</a> ${bobAgo(d.winner.found_at)}`:"Nobody has found a Golden Sample in the last 24 h."}).catch(()=>{})}

/* ================= router + boot ================= */
function r9Route(k,seg){
 if(k==="press"){viewPress();return true}if(k==="graveyard"){viewGraveyard();return true}if(k==="horoscope"){viewHoroscope(seg[1]);return true}
 if(k==="myfactory"){viewFactory();return true}if(k==="labs"){viewLabs();return true}if(k==="bingo"){viewBingo(seg[1],seg[2]);return true}
 if(k==="hotline"){viewHotline();return true}if(k==="matchmaking"){viewMatch();return true}if(k==="diploma"){viewDiploma();return true}if(k==="golden"){viewGolden();return true}
 return false}
function r9Side(){r9Hint();facWidget()}
function r9Boot(){
 bullLoad();setInterval(bullChip,60000);
 BOB.ready.then(goldRefresh);
 window.addEventListener("hashchange",()=>setTimeout(r9Golden,500));BOB.ready.then(()=>setTimeout(r9Golden,500));
 setInterval(facWidget,30000)}
