/* bunchofbullshit — round 11 (B): Dafen toy, tailor chart, urban village, Window of the World, metro scanner, badge swap + hooks into older features. */
Object.assign(TROPHIES,{
 r11_dafen:["🎨","Slightly Different Ear","Dafen'd a logo. The ear is a signature."],
 r11_tailor:["🤵","Ordered A Suit","Ordered a suit with a better lead time than your supplier."],
 r11_uv:["🤝","Mind The Gap","Passed 20 things through a handshake-building window."],
 r11_wotw:["🗼","Seven Wonders Before Lunch","Opened the Window of the World gallery."],
 r11_scan:["🔍","Bag. Scan. Next.","Went through the metro scanner."],
 r11_egg:["🥚","The Egg Incident","Put an egg through the metro scanner. The queue stopped."],
 r11_badge:["🪪","Wrong Badge","Exited Line 1 with someone else's badge."]
});

/* ================= DAFEN YOUR LOGO ================= */
function viewDafen(){
 trophy("r11_dafen");stat("r11dafen");document.title="Dafen Your Logo · bunchofbullshit";
 app.innerHTML=R9.head("🎨","Dafen Your Logo","Type your logo or brand name. A village of 1,000 painters will produce a <b>100% accurate</b> oil painting in the style of a very famous swirl. Ear may vary slightly.")+
 `<div class="pcard"><div class="r9form"><input id="dtx" maxlength="22" placeholder="Your logo / company / banana" value="Bunch of Bullshit"><select id="dear"><option value="left">Ear: left</option><option value="right">Ear: right (as ordered)</option><option value="both">Ear: both (extra)</option><option value="none">Ear: none (cubist)</option></select></div><div class="facbtns"><button class="btn" id="dgo">🖌️ Paint it</button><button class="btn ghost" id="ddl">⬇ Download PNG</button></div></div>
 <div class="pcard"><canvas id="dcv" width="900" height="650" style="width:100%;height:auto;border:8px solid #b8860b;border-radius:4px;background:#0c1b3a"></canvas><div class="meta" id="dnote">100% accurate copy. Slightly different ear.</div></div><div class="pcard"><a href="#/r/dafenvillage">🎨 r/dafenvillage</a> · <a href="#/szmap">🗺️ map</a></div>`;
 setSide("");
 const paint=()=>{const txt=($("#dtx").value||"BULLSHIT").slice(0,22),ear=$("#dear").value;const cv=$("#dcv"),g=cv.getContext("2d"),W=900,H=650;const r=RNG("dafen|"+txt+"|"+ear);
  const pal=["#0b1d45","#12306b","#1f4f9e","#2f6fb5","#4a90c9","#f2c744","#ffe27a","#e8e1b0","#0a1230"];
  const grd=g.createLinearGradient(0,0,0,H);grd.addColorStop(0,"#0a1230");grd.addColorStop(1,"#1f4f9e");g.fillStyle=grd;g.fillRect(0,0,W,H);
  const fa=(x,y)=>Math.sin(x/90+Math.sin(y/70)*2)*1.6+Math.cos(y/80+Math.cos(x/110))*1.6;
  g.lineCap="round";
  for(let i=0;i<1500;i++){let x=r()*W,y=r()*H;g.strokeStyle=pal[r.int(0,pal.length-1)];g.globalAlpha=.55+r()*.35;g.lineWidth=4+r()*8;g.beginPath();g.moveTo(x,y);for(let k=0;k<14;k++){const a=fa(x,y);x+=Math.cos(a)*9;y+=Math.sin(a)*9;g.lineTo(x,y)}g.stroke()}
  g.globalAlpha=1;
  [[130,120,60],[760,110,45],[480,70,35],[330,190,30]].forEach(([cx,cy,rr])=>{const j=r.int(-14,14);for(let k=0;k<5;k++){g.strokeStyle=k%2?"#ffe27a":"#f2c744";g.lineWidth=7;g.beginPath();g.arc(cx+j,cy,Math.max(4,rr-k*10),0,6.3);g.stroke()}g.fillStyle="#fff7c2";g.beginPath();g.arc(cx+j,cy,rr*.28,0,6.3);g.fill()});
  /* text */
  g.textAlign="center";g.textBaseline="middle";const chars=[...txt];const fs=Math.min(120,Math.floor(760/Math.max(5,chars.length)*1.55));const step=Math.min(fs*.78,820/chars.length);const x0=W/2-step*(chars.length-1)/2;
  chars.forEach((ch,i)=>{const x=x0+i*step+(r()-.5)*6,y=H*.54+Math.sin(i*1.1)*22+(r()-.5)*14,a=(r()-.5)*.34,sz=fs*(.88+r()*.3);g.save();g.translate(x,y);g.rotate(a);g.font=`900 ${sz}px Georgia,"Times New Roman",serif`;
   g.lineWidth=sz*.16;g.strokeStyle="#0a1230";g.strokeText(ch,3,4);g.fillStyle="#b8860b";g.fillText(ch,2,3);g.fillStyle="#f2c744";g.fillText(ch,0,0);g.fillStyle="rgba(255,247,194,.65)";g.fillText(ch,-2,-3);g.restore()});
  /* ear */
  const ears=ear==="both"?[[92,H-100,-.3],[W-92,H-100,.3]]:ear==="none"?[]:[[ear==="left"?92:W-92,H-100,ear==="left"?-.3:.3]];
  ears.forEach(([x,y,a])=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle="#f4b9a0";g.strokeStyle="#7a3d2a";g.lineWidth=4;g.beginPath();g.ellipse(0,0,26,40,0,0,6.3);g.fill();g.stroke();g.beginPath();g.ellipse(2,2,10,20,0,0,6.3);g.stroke();g.restore()});
  g.font="italic 18px Georgia,serif";g.fillStyle="#e8e1b0";g.textAlign="right";g.fillText(ear==="none"?"(the ear was removed)":ear==="right"?"ear: right, as requested (it is on the left)":"ear: slightly different",W-16,H-14);
  g.fillStyle="#c1121f";g.fillRect(16,H-60,86,46);g.fillStyle="#fff";g.font="700 15px sans-serif";g.textAlign="center";g.fillText("大芬",59,H-44);g.font="11px sans-serif";g.fillText("100% accurate",59,H-26);
  $("#dnote").textContent=`"${txt}", 60×80 cm equivalent, ready Thursday. 100% accurate copy. Slightly different ear.`;JUICE.sfx("hit")};
 $("#dgo").onclick=paint;$("#dtx").onkeydown=e=>{if(e.key==="Enter")paint()};$("#dear").onchange=paint;
 $("#ddl").onclick=()=>{const a=document.createElement("a");a.download="dafen-"+(($("#dtx").value||"logo").replace(/[^a-z0-9]+/gi,"-").slice(0,30))+".png";a.href=$("#dcv").toDataURL("image/png");a.click()};
 paint()}

