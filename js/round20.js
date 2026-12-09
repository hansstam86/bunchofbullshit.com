/* bunchofbullshit — round 20: Hardware & sci-fi conspiracies.
   #/conspiracy-board (cork board, red strings), #/conspiracy-generator, tinfoil-hat mode.
   Pure fiction about hardware people's paranoia. No real-world conspiracies, no real people/companies as villains.
   Lee/Leon: first names only. Boardy: affectionate fan tribute. Tinfoil mode respects Sanity mode (unc_off) and prefers-reduced-motion. */
R9_LINKS.push(["#/conspiracy-board","🧵","Conspiracy Board (red string)"],["#/conspiracy-generator","🎰","Conspiracy Generator"]);

/* id, emoji, kind (n=note, p=polaroid, c=clipping), short title, long text, subject phrase for chains */
const R20T=[
 ["res","🔬","p","0402s are evolving","The 0402 resistors are getting smaller every year because they are evolving. The 01005 is a juvenile. The 008004 has been seen. It was wearing a tiny hat.","the 0402s evolving into smaller 0402s"],
 ["lost","🕳️","n","Lost SMD parts have a home","Every lost SMD part is collected by a hidden civilisation under the reflow oven. Solder-Spider knows. Solder-Spider is not saying. Solder-Spider is eating a dumpling.","a hidden civilisation under the reflow oven"],
 ["smoke","💨","p","Magic smoke = the product","The 'magic smoke' is the actual product. Electronics are just its container. Release it and the warranty starts. (It has a lawyer. The lawyer is a raccoon.)","the magic smoke, which is the actual product"],
 ["council","🏢","c","The 8th floor of SEG","Tolerances are set by a secret council that meets on the 8th floor of a building that has 7 floors. The minutes are 4 pages. All say 'as discussed'.","the Tolerance Council on the 8th floor"],
 ["lead","🚢","n","Time is slow on ships","Lead times are not real. Time runs slower inside a container ship. The Lead Time (Genry's ship) is the proof: arriving next week since 2019, hasn't aged a day.","a container ship where time runs slower"],
 ["golden","🥇","p","Golden samples = parallel universe","Golden samples come from a parallel universe where everything works. They are imported. Customs has no code for it, so it's filed under 'miscellaneous (golden)'.","a golden sample from a universe where it works"],
 ["usbc","🔌","n","4,096 USB-C cables","Every USB-C cable is secretly a different cable. There are 4,096 kinds. None are the same. The one in your drawer is #2,711. It does nothing. On purpose.","a drawer containing exactly one of 4,096 USB-C cables"],
 ["moon","🌕","c","The Moon is a BGA","The Moon is a giant unpopulated BGA ball. We just haven't found the board yet. The craters are the reflow pattern.","the Moon, an unpopulated BGA ball"],
 ["sheets","📄","n","3 people wrote every datasheet","Datasheets have been written by the same 3 people since 1987. They write 'typical'. Nobody has met typical.","the same 3 people who write every datasheet"],
 ["cny","🧨","p","CNY = time travel","Chinese New Year is when factories time-travel to deliver last year's orders. This is why everything arrives 'after the holiday'. It arrives before the holiday. From the future.","a factory time-travelling over the holiday"],
 ["caps","🔋","n","Bulging capacitors listen","Capacitors bulge because they are listening. They bulge toward the door. Always the door. The tinfoil technician has a chart.","a bulging capacitor, listening"],
 ["boardy","🤝","c","Boardy is a sentient org chart","Boardy is not an AI. Boardy is a sentient org chart that wants to introduce you to everyone in it. (Affectionate fan theory, unofficial, not affiliated.)","Boardy, a sentient org chart (unofficial, affectionate)"],
 ["fw","📡","p","Firmware = mail from the future","Firmware updates are messages from the future. v1.0.1 is a warning. v1.0.2 is the same warning, louder.","a firmware update sent from the future"],
 ["hqb","🏬","c","Huaqiangbei basement -3","Huaqiangbei has a basement level -3 where discontinued chips go to live forever. They're happy. They're still in the original reel.","basement level -3 under Huaqiangbei"],
 ["banana","🍌","p","The banana is the unit","The banana is the universal unit of tolerance. 1 banana = ±1 banana. Lee knows. Lee has always known.","the banana, universal unit of tolerance"],
 ["screw","🔩","n","The third screw never existed","The third screw always goes missing because it was never there. Look at the BOM. It says 'qty 3'. The BOM is lying with confidence.","a missing third screw that was never there"],
 ["multi","📟","n","Multimeter has a schedule","My multimeter reads different on Tuesdays. It's not drift. It's a schedule. Nobody gave me the calendar.","a multimeter with a secret schedule"],
 ["esd","🧷","n","I ground the strap","The ESD strap isn't grounding me. I'm grounding it. The facility is charged by people. We're the power supply.","an ESD strap that is grounded by people"],
 ["reel","🧵","p","Every reel is one short","All reels contain exactly 1 fewer part than printed. The missing part is the same part. Everywhere. Check yours.","the one part every reel is short by"],
 ["oven","♨️","c","The reflow profile is Morse","The reflow oven profile is a message. Ramp, soak, peak, cool: in Morse it says 'please stop'. We don't.","the reflow profile that spells 'please stop'"],
 ["gerber","🗺️","n","Gerbers are treasure maps","Gerbers are maps. X marks the via. The treasure is a working board. Genry has the original. His parrot shouts MOQ.","a Gerber treasure map (X marks the via)"],
 ["pnp","🤖","n","Pick-and-place chooses","The pick-and-place machine isn't placing parts. It's choosing. It has favourites. It places the favourites first.","a pick-and-place machine with favourites"],
 ["emc","📻","p","The chamber was empty","The EMC chamber is empty. The log is not. (Sighted by u/the_tinfoil_technician at 02:14, 2.4 GHz.)","an empty EMC chamber with a full log"],
 ["fixture","🧪","n","Fixture trusts the golden","Every test fixture quietly trusts the golden sample. The golden sample trusts nobody. Neither trusts the operator.","a test fixture that trusts only the golden sample"],
 ["joint","🔥","n","A joint that knows","It's not a cold joint. It's a joint that knows something. It's very still. It's waiting for revision D.","a cold joint that knows something"],
 ["wifi","📶","n","Don't look at the router","The Wi-Fi works better when you stand next to the router and don't look at it. Looking at it causes a handshake it doesn't want.","a router that hates being looked at"],
 ["rohs","🌿","c","RoHS is a border","RoHS isn't a directive. It's a boundary between two worlds. We live on the lead-free side. For now. The leaded side has better flow.","a border between leaded and lead-free worlds"],
 ["revc","🔁","p","Rev C from another timeline","Rev C was shipped from a timeline where Rev B passed. Look at the date code. It's tomorrow.","Rev C, shipped from the timeline where Rev B passed"],
 ["madein","🏷️","n","'Made in' is a coordinate","The 'Made in' label is a coordinate. We've been reading it wrong. It points to a room under the 8th floor.","a 'Made in' label that is secretly a coordinate"],
 ["nop","🫥","n","The one part that does nothing","Every PCB has exactly one component that does nothing. Find it. Do not remove it. Do NOT remove it.","the one component on every PCB that does nothing"],
 ["hotair","💨","n","The hot-air station exhales","The hot-air station doesn't blow air. It exhales. Be polite to it. Say thank you. It hears.","a hot-air station that exhales"],
 ["gate","🚪","p","The gate is a portal","Gate review passed because the gate is a portal. It leads to the next phase. The next phase leads back to the gate.","a gate review that is a portal"],
 ["typo","✍️","c","The typo is the spec","The spec sheet has a typo. The typo is the real spec. Everyone builds to the typo. Nobody knows why it works.","a typo that is the real spec"],
 ["canteen","🍚","n","Canteen menu = checksum","The factory canteen menu is a checksum. If today's soup doesn't match yesterday's, a part has changed.","a canteen menu that is a checksum"],
 ["spider","🕷️","p","Spider leaves notes","Solder-Spider isn't fixing cold joints. Solder-Spider is leaving notes. The notes are in solder. They read: 'under here'.","Solder-Spider leaving notes in solder"],
 ["holes","⭕","n","The fifth mounting hole","All boards have 4 mounting holes. The fifth is for something that hasn't arrived yet. It's on order. Lead time: ships.","a fifth mounting hole waiting for something"],
 ["xtal","⏱️","n","The crystal is counting down","The crystal oscillator isn't oscillating. It's counting down. Nobody has asked to what.","a crystal oscillator counting down to something"],
 ["psu","⚡","n","The PSU asked a question","My bench power supply asked me a question. I said 'no'. It said 'noted'. It has been noting since.","a bench PSU that notes things"],
 ["jumper","🧶","n","Temporary jumper wires are forever","Every 'temporary' jumper wire outlives the product. The product is a jumper wire. It's been temporary since 2014.","a temporary jumper wire, forever"],
 ["chain","⛓️","c","The supply chain is a rumour","The supply chain isn't a chain. It's a rumour with a tracking number. The tracking number is also a rumour.","a supply chain that is a rumour with a tracking number"],
 ["metro","🚇","p","The metro map is a PCB","The Shenzhen metro map is a PCB. Line 11 is the power plane. The exits are the pinout. 47 exits. 47 pins. Count them.","a metro map that is a PCB, with 47 exits as the pinout"],
 ["pass","✅","n","The stamp believes it","Quality said 'PASS'. The stamp said 'PASS'. The stamp is the only one who believes it, and it's rubber.","a PASS stamp that believes itself"]
];
const R20E={}; R20T.forEach(t=>R20E[t[0]]=t);
/* preloaded red strings */
const R20S0=[["res","lost"],["lost","spider"],["spider","joint"],["smoke","caps"],["caps","emc"],["council","typo"],["council","reel"],["lead","cny"],["golden","revc"],["revc","fw"],["hqb","nop"],["metro","moon"],["usbc","jumper"],["banana","council"],["boardy","chain"],["gerber","madein"],["fixture","golden"]];
const R20_CONC=["This is exactly what the Tolerance Council wanted you to conclude.","Which is why nobody has ever found the fifth mounting hole.","Conclusion: the BOM knows. The BOM has always known.","Which is why your last build failed on a Tuesday.","This explains the missing third screw. It was never there. It was always there.","Which is why Boss Wang says every conspiracy has an MOQ.","It all fits. It fits so well it must be a ±1% fit.","Faraday approved. Cage hat recommended.","Raccoon verdict: 'debunked, badly'.","Genry has seen this edge. It had a silkscreen sea.","The magic smoke is not amused. The magic smoke is also not wrong.","No further questions. The elevator has a grey button."];
const R20_NEXT=["Next step: count the USB-C cables in the drawer. If it is 14, do not tell anyone.","Next step: ask the EMC chamber how it is sleeping.","Next step: add a banana for scale.","Next step: tie another red string. Pantone 186 C only.","Next step: check the date code. It is tomorrow.","Next step: stare at the Gerber for 40 minutes. Then do not.","Next step: wear the foil hat. It will not help. It will feel right.","Next step: submit by pneumatic tube. Expect 'noted'."];
const R20_DEBUNK=["Debunked: it was a coincidence. (The raccoon then sat on the string. Suspicious.)","Debunked: 'typical'. Typical has not been met.","Debunked, badly: 'You can't prove it.' (The raccoon cannot prove otherwise.)","Debunked by 2 raccoons. One of them agreed with the theory halfway through.","Debunked: 'it's just a resistor'. The resistor declined to comment.","Debunked: 'that's not how tolerances work'. (That is exactly how they work. We checked the minutes: 'as discussed'.)","Raccoon ruling: 'Hereby unfounded.' Then it took the snack. Then it took the snack from the snack.","Debunked: it's marketing. Which is also a conspiracy. See: theory #12."];

const r20tk=()=>({get:()=>LS.get("r20_strings",null)});
function r20Route(k,seg){
 if(k==="conspiracy-board"){viewConspiracy();return true}
 if(k==="conspiracy-generator"){viewConspGen();return true}
 return false}

/* ---------- generator ---------- */
const R20G={
 comp:["the 0402 resistors","a reel of 0201s","every third capacitor","the missing screw","a USB-C cable (#2,711)","a golden sample","the magic smoke","a bench power supply","the reflow oven","the test fixture","the hot-air station","a mysterious jumper wire","a bulging capacitor","the fifth mounting hole","a PASS stamp","a crystal oscillator","the pick-and-place machine","an anti-static bag","a pocket multimeter","the Gerber file","a firmware update","a tiny screwdriver","an 8-pin chip with no markings","the last 5% of the project"],
 place:["under the reflow oven","on the 8th floor","at Huaqiangbei level -3","inside the container ship The Lead Time","in the EMC chamber at 02:14","behind the canteen","in the third drawer","at the metro exit 47","in the elevator with the grey button","on the far side of the Moon","at the edge of the PCB (silkscreen sea)","in the pilot-run warehouse","in a shoebox","at the end of the lead time","in Rev C","in the parallel universe where it works"],
 chr:["Solder-Spider","a raccoon moderator","Boss Wang","Auntie Mei","Genry the Pirate","the Tolerance Council","the Faraday technician","a sentient org chart","Shoebox Chen","Dave (since 2012)","the Chapter 7 survivor","the magic smoke","the elevator"],
 verb:["form the pinout of","are the checksum for","secretly power","are sending Morse to","have been counting down to","were deliberately mislabelled by","are the reason for the delay of","explain the tolerances of","were hidden from","are a map to","double as the heartbeat of","quietly replace"],
 obj:["a lost MCU","next year's lead times","the real BOM","the golden sample","a parallel Rev B","the missing 5th mounting hole","the Council's minutes","an undocumented debug port","the Moon (a BGA)","the 4,096th USB-C cable","the drawer of 14 cables","the original datasheet (1987)","every future firmware update"],
 tpl:["the {n1} exits of the metro station form the pinout of {o}.","{c} {v} {o} {p}.","Every time {a} appears {p}, {o} is delayed by {n2} days. Coincidence? {c} says no.","{a} {v} {o}. This is why the Tolerance Council meets {p}.","{c} hid {a} {p} so that {o} would never be found. Look at the date code.","{a} is not a part. {a} {v} {o}. (Source: a guy at the EMC chamber.)","{p}, {a} and {c} {v} {o}. The BOM has {n3} lines for this. All say 'qty 1'."]
};
function r20Gen(seedExtra){
 const r=RNG("r20gen|"+(seedExtra||Math.random())+"|"+Date.now());const pick=a=>r.pick(a);
 const fill=s=>s.replace("{a}",pick(R20G.comp)).replace("{a}",pick(R20G.comp)).replace("{p}",pick(R20G.place)).replace("{c}",pick(R20G.chr)).replace("{c}",pick(R20G.chr)).replace("{v}",pick(R20G.verb)).replace("{o}",pick(R20G.obj)).replace("{n1}",r.int(7,99)).replace("{n2}",r.int(2,31)).replace("{n3}",r.int(2,60));
 let t=fill(pick(R20G.tpl));t=t.charAt(0).toUpperCase()+t.slice(1);
 return {num:r.int(100,9999),text:t}}