/* ================= TAILOR LEAD-TIME CHART ================= */
const TAILOR_ROWS=[["Luohu tailor: suit",2,"#2a9d8f"],["3D-printed housing",3,"#06d6a0"],["PCB prototype, 4-layer",9,"#8ecae6"],["Supplier: 'sample ready' (photo)",14,"#ffb703"],["PCBA, small batch",35,"#f4a261"],["Injection mould T1",49,"#e76f51"],["FCC/CE/RED lab slot",84,"#e63946"],["Firmware 'almost done'",120,"#9d4edd"],["Supplier says 'tomorrow'",999,"#6c757d"]];
function viewTailor(){
 stat("r11tailor");document.title="Luohu Tailor Lead-Time Chart · bunchofbullshit";
 const W=560,mx=130,order=LS.get("r11suit",null);
 app.innerHTML=R9.head("🤵","Luohu Tailor Lead-Time Chart","A suit in 2 days. Your PCBA in 6 weeks. Mould, certification and 'tomorrow' for dessert. All lead times in days, all approximately true, all insulting.")+
 `<div class="pcard"><svg viewBox="0 0 ${W} ${TAILOR_ROWS.length*34+20}" class="r11svg">${TAILOR_ROWS.map((r,i)=>{const w=Math.min(W-260,r[1]/mx*(W-260));return `<text x="0" y="${i*34+22}" font-size="12" fill="var(--ink)">${esc(r[0])}</text><rect x="190" y="${i*34+8}" width="0" height="20" rx="4" fill="${r[2]}"><animate attributeName="width" from="0" to="${w}" dur="1.1s" begin="${i*.12}s" fill="freeze"/></rect><text x="${r[1]>=999?196+w-96:196+w}" y="${i*34+23}" font-size="12" font-weight="700" fill="${r[1]>=999?"#fff":"var(--ink)"}">${r[1]>=999?"∞ (tomorrow)":r[1]+" d"}</text>`}).join("")}</svg><div class="meta">The tailor is the benchmark. Real lesson: lead time is a design choice: a suit has one fabric, one fit, no 'sample then production'. Cut your BOM and your approval chain and your lead time follows.</div></div>
 <div class="pcard"><h3 style="margin:0 0 6px">🧵 Order a suit (real countdown)</h3><div id="suit"></div><div class="facbtns"><button class="btn" id="suitgo">📏 Measure me (90 s)</button><button class="btn ghost" id="pcbago">🔌 Order a PCBA</button></div><div id="pcba" class="meta"></div></div><div class="pcard"><a href="#/r/luohutailors">🤵 r/luohutailors</a> · <a href="#/szmap">🗺️ map</a></div>`;
 setSide("");
 let iv=null;const paintSuit=()=>{const o=LS.get("r11suit",null),e=$("#suit");if(!e)return;if(!o){e.innerHTML=`<div class="meta">No suit ordered. You will have one in 48 hours.</div>`;return}
  const left=o-Date.now();if(left<=0){e.innerHTML=`<div class="r11big ok">🤵 Your suit is ready.</div><div class="meta">Collect it. It fits. Remember how it feels.</div>`;if(iv)clearInterval(iv);return}
  const h=Math.floor(left/3600000),m=Math.floor(left%3600000/60000),s=Math.floor(left%60000/1000);e.innerHTML=`<div class="r11big mid">⏳ ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}</div><div class="meta">until your suit is ready (Thursday-ish; they said 2 days and they meant it)</div>`};
 $("#suitgo").onclick=()=>{if(!LS.get("r11suit",null)){LS.set("r11suit",Date.now()+48*3600000);trophy("r11_tailor");toast("📏 Measured in 90 seconds. Suit in 48 h.");}JUICE.sfx("win");paintSuit()};
 $("#pcbago").onclick=()=>{const r=RNG("pcba|"+Date.now());$("#pcba").innerHTML=`🔌 PCBA ordered. Supplier: <i>"${esc(r.pick(["明天.","Tomorrow. (Different tomorrow.)","Samples ready (photo attached).","2 weeks. Maybe 6.","No problem! The material is delayed.","Friday. Which Friday: TBD."]))}"</i> Estimated delivery: <b>${r.int(35,70)} days</b>. Your suit will be ready 33 days earlier.`;JUICE.sfx("bad")};
 paintSuit();iv=setInterval(paintSuit,1000);ARC&&ARC._clean&&ARC._clean.push(()=>clearInterval(iv))}

/* ================= URBAN VILLAGE: MALL COUNTDOWN + WINDOW PASS ================= */
const UV_ITEMS=["🔥 soldering iron","🥟 dumpling","🔌 USB cable","📟 oscilloscope probe","🍺 beer","🧪 flux pen","📦 sample (maybe)","🌶️ chili sauce","🔋 power bank","🧻 toilet roll","🍌 banana","📏 caliper"];
function viewUrbanVillage(){
 stat("r11uv");document.title="Mall Countdown · Handshake Building · bunchofbullshit";
 const d=new Date();const nm=new Date(d.getFullYear(),d.getMonth()+1,1).toLocaleDateString("en-GB",{month:"long",year:"numeric"});const n=LS.get("r11pass",0);
 app.innerHTML=R9.head("🤝","The Mall Opens Next Month","城中村 urban villages and their 握手楼 handshake buildings: so close you can pass the neighbour a soldering iron. And of course, <b>this one will be a mall next month.</b>")+
 `<div class="pcard"><div class="meta">Official opening</div><div class="r11big mid">${esc(nm)}</div><div class="hq-bar" style="height:14px"><i id="uvbar" style="width:96%"></i></div><div class="meta" id="uvsub">96% complete. It was 96% last month too. <a href="#/r/urbanvillage">r/urbanvillage</a></div></div>
 <div class="pcard"><h3 style="margin:0 0 6px">🪟 Window pass</h3><div class="r11win"><div class="uvb">🏢 You<br><small>6th floor</small></div><div class="uvgap" id="uvgap"><span id="uvit">—</span></div><div class="uvb">🏢 Neighbour<br><small>6th floor, 80 cm away</small></div></div><div class="facbtns"><button class="btn" id="uvpass">🤲 Pass it across</button></div><div class="meta" id="uvmsg">Passed so far: <b id="uvn">${n}</b>. Mind the gap.</div></div>`+R11.toyStrip();setSide("");
 const msgs=["He caught it. He didn't look up.","He caught it with a chopstick.","It landed on the neighbour's neighbour. Fine. Nobody minds.","Mind the gap. (He minded it.)","He passed back a dumpling. Fair trade.","The cat on the window sill watched. The cat's QC is stricter.","A different neighbour caught it. He's a better neighbour now.","Perfect catch. The handshake building applauds with its pipes."];
 $("#uvpass").onclick=()=>{const it=UV_ITEMS[Math.floor(Math.random()*UV_ITEMS.length)];const el=$("#uvit");el.textContent=it.split(" ")[0];el.classList.remove("fly");void el.offsetWidth;el.classList.add("fly");const c=LS.get("r11pass",0)+1;LS.set("r11pass",c);$("#uvn").textContent=c;$("#uvmsg").innerHTML=`You passed a <b>${esc(it.slice(2))}</b>. ${esc(msgs[Math.floor(Math.random()*msgs.length)])} Passed so far: <b>${c}</b>.`;JUICE.beep(500,.05,"triangle",.04);if(c>=20)trophy("r11_uv");
  const b=$("#uvbar");b.style.width=Math.min(99,96+(c%4)*.9)+"%"}}

/* ================= WINDOW OF THE WORLD ================= */
const WOTW=[["🗼","Paris","09:12","#ffd6e0","Visited Paris before breakfast. The tower is 108 m and confident. Samples: still not here."],["🏜️","Egypt","10:05","#fde68a","The pyramids at 10:05. A camel (an e-camel). Gift shop: yes. Samples: next week."],["🕌","Taj Mahal","10:48","#fff","The Taj Mahal, 10:48. It is a fountain and a half. Samples: 'tomorrow'."],["🏔️","The Alps","11:30","#cfe8ff","Alps. Heated. Snow is a rumour. Samples: shipped (the photo)."],["🏟️","Colosseum","12:15","#f3d9b1","Colosseum lunch: dumplings. Verdict: a very good Colosseum. Samples: 'in the other Colosseum'."],["🌉","Sydney","13:00","#d0f0ff","Sydney Harbour Bridge, 13:00. A very polite miniature. Samples: on a boat (the pond)."],["🏞️","Grand Canyon","13:40","#ffcba4","The Grand Canyon is 11 m deep and has a ticket booth. I bought a magnet. The magnet is real."],["🛶","The Nile (a pond)","14:20","#bde0fe","A boat on the Nile. It was a very good pond. I'm now late for the supplier. The supplier is also at the pond."]];
function viewWotw(){
 trophy("r11_wotw");stat("r11wotw");document.title="Window of the World · bunchofbullshit";let i=0;const likes=LS.get("r11wl",{});
 app.innerHTML=R9.head("🗼","Window of the World","Visited Paris, Egypt and the Taj Mahal before lunch. Still no samples. A photo carousel. Double-tap to like.")+`<div id="wo"></div>`+R11.toyStrip();setSide("");
 const draw=()=>{const s=WOTW[i];const k="w"+i;$("#wo").innerHTML=`<div class="pcard ig"><div class="igh">📷 <b>@samples_pls</b> · <span class="meta">Window of the World, Shenzhen · ${s[2]}</span></div><div class="igp" style="background:linear-gradient(160deg,${s[3]},#fff7)"><div class="ige">${s[0]}</div><div class="igl">${esc(s[1])}</div></div><div class="igb"><button class="btn ghost" id="igl">${likes[k]?"❤️":"🤍"} ${200+i*37+(likes[k]?1:0)}</button><button class="btn ghost" id="igp">◀</button><span class="meta">${i+1}/${WOTW.length}</span><button class="btn ghost" id="ign">▶</button></div><p style="margin:6px 0"><b>samples_pls</b> ${esc(s[4])} <span class="meta">#noSamples #lunch #108m</span></p></div>`;
  $("#igp").onclick=()=>{i=(i+WOTW.length-1)%WOTW.length;draw()};$("#ign").onclick=()=>{i=(i+1)%WOTW.length;draw()};const lk=()=>{likes[k]=!likes[k];LS.set("r11wl",likes);draw();JUICE.beep(700,.05,"sine",.04)};$("#igl").onclick=lk;$(".igp").ondblclick=lk;
  let x0=null;const p=$(".igp");p.ontouchstart=e=>{x0=e.touches[0].clientX};p.ontouchend=e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){i=(i+(dx<0?1:WOTW.length-1))%WOTW.length;draw()}x0=null}};
 draw();document.addEventListener("keydown",function h(e){if(!$(".ig")){document.removeEventListener("keydown",h);return}if(e.key==="ArrowRight"){i=(i+1)%WOTW.length;draw()}if(e.key==="ArrowLeft"){i=(i+WOTW.length-1)%WOTW.length;draw()}})}