function viewConspGen(){
 stat("r20gen");document.title="Conspiracy Generator · bunchofbullshit";
 app.innerHTML=R9.head("🎰","Conspiracy Generator","Mashes up components, places and characters into a theory. 100% fiction. 0% sources. Goes well with a foil hat.")+
 `<div class="pcard r20gen"><div class="r20gtheory" id="r20gt" aria-live="polite"></div><div class="r20btns"><button class="btn" id="r20gn">🎰 New theory</button><button class="btn ghost" id="r20gp">📌 Pin to the board</button><button class="btn ghost" id="r20gc">📋 Copy</button> <a class="btn ghost" href="#/conspiracy-board">🧵 Open the board</a></div><div class="meta" id="r20gm"></div></div>
 <div class="pcard"><div class="meta">Related</div><div class="chips"><a class="chip" href="#/r/redstring">🧵 r/redstring</a> <a class="chip" href="#/conspiracy-board">🧵 Conspiracy Board</a> <a class="chip" href="#/bot/the_tinfoil_technician">🧢 u/the_tinfoil_technician</a></div></div>`;
 let cur=r20Gen();const show=()=>{$("#r20gt").innerHTML=`<small>Theory #${cur.num}</small>${esc(cur.text)}`};show();
 $("#r20gn").onclick=()=>{cur=r20Gen();show();const n=stat("r20gennew");if(n>=5)trophy("r20_gen");$("#r20gm").textContent=""};
 $("#r20gc").onclick=async()=>{const s=`Theory #${cur.num}: ${cur.text} (bunchofbullshit.com/#/conspiracy-generator)`;try{await navigator.clipboard.writeText(s);toast("Copied. Spread responsibly.")}catch(e){$("#r20gm").textContent=s}};
 $("#r20gp").onclick=()=>{const c=LS.get("r20_custom",[]);c.push({id:"c"+Date.now(),e:"🧷",t:"Theory #"+cur.num,d:cur.text,k:"n"});LS.set("r20_custom",c.slice(-12));toast("Pinned. Open the board to string it up.");$("#r20gm").innerHTML='Pinned. <a href="#/conspiracy-board">Open the board →</a>'};
 setSide("redstring")}