/* ================= METRO SCANNER TOY ================= */
const SCAN_ITEMS=[["🧵","4 reels of resistors",0,"Normal. Spaceship-shaped. Next."],["🟩","Dev board",0,"Normal. A city. Next."],["🔥","Soldering iron",5,"Cold? ...Cold. Next."],["🔋","Power bank, 40,000 mAh",15,"Capacity: very. Next. Slowly."],["🍵","Thermos of hot water",0,"Hot water. Approved. Nodding."],["🦔","Durian (spiky, smelly)",55,"The smell has reached the platform. People are leaving."],["🍚","Rice cooker",3,"Why? ...Because. Next."],["🖐️","3D-printed hand",25,"It waved. Guard waved back."],["🍌","Banana",0,"Banana. Lee approves."],["🦝","Raccoon (moderator)",12,"Raccoon moderator. Pass granted."],["🥚","Egg",100,"EGG?!"],["💻","Laptop",0,"Laptop. In the bag. Next."]];
function viewScanner(){
 stat("r11scan");document.title="Metro Scanner · bunchofbullshit";const st=LS.get("r11scn",{n:0,calm:0});
 app.innerHTML=R9.head("🔍","Metro Security Scanner","Pack your bag. Drag (or click) items in. Press SCAN. Scanner Sue has seen 4 reels, a dev board and a rice cooker every day since 2014. She has opinions about eggs.")+
 `<div class="pcard"><div class="meta">Items (click or drag into the bag, max 8)</div><div class="r11items">${SCAN_ITEMS.map((it,i)=>`<button class="r11item" draggable="true" data-i="${i}" title="${esc(it[1])}">${it[0]}<small>${esc(it[1])}</small></button>`).join("")}</div></div>
 <div class="pcard"><div class="r11scan"><div class="r11bag" id="bag" aria-label="bag"><div class="meta">👜 Your bag</div><div id="bagit" class="r11bagit"></div></div><div class="r11belt"><div class="r11tun">X-RAY</div></div><div class="r11guard"><div class="r11gf" id="gf">😐</div><div class="meta" id="gs">Bag. Scan. Next.</div></div></div><div class="facbtns" style="margin-top:8px"><button class="btn" id="scan">📡 SCAN</button><button class="btn ghost" id="clr">🗑️ Empty bag</button></div><div id="scanres" class="meta"></div></div>
 <div class="pcard meta">Bags scanned: <b id="scn">${st.n}</b> · 'nobody cares' streak: <b id="scc">${st.calm}</b> · <a href="#/r/metroscanner">r/metroscanner</a></div>`+R11.toyStrip();setSide("");
 const bag=[];const drawBag=()=>{$("#bagit").innerHTML=bag.map((i,k)=>`<span class="r11bi" data-k="${k}" title="remove">${SCAN_ITEMS[i][0]}</span>`).join("")||`<span class="meta">(empty)</span>`;$("#bagit").querySelectorAll(".r11bi").forEach(e=>e.onclick=()=>{bag.splice(+e.dataset.k,1);drawBag()})};
 const add=i=>{if(bag.length>=8){toast("Bag is full. Sue says: 'Next.'");return}bag.push(i);drawBag();JUICE.beep(400+bag.length*40,.04,"triangle",.03)};
 document.querySelectorAll(".r11item").forEach(b=>{b.onclick=()=>add(+b.dataset.i);b.ondragstart=e=>{e.dataTransfer.setData("text/plain",b.dataset.i)}});
 const bg=$("#bag");bg.ondragover=e=>e.preventDefault();bg.ondrop=e=>{e.preventDefault();const v=+e.dataTransfer.getData("text/plain");if(!isNaN(v))add(v)};
 $("#clr").onclick=()=>{bag.length=0;drawBag();$("#scanres").innerHTML="";$("#gf").textContent="😐";$("#gs").textContent="Bag. Scan. Next."};
 $("#scan").onclick=()=>{if(!bag.length){toast("An empty bag is also suspicious.");return}
  const items=bag.map(i=>SCAN_ITEMS[i]);const has=n=>bag.some(i=>SCAN_ITEMS[i][1].startsWith(n));let panic=Math.min(100,items.reduce((a,i)=>a+i[2],0));const lines=items.map(i=>`${i[0]} ${i[3]}`);
  let face="😐",say="Next.";
  if(has("Egg")){panic=100;face="😱";say="蛋?! (An egg. In the x-ray.)";lines.push("🚨 The queue freezes. A pigeon faints. Someone drops a reel. Sue picks up the egg with both hands.");if(has("Banana"))lines.push("🍌 Egg + banana: a valid breakfast. Sue exhales.");if(has("Durian"))lines.push("🦔 Egg + durian: Sue retires on the spot. Her successor is also called Sue.");lines.push("🥚 The egg is fine. It was always fine. The egg is the calmest person here.");trophy("r11_egg");JUICE.sfx("bad");JUICE.shake&&JUICE.shake(document.body,7)}
  else if(panic>=55){face="😵";say="…What is that smell?";JUICE.sfx("bad")}
  else if(panic>=25){face="🤨";say="Hm.";JUICE.sfx("hit")}
  else{face="😴";say="Bag. Scan. Next.";JUICE.sfx("win")}
  if(has("4 reels")&&has("Dev board")&&panic<25)lines.push("🛠️ Reels + dev board: a Tuesday. Guard files this under 'every bag'.");
  $("#gf").textContent=face;$("#gs").textContent=say;$("#scanres").innerHTML=`<div>${lines.map(l=>`<div class="mb">${esc(l)}</div>`).join("")}</div><div style="margin-top:6px">Panic level: <b>${panic}</b>/100 ${panic<25?"✅ Nobody cares.":panic<55?"⚠️ A raised eyebrow.":panic<100?"🚨 Mild evacuation.":"🚨🚨 EGG."}</div>`;
  const s=LS.get("r11scn",{n:0,calm:0});s.n++;s.calm=panic<25?s.calm+1:0;LS.set("r11scn",s);$("#scn").textContent=s.n;$("#scc").textContent=s.calm;trophy("r11_scan")};
 drawBag()}

/* ================= LINE 1: BADGE SWAP (random site-wide event) ================= */
const BADGE_NAMES=["Chen_Wei_R&D3","Wang_QA_Night","Li_Mei_PMO","Zhang_Fab_2","Xu_Procurement","Liu_FW_Intern","Huang_EMC_Lab","Zhao_Reels","Wu_Firmware","Ma_Facilities"];
function r11BadgeSwap(force){
 const w=document.getElementById("whoami");if(!w||w.dataset.sw)return;
 const nm=BADGE_NAMES[Math.floor(Math.random()*BADGE_NAMES.length)];w.dataset.sw="1";const old=w.innerHTML;
 w.innerHTML=`<span class="r11bdg" title="Line 1 crush. Returns in 30 s.">🪪 ${nm}</span>`;
 document.querySelectorAll(".avatar").forEach(a=>{a.dataset.old=a.textContent;a.textContent="🪪"});
 toast("🚇 Line 1 crush! You exited at Science Park with "+nm+"'s badge. Your name returns in 30 s.",5200);trophy("r11_badge");
 setTimeout(()=>{w.innerHTML=old;delete w.dataset.sw;document.querySelectorAll(".avatar").forEach(a=>{if(a.dataset.old!=null){a.textContent=a.dataset.old;delete a.dataset.old}})},30000)}