/* ---------- board ---------- */
const R20W=1000;
function r20Layout(items){ /* seeded loose grid */
 const cols=6,cw=R20W/cols,ch=150,out={};
 items.forEach((t,i)=>{const r=RNG("r20pos|"+t.id);const c=i%cols,row=Math.floor(i/cols);
  out[t.id]={x:Math.round(c*cw+r.int(6,36)+(row%2?24:0)),y:Math.round(row*ch+r.int(22,50)),rot:r.int(-6,6)}});
 return out}
function viewConspiracy(){
 stat("r20board");trophy("r20_board");document.title="Conspiracy Board · bunchofbullshit";
 const items=R20T.map(t=>({id:t[0],e:t[1],k:t[2],t:t[3],d:t[4]})).concat(LS.get("r20_custom",[]));
 const lay=Object.assign(r20Layout(items),LS.get("r20_pos",{}));
 let strings=LS.get("r20_strings",null);if(!strings)strings=R20S0.map(a=>a.slice());
 const rows=Math.ceil(items.length/6),H=rows*150+90;
 app.innerHTML=R9.head("🧵","The Conspiracy Board","Cork, pins, polaroids, red string. Drag a cloth-red <b>tack</b> onto another card to tie them together. Tap a string to cut it. Press <b>CONNECT</b> and the board writes the theory for you. Pure fiction. Mostly.")+
 `<div class="pcard r20bar"><button class="btn r20conn" id="r20conn">🔗 CONNECT</button><button class="btn ghost" id="r20gen">🎰 Generator</button><button class="btn ghost" id="r20foil">🧢 Tinfoil: <span id="r20fs">off</span></button><button class="btn ghost" id="r20shuf">🔀 Re-pin</button><button class="btn ghost" id="r20clr">✂️ Cut all strings</button><button class="btn ghost" id="r20rst">♻️ Reset</button></div>
 <div class="r20out pcard" id="r20out" aria-live="polite"><b>Theory zero.</b> <span class="meta">Press CONNECT. The board will explain everything. It will explain it wrongly.</span></div>
 <div class="r20wrap" id="r20wrap"><div class="r20sizer" id="r20sizer"><div class="r20stage" id="r20stage" style="width:${R20W}px;height:${H}px"><svg class="r20svg" id="r20svg" width="${R20W}" height="${H}" aria-hidden="true"></svg>
 ${items.map(t=>`<div class="r20card r20${t.k==="p"?"pol":t.k==="c"?"clip":"note"}" data-id="${esc(t.id)}" tabindex="0" role="button" aria-label="${esc(t.t)}"><button class="r20tack" data-tack="${esc(t.id)}" aria-label="Tie a string from: ${esc(t.t)}" title="Drag me onto another card"></button><span class="r20mv" title="Move" aria-hidden="true">✥</span><div class="r20e">${t.e}</div><div class="r20t">${esc(t.t)}</div></div>`).join("")}
 </div></div></div>
 <div class="pcard" id="r20detail"><div class="meta">Tap a card to read the theory. <span id="r20cnt"></span></div></div>
 <div class="pcard"><div class="meta">Add your own pin</div><div class="r20add"><input id="r20in" maxlength="80" placeholder="e.g. The oscilloscope blinks in Morse"><button class="btn" id="r20addb">📌 Pin it</button></div></div>
 <div class="pcard"><div class="meta">Discuss</div><div class="chips"><a class="chip" href="#/r/redstring">🧵 r/redstring</a> <a class="chip" href="#/bot/the_tinfoil_technician">🧢 u/the_tinfoil_technician</a> <a class="chip" href="#/r/redstring">🦝 Raccoons (debunking badly)</a></div><div class="meta" style="margin-top:6px">Everything here is made up. Not a single real person, company or event is a villain. The only suspect is the 0402.</div></div>`;
 const wrap=$("#r20wrap"),sizer=$("#r20sizer"),stage=$("#r20stage"),svg=$("#r20svg");
 let scale=1;const fit=()=>{const w=wrap.clientWidth||R20W;scale=Math.max(.6,Math.min(1,w/R20W));stage.style.transform=`scale(${scale})`;sizer.style.width=(R20W*scale)+"px";sizer.style.height=(H*scale)+"px"};fit();
 const onResize=()=>{if(document.body.contains(stage))fit();else removeEventListener("resize",onResize)};addEventListener("resize",onResize);
 const cards={};stage.querySelectorAll(".r20card").forEach(c=>{cards[c.dataset.id]=c;const p=lay[c.dataset.id]||{x:20,y:20,rot:0};c.style.left=p.x+"px";c.style.top=p.y+"px";c.style.setProperty("--rot",(p.rot||0)+"deg")});
 const pos=id=>{const c=cards[id];return {x:c.offsetLeft+c.offsetWidth/2,y:c.offsetTop+10}};
 const save=()=>LS.set("r20_strings",strings);
 const draw=(tmp)=>{let h="";strings.forEach((s,i)=>{if(!cards[s[0]]||!cards[s[1]])return;const a=pos(s[0]),b=pos(s[1]);const mx=(a.x+b.x)/2,my=(a.y+b.y)/2+Math.min(46,Math.hypot(a.x-b.x,a.y-b.y)*.14);
  const d=`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;h+=`<path d="${d}" class="r20sh"/><path d="${d}" class="r20str" data-i="${i}"/><path d="${d}" class="r20hit" data-i="${i}"><title>Tap to cut this string</title></path>`});
  if(tmp)h+=`<path d="M${tmp.a.x},${tmp.a.y} L${tmp.b.x},${tmp.b.y}" class="r20str r20tmp"/>`;svg.innerHTML=h};
 draw();
 svg.addEventListener("click",e=>{const p=e.target.closest(".r20hit");if(!p)return;strings.splice(+p.dataset.i,1);save();draw();toast("✂️ String cut. The theory weakens.")});
 const pt=e=>{const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale}};
 const has=(a,b)=>strings.findIndex(s=>(s[0]===a&&s[1]===b)||(s[0]===b&&s[1]===a));
 const tie=(a,b)=>{if(a===b)return;const i=has(a,b);if(i>=0){strings.splice(i,1);toast("✂️ Untied.")}else{strings.push([a,b]);toast("🧵 Tied: "+R20name(a,items)+" ⟷ "+R20name(b,items))}save();draw()};
 /* tack drag = tie */
 stage.addEventListener("pointerdown",e=>{const tk=e.target.closest(".r20tack");if(!tk)return;e.preventDefault();e.stopPropagation();const from=tk.dataset.tack;try{tk.setPointerCapture(e.pointerId)}catch(_){}
  const mv=ev=>draw({a:pos(from),b:pt(ev)});
  const up=ev=>{tk.removeEventListener("pointermove",mv);tk.removeEventListener("pointerup",up);tk.removeEventListener("pointercancel",up);
   const el=document.elementFromPoint(ev.clientX,ev.clientY);const c=el&&el.closest&&el.closest(".r20card");if(c&&c.dataset.id!==from)tie(from,c.dataset.id);else draw()};
  tk.addEventListener("pointermove",mv);tk.addEventListener("pointerup",up);tk.addEventListener("pointercancel",up)});
 /* card move (handle always; whole card for mouse) */
 stage.addEventListener("pointerdown",e=>{if(e.target.closest(".r20tack"))return;const c=e.target.closest(".r20card");if(!c)return;const h=e.target.closest(".r20mv");if(!h&&e.pointerType!=="mouse")return;
  e.preventDefault();const st=pt(e),ox=c.offsetLeft,oy=c.offsetTop;let moved=false;c.setPointerCapture&&c.setPointerCapture(e.pointerId);c.classList.add("drag");
  const mv=ev=>{const p=pt(ev);const dx=p.x-st.x,dy=p.y-st.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;c.style.left=Math.max(0,Math.min(R20W-c.offsetWidth,ox+dx))+"px";c.style.top=Math.max(0,Math.min(H-c.offsetHeight,oy+dy))+"px";draw()};
  const up=()=>{c.removeEventListener("pointermove",mv);c.removeEventListener("pointerup",up);c.removeEventListener("pointercancel",up);c.classList.remove("drag");
   const ps=LS.get("r20_pos",{});ps[c.dataset.id]={x:c.offsetLeft,y:c.offsetTop,rot:parseFloat(c.style.getPropertyValue("--rot"))||0};LS.set("r20_pos",ps);c._moved=moved;setTimeout(()=>{c._moved=false},50)};
  c.addEventListener("pointermove",mv);c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up)});
 /* detail */
 const bel=LS.get("r20_bel",{});
 const detail=id=>{const t=items.find(x=>x.id===id);if(!t)return;Object.values(cards).forEach(c=>c.classList.toggle("sel",c.dataset.id===id));
  const links=strings.filter(s=>s[0]===id||s[1]===id).map(s=>R20name(s[0]===id?s[1]:s[0],items));const r=RNG("r20deb|"+id+"|"+(bel[id]||0));
  $("#r20detail").innerHTML=`<div class="r20dh"><span class="r20e2">${t.e}</span><h2 style="margin:0">${esc(t.t)}</h2></div><p>${esc(t.d)}</p>${links.length?`<div class="meta">🧵 Tied to: ${links.map(esc).join(" · ")}</div>`:`<div class="meta">🧵 No strings yet. Tie one.</div>`}
  <div class="r20btns"><button class="btn" id="r20bel">🧐 I believe it (${bel[id]||0})</button><button class="btn ghost" id="r20deb">🦝 Ask a raccoon to debunk</button></div><div class="r20deb meta" id="r20debo"></div>`;
  $("#r20bel").onclick=()=>{bel[id]=(bel[id]||0)+1;LS.set("r20_bel",bel);$("#r20bel").textContent=`🧐 I believe it (${bel[id]})`};
  $("#r20deb").onclick=()=>{$("#r20debo").textContent="🦝 "+RNG("deb"+Date.now()).pick(R20_DEBUNK)}};
 stage.addEventListener("click",e=>{const c=e.target.closest(".r20card");if(!c||e.target.closest(".r20tack")||c._moved)return;detail(c.dataset.id)});
 stage.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("r20card")){e.preventDefault();detail(e.target.dataset.id)}});
 const upd=()=>{$("#r20cnt").textContent=`${strings.length} strings · ${items.length} pins`};upd();
 /* CONNECT */
 $("#r20conn").onclick=()=>{
  const ids=items.map(x=>x.id);const r=RNG("r20conn|"+Date.now()+"|"+Math.random());
  const adj={};strings.forEach(s=>{(adj[s[0]]=adj[s[0]]||[]).push(s[1]);(adj[s[1]]=adj[s[1]]||[]).push(s[0])});
  let path=[];const starts=Object.keys(adj).filter(k=>cards[k]);
  if(starts.length){let cur=r.pick(starts);path=[cur];for(let i=0;i<4;i++){const nx=(adj[cur]||[]).filter(n=>!path.includes(n));if(!nx.length)break;cur=r.pick(nx);path.push(cur)}}
  let added=0;while(path.length<4){const n=r.pick(ids);if(!path.includes(n)){if(path.length){const last=path[path.length-1];if(has(last,n)<0){strings.push([last,n]);added++}}path.push(n)}}
  save();draw();upd();
  const lead=["Wake up.","Think about it.","Follow the string.","Hear me out.","It was in the BOM all along."];const mids=["Now look at","And don't forget","Which is suspiciously close to","Meanwhile there is","Notice also"];
  const parts=path.map(id=>R20E[id]?R20E[id][5]:R20name(id,items));
  let s=`${r.pick(lead)} ${cap(parts[0])}.`;for(let i=1;i<parts.length;i++)s+=` ${r.pick(mids)} ${parts[i]}.`;
  s+=` ${r.pick(R20_CONC)}`;
  const no=r.int(100,9999);$("#r20out").innerHTML=`<b>Theory #${no}:</b> ${esc(s)}<div class="meta" style="margin-top:6px">${esc(r.pick(R20_NEXT))}${added?` · ${added} new string${added>1?"s":""} tied for you`:""}</div>`;
  path.forEach(id=>cards[id]&&cards[id].classList.add("glow"));setTimeout(()=>Object.values(cards).forEach(c=>c.classList.remove("glow")),2200);
  stat("r20connect");trophy("r20_connect")};
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 $("#r20gen").onclick=()=>go("/conspiracy-generator");
 $("#r20shuf").onclick=()=>{LS.set("r20_pos",{});viewConspiracy()};
 $("#r20clr").onclick=()=>{strings=[];save();draw();upd();toast("✂️ All strings cut. Peace. For now.")};
 $("#r20rst").onclick=()=>{LS.set("r20_strings",null);LS.set("r20_pos",{});LS.set("r20_custom",[]);viewConspiracy()};
 $("#r20addb").onclick=()=>{const v=$("#r20in").value.trim().slice(0,80);if(!v)return;const c=LS.get("r20_custom",[]);c.push({id:"c"+Date.now(),e:"📌",t:v,d:v+". (Your theory. Fully sourced: you said so.)",k:"n"});LS.set("r20_custom",c.slice(-12));viewConspiracy()};
 const fs=$("#r20fs");const syncF=()=>{fs.textContent=r20FoilOn()?"ON":(LS.get("unc_off",false)?"off (Sanity mode)":"off")};syncF();
 $("#r20foil").onclick=()=>{r20FoilSet(!LS.get("r20_foil",false));syncF();if(r20FoilOn())trophy("r20_foil")};
 setSide("redstring")}
function R20name(id,items){const t=(items||[]).find(x=>x.id===id)||(R20E[id]&&{t:R20E[id][3]});return t?t.t:id}

/* ---------- tinfoil-hat mode ---------- */
const R20RED_WORDS=/^[A-Za-z]{5,}$/;
function r20FoilOn(){return !!LS.get("r20_foil",false)&&!LS.get("unc_off",false)}
function r20FoilApply(){
 const on=r20FoilOn();document.body.classList.toggle("tinfoil",on);
 const btn=document.getElementById("r20foilft");if(btn)btn.textContent=on?"🧢 Foil hat: ON":"🧢 Foil hat";
 if(!on){document.querySelectorAll(".r20red").forEach(s=>{s.replaceWith(document.createTextNode(s.dataset.w))});r20Ticker(false);return}
 r20Ticker(true);r20Redact()}
function r20FoilSet(v){LS.set("r20_foil",!!v);r20FoilApply();toast(v?(LS.get("unc_off",false)?"Foil hat noted. Sanity mode is on, so nothing happens. 🧘":"🧢 Foil hat ON. They're still listening. (Slightly less.)"):"🧢 Hat off. Wow, the silence.")}
function r20Ticker(on){const el=document.getElementById("ticker");if(!el)return;if(!el._orig)el._orig=el.textContent;
 if(!on){el.textContent=el._orig;return}
 const r=RNG("r20tk|"+todayKey());const leaks=R20T.map(t=>"🧢 LEAK: "+t[4].split(".")[0]);const base=(typeof TICKER!=="undefined"?TICKER:[]).slice(0,30);
 const out=[];for(let i=0;i<base.length;i++){out.push("🐂 "+base[i]);if(i%2===1)out.push(r.pick(leaks))}el.textContent=out.join("     ·     ")}
function r20Redact(root){
 if(!r20FoilOn())return;(root||document).querySelectorAll("h2.t").forEach(h=>{if(h.dataset.r20)return;h.dataset.r20="1";
  const a=h.querySelector("a")||h;const tn=[...a.childNodes].find(n=>n.nodeType===3&&n.textContent.trim().length>12);if(!tn)return;
  const r=RNG("r20red|"+tn.textContent);if(r.int(0,99)>=42)return;
  const words=tn.textContent.split(/(\s+)/);const idx=words.map((w,i)=>R20RED_WORDS.test(w)?i:-1).filter(i=>i>0);if(!idx.length)return;
  const wi=r.pick(idx);const w=words[wi];const before=words.slice(0,wi).join(""),after=words.slice(wi+1).join("");
  const sp=document.createElement("span");sp.className="r20red";sp.dataset.w=w;sp.textContent=w;sp.tabIndex=0;sp.title="[REDACTED] — hover or tap to reveal";
  sp.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();sp.classList.toggle("show")});
  sp.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sp.classList.toggle("show")}});
  const frag=document.createDocumentFragment();frag.append(document.createTextNode(before),sp,document.createTextNode(after));tn.replaceWith(frag)})}