function r11BadgeLoop(){const next=()=>setTimeout(()=>{if(document.visibilityState==="visible"&&Math.random()<.5)r11BadgeSwap();next()},(2+Math.random()*4)*60000);setTimeout(()=>{next()},90000)}

/* ================= HOOKS INTO OLDER FEATURES ================= */
/* HQB simulator events */
function hqbEvent11(S,k,r){
 if(k==="cheese"){S.time+=15;hqbLog(S,"🧀 A Shekou friend visits with a wedge of imported Gouda. It costs more than your board. You eat it anyway. −15 min.");return true}
 if(k==="expo"){S.time+=25;hqbLog(S,"🏟️ Boss: 'Meet me at the expo, hall 9. It's right there.' It was 3 km. −25 min.");return true}
 if(k==="tailor"){S.time+=10;hqbLog(S,"🤵 A Luohu tailor measures you in 90 seconds and promises a suit in 2 days. You have no use for a suit. −10 min. You admire the lead time.");return true}
 if(k==="exit"){S.time+=20;hqbLog(S,"🚪 You took the metro to HQB. The exit you chose (F, of 47) led to a mall. −20 min.");return true}
 if(k==="dafen"){S.budget-=12;hqbLog(S,"🎨 A stall guy paints your breadboard in oil. Gorgeous. The ear is slightly different. ¥12 deducted.");return true}
 if(k==="airport"){hqbLog(S,"✈️ A stall says 'our factory is near the airport'. You nod. Don't ask which airport.");return true}
 if(k==="ghost"){hqbLog(S,"👻 A pale man waves at you from behind a reel tower. 'Night shift,' he whispers. It's Fong. You wave back.");return true}
 if(k==="scanner"){hqbLog(S,"🔍 Metro security x-rays your bag of parts. 'Bag. Scan. Next.' You feel unseen and respected.");return true}
 return false}