addEventListener("load",()=>{
 const f=document.querySelector("footer");if(f&&!document.getElementById("r20foilft")){const b=document.createElement("button");b.id="r20foilft";b.className="r20ft";b.type="button";b.onclick=()=>{r20FoilSet(!LS.get("r20_foil",false));if(r20FoilOn())trophy("r20_foil")};const d=document.createElement("div");d.className="meta";d.style.marginTop="4px";d.append(b," · ");const l=document.createElement("a");l.href="#/conspiracy-board";l.textContent="🧵 Conspiracy Board";d.append(l);f.appendChild(d)}
 r20FoilApply();
 if(typeof app!=="undefined"){new MutationObserver(()=>{if(r20FoilOn())r20Redact()}).observe(app,{childList:true,subtree:true})}
 addEventListener("hashchange",()=>setTimeout(r20FoilApply,300));
 document.addEventListener("click",()=>setTimeout(()=>{const on=r20FoilOn();if(on!==document.body.classList.contains("tinfoil"))r20FoilApply()},250),true);
 /* rare, dismissable offer */
 try{const until=LS.get("r20_offer_until",0);if(!LS.get("unc_off",false)&&!LS.get("r20_foil",false)&&Date.now()>until&&Math.random()<.07){setTimeout(()=>{if(document.getElementById("r20offer"))return;const d=document.createElement("div");d.id="r20offer";d.className="r20offer";d.setAttribute("role","status");d.innerHTML=`<span>🧢 <b>They're listening.</b> Wear the foil hat?</span><button class="btn" id="r20y">Yes</button><button class="r20x" aria-label="Dismiss" title="Dismiss">✕</button>`;document.body.appendChild(d);
   const off=()=>{LS.set("r20_offer_until",Date.now()+7*864e5);d.remove()};d.querySelector(".r20x").onclick=off;d.querySelector("#r20y").onclick=()=>{r20FoilSet(true);trophy("r20_foil");off()};setTimeout(()=>{if(document.body.contains(d))off()},15000)},4000)}}catch(e){}
});