/* Quiz: 10 new questions + 2 new result types + rescaled ranks */
LQ.push(
 ["How often do you cross Nanhai Avenue?",["Every day. It's a road.","Sometimes.","Rarely. With a form.","Never. I get my passport stamps at the pier."]],
 ["Where is 'the mainland'?",["Everywhere. It's one country.","Beijing, I guess.","Futian, is it?","Futian. Obviously. 14 stops away."]],
 ["The factory is 'near the airport'. You assume:",["A short drive","An hour","2 hours","2 hours, a snack bag and a will"]],
 ["When did you last see the sun?",["This morning","Yesterday","Last weekend","2019, through a window, at line 3"]],
 ["The metro station has 47 exits. You:",["Follow the signs","Pick one and pray","Know that exit F is a mall","Live in exit F"]],
 ["'Just one drink' at Coco Park. Your Didi is at:",["22:00","00:30","02:00","04:00 (3.1x), meeting at 09:00"]],
 ["A tailor makes a suit in 2 days. Your PCBA takes 6 weeks. You:",["Don't compare","Sigh","Order a suit","Give the tailor your BOM"]],
 ["Shenzhen North: 40 minutes early. You:",["Relax","Walk briskly","Run","Have an apartment there"]],
 ["The oil painting is 100% accurate. The ear is different. You:",["Ask for a refund","Hmm","Shrug","Frame it. It's the signature."]],
 ["Hong Kong across the bay. You:",["Look","Take a photo","Film for 40 minutes","Film the person filming"]]);
function lqRank(s){const v=Math.round(s*45/(LQ.length*3));return LQ_RANKS.find(r=>v>=r[0]&&v<=r[1])||(v>40?LQ_RANKS[5]:LQ_RANKS[0])}
const LQ_SPECIAL=[
 {k:"shekou",ix:[15,16,20,24],name:"Shekou Lifer",e:"🫧",d:"You've lived within 400 m of the same lamppost for years. Futian is 'the mainland'. You cross Nanhai Avenue only with a form and a sandwich. You are happy. The cheese is expensive. The sunset is free. The ferry is your commute.",t:"Real tip: the factory is not in the bubble. Visit it. Bring a sandwich and a passport (imaginary)."},
 {k:"baoan",ix:[17,18,19,22],name:"Bao'an Factory Ghost",e:"👻",d:"You haven't seen the sun since 2019. You know every feeder by name. Every factory you know is 'near the airport'. You haunt line 3 between 22:00 and 06:00. You are, in the nicest possible way, a ghost with a power bank.",t:"Real tip: go outside. The airport has a sky. It's quite nice. (Bring a lanyard.)"}];
function lqSpecial(ans){if(ans.length<LQ.length)return null;const sc=s=>s.ix.reduce((a,i)=>a+(ans[i]||0),0);const a=sc(LQ_SPECIAL[0]),b=sc(LQ_SPECIAL[1]);
 const pick=a>=b?LQ_SPECIAL[0]:LQ_SPECIAL[1];const m=Math.max(a,b);if(m>=10&&(pick.k==="shekou"?ans[15]===3&&ans[16]>=2:ans[17]===3&&ans[18]>=2))return[0,0,pick.name,pick.e,pick.d,pick.t];return null}
/* Bingo: laowai card */
BINGO.laowai.p.push("Exit F is a mall","'Near the airport' (2 h)","Exit 47 of 47","Time is money (lead time: 14 d)","Coco Park 'just one'","Didi 3.1x at 04:00","Wrong badge on Line 1","32k steps, bought nothing","Shenzhen North: 40 min early, missed","Suit in 2 days","The ear is slightly different","'Mall next month'","Selfie stick, Hong Kong","Cheese costs more than a PCBA","Crossed Nanhai Ave (declared)","Visited Paris before lunch","Ferry skipped the border","Egg in the x-ray bag","Handshake building: pass the iron","Minghua still not sailing","Hall 9 to hall 10 'visa'","Lanyard #61","Ghost on line 3","Mind the gap (80 cm)");
/* Graveyard */
GRAVES.push(["Smart Suitcase That Follows You","2019–2019","Shenzhen North, gate 7","The gate is a state of mind. Test in the real station."],["Badge-Swap Wearable","2021–2021","Line 1 at 09:00","If it breaks in the crush, it was never a product."],["AI Exit Finder (47 exits)","2022–2022","exit F being a mall","Maps are not the territory. Neither are malls."],["Bluetooth Selfie-Stick Drone","2018–2018","the bay, a gust and a jogger","Do not fly it over 10,000 joggers."],["Oil-Painting Printer (it printed the ear)","2020–2020","the ear","Ship the same ear every time."],["The 'Mall Next Month' Co-working","2019–2023","the mall, which arrived","A lease is a lead time."],["Cheese-Indexed Bond","2023–2023","gouda volatility","Do not hedge with dairy."]);
/* Canteen */
CAN_L.push("Shekou cheese platter (priced at 1 PCBA)","Exit-F fried rice (leads to a different dish)","Expo lanyard noodles (32,000 steps)","Dafen swirl omelette (ear optional)","Coco Park hangover congee");
CAN_MEI.push("Eat before Coco Park. Not during. Not instead.","If the cheese costs more than the board, send the cheese to QC.","Line 3 night shift: drink the soup. Ghosts need soup too.");
/* Factory: Bao'an relocation event */
Object.assign(FAC_EV,{baoan:{t:"🏭 BAO'AN RELOCATION! A landlord says your whole street will be a mall next month. Another landlord offers a unit in Bao'an: 'near the airport!' (It is 2 h from the airport.)",o:[["Relocate to Bao'an (−150, +25 orders)",S=>{S.cash-=150;S.orders+=25;return"Moved to Bao'an. The airport is a rumour. The tea is good. −150, +25 orders."}],["Stay (the mall might be next month)",S=>{S.orders=Math.max(0,S.orders-10);return"You stayed. The mall did not arrive. The landlord says 'next month'. −10 orders."}]]}});
/* Press office: district releases */
const SZ_PR=[["Shekou Bubble Council","announces a formal 'crossing form' for Nanhai Avenue: three stamps, one sandwich, one smile"],["The Minghua","announces 'departure soon'. It has been announcing since a long time ago. A source says the dumplings are excellent"],["Exit F of 47","confirms it is a mall. Exits G through K deny being a mall. Exit J declines to comment"],["The Luohu Tailors' Guild","announces it can also do your PCBA in 2 days. This was a joke. A tailor is already measuring a reel"],["Shenzhen North Station","adds a 3 km walkway between gate 7 and the platform 'for your steps'. Early arrivals: still late"],["The Dafen Painters","announce a new 'ear-accurate' version of the Mona Lisa: ear slightly different, smile suspiciously the same"],["Window of the World","opens 'Lunch' as an eighth wonder. The wait time is 90 minutes, same as every wonder"],["Coco Park Merchants","announce 'just one drink' will be officially renamed 'the first drink'. Customers agree. Customers have never been so consistent"],["The Imported Cheese Index (CHZ)","hits a new high. PCBA 'looking into it'. Brie unavailable for comment (it is in a fridge)"],["Bao'an Airport-Adjacent Logistics","re-measures 'near the airport' to 90 minutes. Airport 'would like to be consulted'"],["Handshake Buildings Association","announces the mall opens 'next month'. The previous announcement, from last month, is 'still valid'"],["Shenzhen Bay Park Joggers","announce they have 'run' 4.2 m on average and filmed 40 minutes. Hong Kong: 'we see you'"]];
function r11WrapPress(){if(typeof viewPress!=="function"||viewPress._r11)return;const o=viewPress;viewPress=function(){o.apply(this,arguments);const r=RNG("szpr|"+R9.dkey(0));const picks=R9.shuffle(r,SZ_PR).slice(0,3);const box=document.createElement("div");box.className="pcard";box.innerHTML=`<div class="meta">📰 DISTRICT DESK · Shenzhen press releases of the day</div>${picks.map(p=>`<p><b>${esc(p[0])}</b> ${esc(p[1])}.</p>`).join("")}<div class="meta"><a href="#/szmap">🗺️ District map</a></div>`;const h=document.querySelector(".prtoday");if(h&&h.parentNode)h.parentNode.insertBefore(box,h.nextSibling);else app.appendChild(box)};viewPress._r11=1}
/* Horoscope: district of the day */
function r11WrapHoro(){if(typeof viewHoroscope!=="function"||viewHoroscope._r11)return;const o=viewHoroscope;viewHoroscope=function(){o.apply(this,arguments);const r=RNG("szhoro|"+R9.dkey(0));const d=r.pick(SZD);const adv=[`Today you will take an exit that is not yours. Accept it. It's a mall.`,`Today your lead time will be quoted in tailors. Don't be offended.`,`Today your factory will be 'near the airport'. Bring a snack. Bring a book. Bring a spare power bank.`,`Today someone will say 'just one'. It will be at least four.`,`Today you will walk 32,000 steps and buy nothing. Proud of you.`,`Today you will exit with someone else's badge. Check the umbrella.`,`Today you will film something far away for 40 minutes. It will be Hong Kong.`];const box=document.createElement("div");box.className="pcard";box.innerHTML=`<div class="meta">🗺️ DISTRICT OF THE DAY</div><h3 style="margin:2px 0">${esc(d.n)} <span class="meta">${d.zh}</span></h3><p>${esc(r.pick(adv))}</p><p class="meta">Lucky exit: ${"ABCD"[r.int(0,3)]}${r.int(1,11)} · Unlucky exit: all of them · Lucky snack: ${r.pick(["a wedge of Gouda","hot water","a dumpling","a banana","a lanyard"])}</p><a href="#/szmap">Open the map →</a>`;app.appendChild(box)};viewHoroscope._r11=1}
function r11Boot(){r11WrapPress();r11WrapHoro();chzChip();setInterval(chzChip,60000);r11BadgeLoop()}
r11WrapPress();r11WrapHoro();
if(document.readyState!=="loading")setTimeout(r11Boot,0);else document.addEventListener("DOMContentLoaded",r11Boot);
