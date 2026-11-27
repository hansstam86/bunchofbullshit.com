/* bunchofbullshit — round 6: KTV mode, Factory Canteen, Boss Wang haggle bot, public (satire) mod log extras.
   All client-side. No network calls. Everything is made up; the real tips are real. Affectionate: jokes are about process and behaviour. */
TROPHIES.ktv=["🎤","Factory KTV","Sang a power ballad about lead times. Nobody asked."];
TROPHIES.canteen=["🍜","Canteen Regular","Read the canteen menu. Auntie Mei noticed."];
TROPHIES.haggle=["🤝","Friend Price","Finished a haggle with Boss Wang."];
TROPHIES.haggleGold=["🏅","Golden Sample Deal","Closed a haggle with a paid pilot, a golden sample, 30/70 and inspection before balance.",true];

const R6_REDUCED=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const r6dayKey=()=>{const q=(typeof qp==="function")&&qp("date");return /^\d{4}-\d{2}-\d{2}$/.test(q||"")?q:todayKey()};
const r6date=()=>{const k=r6dayKey().split("-");return new Date(+k[0],+k[1]-1,+k[2],12)};

/* ===================== 1. KTV ===================== */
const KTV_SONGS=[
 {t:"My Love Is Like A Lead Time (It Never Ends)",l:["My love is like a lead time","it never ends, it never ends","You promised six weeks, my dear","now it's week eleven, still here","Ohh, lead time, lead time","ship it by the end of the quarter"]},
 {t:"Golden Sample (Please Stay The Same)",l:["Golden sample on the shelf","look at you, you look so good","Mass production isn't you","please stay the same, stay the same","Don't change the mould, don't change the glue","I signed it, I sealed it, I love you"]},
 {t:"Tolerance Stack-Up Blues",l:["Plus point one, minus point one","a hundred parts and now it won't close","Everything is within spec","but the lid is still not on","Oh oh, stack-up, stack-up","call the auntie, she knows"]},
 {t:"Net 90 Forever",l:["I'll always pay you, I will","in ninety days, in ninety days","Then finance says net one-twenty","and my heart goes out like a fuse","Net ninety, net ninety forever","the invoice is in the mail"]},
 {t:"Forklift Ballad (3 A.M.)",l:["Beep beep beep, the forklift sings","the pallet's wrong, the pallet's wrong","Dock number three, I wait for thee","the cat is on the load","Beep beep beep, hold me close","till the container's closed"]},
 {t:"ECO (Please Don't Change It Again)",l:["Rev A, Rev B, Rev C","and then the revision comes back","I changed it for the best, they say","the line stopped for a week","ECO, ECO, please stay away","we froze the design last May"]}
];
let _ktv=null,_ktvN=0;
function ktvStop(){
 if(!_ktv)return;const k=_ktv;_ktv=null;clearInterval(k.tick);clearTimeout(k.end);clearInterval(k.mel);
 document.body.classList.remove("ktv-on");const o=document.getElementById("ktv");if(o)o.remove();
 document.querySelectorAll("#ktvstyle").forEach(x=>x.remove());
 try{k.ac&&k.ac.close()}catch(e){}document.removeEventListener("keydown",k.esc,true)}
function ktvStart(){
 if(_ktv)return ktvStop();
 const reduced=R6_REDUCED();const song=KTV_SONGS[(_ktvN++)%KTV_SONGS.length];
 trophy("ktv");stat("ktv");
 const o=document.createElement("div");o.id="ktv";o.className="ktv"+(reduced?" calm":"");
 o.innerHTML=`<div class="ktv-glow"></div><div class="ktv-ball" aria-hidden="true">🪩</div><div class="ktv-ball r" aria-hidden="true">🪩</div>
 <div class="ktv-bar"><div class="ktv-top"><b>🎤 ${esc(song.t)}</b><span><button class="ktv-mute" id="ktvmute" title="Beep melody (off by default)">🔇</button><button class="ktv-x" id="ktvx" title="Stop (Esc)">✕</button></span></div>
 <div class="ktv-l ktv-cur" id="ktvcur"></div><div class="ktv-l ktv-nxt" id="ktvnxt"></div><div class="ktv-sub">Esc ends it. It also ends itself in 30 s. Sing along (you won't).</div></div>`;
 document.body.appendChild(o);document.body.classList.add("ktv-on");
 const k={li:0,wi:0,ac:null,mute:true,esc:e=>{if(e.key==="Escape"){e.stopPropagation();ktvStop()}}};_ktv=k;
 document.addEventListener("keydown",k.esc,true);
 const cur=o.querySelector("#ktvcur"),nxt=o.querySelector("#ktvnxt");
 function lineHtml(i,hl){const L=song.l[i%song.l.length].split(" ");return L.map((w,j)=>`<span class="w${hl>=0&&j<hl?" done":""}${j===hl?" now":""}">${esc(w)}</span>`).join(" ")}
 function draw(){const L=song.l[k.li%song.l.length].split(" ");cur.innerHTML=lineHtml(k.li,k.wi);nxt.innerHTML=esc(song.l[(k.li+1)%song.l.length])}
 draw();
 k.tick=setInterval(()=>{k.wi++;const L=song.l[k.li%song.l.length].split(" ");if(k.wi>=L.length+1){k.li++;k.wi=0}draw()},reduced?520:380);
 k.end=setTimeout(ktvStop,30000);
 o.querySelector("#ktvx").onclick=ktvStop;
 o.querySelector("#ktvmute").onclick=e=>{k.mute=!k.mute;e.target.textContent=k.mute?"🔇":"🔊";
  if(!k.mute&&!k.ac){try{k.ac=new (window.AudioContext||window.webkitAudioContext)();let i=0;const N=[0,2,4,7,9,7,4,2,0,4,7,9,12,9,7,4];
   k.mel=setInterval(()=>{if(k.mute||!k.ac)return;const f=261.63*Math.pow(2,(N[i++%N.length])/12);const os=k.ac.createOscillator(),g=k.ac.createGain();os.type="square";os.frequency.value=f;g.gain.value=.025;
    os.connect(g);g.connect(k.ac.destination);os.start();g.gain.exponentialRampToValueAtTime(.0001,k.ac.currentTime+.18);os.stop(k.ac.currentTime+.2)},230)}catch(err){toast("No audio here. The raccoons unplugged it.")}}};
 toast(reduced?"🎤 KTV (calm mode: no flashing). 30 s.":"🎤 KTV mode! 30 s of factory power ballads.",2500)}

/* ===================== 2. Factory Canteen ===================== */
const CAN_B=["Soft-Launch Congee (firmware 0.9)","Reflow-Roasted Egg","Dumpling Rev B (now with fewer bugs)","Pull-Test Noodles","Burn-In Porridge (40 hours)","Steamed Bun, Golden Sample","Soy Milk, Tolerance ±5%","Kapton-Thin Pancake","Egg Fried Rice (ECO 7)","Jianbing, Unvalidated","ESD-Safe Toast (grounded)","Congee With Five Toppings And One MOQ","Tea Egg 茶叶蛋, Passed Drop Test","Millet Porridge, Lead-Free"];
const CAN_L=["Braised Tolerance Stack-Up","Reflow-Roasted Duck","ECO Soup (recipe changed 4 times)","Sweet-and-Sour Yield Loss","Kung Pao Rework","Mapo Tofu, Pre-Cert","Twice-Cooked Pork (second source)","Steamed Fish, FAI Passed","Dry-Fried Beans, Pending 8D","Hotpot With Supplier Guanxi","Red-Braised Pork, Approved Vendor List","Lemon Chicken, Not In The PRD","Cumin Lamb, ISO 9001-ish","Dan Dan Noodles, Lot 2284","Tomato Egg 番茄炒蛋, Single Source (add a basket)","Eggplant, Fully Deburred","Crispy Tofu With Draft Angle","Cabbage, Unspecified Grade","Dumplings, One Per BOM Line","Fried Rice (Line 3 Special)"];
const CAN_D=["Night-Shift Ramen (DFM-friendly)","Leftover Lunch, Second Pass","Cold Noodles, Burn-In Complete","Congee Again (Rev C)","Stir-Fry Of Whatever Passed Incoming QC","Pickled Vegetables, Shelf Life 5 Years","Fried Rice, Rework Cell","Steamed Buns, Mould 2 Cavity 4 Only","Soup Of The Night (ask Mei)","Midnight Dumplings (Last-Time Buy)","Spicy Chicken, Thermal Limit Exceeded","Egg Drop Soup, Drop-Tested At 1.5 m"];
const CAN_WEEK=[ /* 0 = Sunday */
 "Sunday: Fish That Nobody Ordered (the cat did)","Monday: Mould-Maintenance Soup","Tuesday: Tool-Change Tofu","Wednesday: 'Fresh From The Line' Fish (line was down)","Thursday: Fried Chicken (non-negotiable)","Friday: Fridge Clean-Out Stew (BOM cleared)","Saturday: Overtime Hotpot (it's free, it's a trap)"];
const CAN_CNY=["🧧 CNY: Dumplings, Unlimited (line stoppage expected)","🧧 CNY: Whole Fish, Please Leave A Bit (it's for luck)","🧧 CNY: Nian Gao, Sticky Like A Lead Time","🧧 CNY: Tangyuan, Round Like A Good Yield"];
const CAN_MEI=["Eat first. Then the audit. In that order.","If the soup is cold, the shift is cold. I fixed the soup.","Whoever left a soldering iron in the rice cooker: I know who you are.","Today's tip: never argue with a person holding a ladle.","You are too thin. This is not feedback, this is a fact.","Please return your trays. The trays also have a lead time.","The red chilli is not a suggestion, it's a stress test.","Drink hot water. It fixes everything. I have no data.","The new hire may take the extra bowl. The old hire may take two.","Do not microwave the fish. We have talked about this.","The queue is long because you all came at 11:30. Come at 11:31.","If the line speed is down, the canteen speed is up. That's my KPI.","Take a banana. For scale. (Also potassium.)","Whoever labelled the leftovers 'ECO' — thank you, it was funny.","Lunch is at 11:30. No exceptions. Not even for the boss.","If someone says 'quick bite', plan for two hours.","A balanced meal is rice in both hands.","Sit with someone from another department. Both of you will learn something. Then eat.","The soup tastes different today. Do not ask. Do not tell the auditor.","I do not accept change requests after 11:00.","Wash your hands. Then the chopsticks. Then your reputation.","Tea is free. Opinions are not.","Hot day today, so the soup is hot too. It's called consistency.","Do not stand in the doorway to 'think'. Think at the table.","I saw the dashboard. The dashboard did not see me. Eat."];
function canteenFor(d){
 d=d||r6date();const key=r6dayKey();const r=RNG("canteen|"+key);const cny=d.getMonth()===1;const wd=d.getDay();
 const mk=(arr,slot)=>{const rr=RNG("can|"+slot+"|"+key);const nm=arr[Math.floor(rr()*arr.length)];const kcal=rr.int(220,520);const mah=Math.round(kcal*rr.int(5,8)+rr.int(0,300));return{name:nm,mah,note:""}};
 const slots=[
  Object.assign({slot:"Shift start",time:"06:30–08:00",icon:"🌅"},mk(CAN_B,"b")),
  Object.assign({slot:"Lunch",time:"11:30 sharp",icon:"🍚"},mk(CAN_L,"l")),
  Object.assign({slot:"Night shift",time:"18:00–23:00",icon:"🌙"},mk(CAN_D,"d"))];
 const rq=RNG("canq|"+key);
 slots[0].queue=rq.int(2,12);slots[1].queue=rq.int(14,52);slots[2].queue=rq.int(3,20);
 slots.forEach(s=>{s.people=Math.round(s.queue*2.4+rq.int(0,6))});
 const special=cny?CAN_CNY[Math.abs(H("cny"+key))%CAN_CNY.length]:CAN_WEEK[wd];
 const spR=RNG("cansp|"+key);const sp={name:special,mah:Math.round(spR.int(300,520)*6.2),cny};
 return{slots,special:sp,mei:CAN_MEI[Math.abs(H("mei|"+key))%CAN_MEI.length],cny,day:d}}
function queueBar(min){const pct=Math.min(100,Math.round(min/55*100));const c=min<12?"#2a9d8f":min<30?"#f4a261":"#e63946";
 return `<div class="cq"><div class="cq-b" style="width:${pct}%;background:${c}"></div></div>`}
function canteenBox(){
 const m=canteenFor();const L=m.slots[1];
 return `<div class="box"><h3 style="background:#c1440e">🍜 Canteen today</h3><div><b>${esc(L.name)}</b><div class="meta">${L.time} · ${fmt(L.mah)} mAh</div>${queueBar(L.queue)}<div class="meta">Queue ${L.queue} min · ${L.people} people</div>
 <div class="cn-mei">📝 <i>"${esc(m.mei)}"</i> — Auntie Mei</div><p><a href="#/canteen">Full menu →</a></p></div></div>`}
function viewCanteen(){
 trophy("canteen");stat("canteen");document.title="Factory Canteen · bunchofbullshit";
 const m=canteenFor();const dn=m.day.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
 const phones=n=>(n/4500).toFixed(2);
 app.innerHTML=`<div class="crumb"><a href="#/">r/all</a> › 🍜 Canteen</div>
 <div class="pcard"><div style="font-size:34px">🍜</div><h1>Factory Canteen — ${esc(dn)}</h1><div class="meta">Same menu for everyone today. Seeded by the date, like a good process. Run by <a href="${lu("Auntie_Mei")}">u/Auntie_Mei</a>. Calories are measured in mAh (1 phone = ~4,500 mAh).</div>
 ${m.cny?`<div class="tool-nudge">🧧 <b>Chinese New Year menu is on.</b> Expect dumplings, fish, and a line stoppage. The canteen auntie is the only person at the factory.</div>`:""}</div>
 <div class="cn-grid">${m.slots.map(s=>`<div class="pcard cn-card"><div class="cn-ico">${s.icon}</div><div class="meta"><b>${s.slot}</b> · ${s.time}</div><h2 class="cn-dish">${esc(s.name)}</h2>
  <div class="meta">⚡ ${fmt(s.mah)} mAh · ≈ ${phones(s.mah)} phones</div><div class="meta" style="margin-top:8px">Queue length</div>${queueBar(s.queue)}<div class="meta">${s.queue} min · ${s.people} people ${s.queue>35?"(abandon hope)":s.queue<10?"(go now)":""}</div></div>`).join("")}</div>
 <div class="pcard cn-special"><div class="meta">${m.cny?"🧧 Festival special":"⭐ Weekly special"}</div><h2 class="cn-dish">${esc(m.special.name)}</h2><div class="meta">⚡ ${fmt(m.special.mah)} mAh · available all day until it isn't</div></div>
 <div class="pcard cn-note"><div style="display:flex;gap:10px;align-items:flex-start"><span style="font-size:30px">🧓</span><div><div class="meta"><b>Auntie Mei's note of the day</b></div><div class="txt" style="font-size:16px">"${esc(m.mei)}"</div></div></div></div>
 <div class="pcard"><div class="meta">All dishes are made up. Real tip: if your supplier's canteen is clean and the workers are well fed, that tells you more about their quality system than the certificate on the wall. (Also: always visit around lunch.)</div></div>`;
 setSide("")}

/* ===================== 3. Boss Wang haggle bot ===================== */
const HG_SUBS=new Set(["moqmisery","bosswang","shenzhenspeedrun","huaqiangbei","factoryaudit","goldensample","mouldtalk","leadtimes","expressshipping","smtline","qcinspector","samplesarrivedbroken","incoterms","bomcostdown","wechatvoice","canteen1130"]);
const HG_RE=/factory|shenzhen|moq|supplier|quote|price|mould|mold|sample|lead time|boss wang|unit cost|production/i;
function haggleWanted(p){return HG_SUBS.has(p.sub)||HG_RE.test(p.title||"")}
const HG_KEY="bhaggle";
const hgTpick=a=>a[Math.floor(Math.random()*a.length)];
function hgNew(){return{price:6.80,qty:5000,moq:5000,lead:45,pay:"100% upfront",payPct:0,sample:false,golden:false,pilot:false,insp:false,spec:false,mood:60,tea:0,ganbei:0,turns:0,over:false,tipsSeen:{},log:[["Boss Wang","Welcome, friend! Sit, tea. Your widget: 6.80 each at 5,000 pieces. 45 days. 100% payment first. Very standard! 🍵"]]}}
function hgNums(t){
 const s=t.toLowerCase().replace(/,/g,"");const o={};
 let m=s.match(/(?:\$|usd|us\$|€|eur)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:\$|usd|dollars?|euros?|eur|€)|(?:price|each|per unit|unit price)[^\d]{0,12}(\d+(?:\.\d+)?)/);
 if(m)o.price=+(m[1]||m[2]||m[3]);
 m=s.match(/(\d+(?:\.\d+)?)\s*(k)?\s*(?:units?|pcs|pieces?|sets?|devices?)\b|(?:qty|quantity|moq|order)[^\d]{0,12}(\d+(?:\.\d+)?)\s*(k)?/);
 if(m){let v=+(m[1]||m[3]);const kk=m[2]||m[4];if(kk)v*=1000;o.qty=Math.round(v)}
 else{m=s.match(/\b(\d+(?:\.\d+)?)\s*k\b/);if(m)o.qty=Math.round(+m[1]*1000)}
 m=s.match(/(\d+)\s*(day|days|d\b|week|weeks|wk|wks)/);if(m){o.lead=+m[1]*(/^w/.test(m[2])?7:1)}
 m=s.match(/(\d{2})\s*[\/\-:]\s*(\d{2})\b/);if(m&&+m[1]+ +m[2]===100)o.split=[+m[1],+m[2]];
 else{m=s.match(/(\d{1,3})\s*%\s*(?:deposit|upfront|advance|down|prepay|tt)/)||s.match(/(?:deposit|advance|upfront|down)[^\d]{0,12}(\d{1,3})\s*%/);if(m)o.dep=+m[1]}
 m=s.match(/(\d{1,2})\s*%\s*(?:off|discount|less|cheaper)/);if(m)o.pct=+m[1];
 return o}
function hgPriceAt(S,q){return +(S.price*(q>=S.moq?1:1.12)).toFixed(2)}
function hgReply(S,text){
 const say=(t,c)=>S.log.push(["Boss Wang",t,c||""]);const tip=(id,t)=>{if(!S.tipsSeen[id]){S.tipsSeen[id]=1;S.log.push(["Real tip",t,"tip"])}};
 S.log.push(["You",text,"you"]);S.turns++;
 const s=text.toLowerCase(),n=hgNums(text);
 let acted=false;const moodD=[];
 const has=re=>re.test(s);
 const bump=(d)=>{S.mood=Math.max(0,Math.min(100,S.mood+d))};

 /* sign / deal */
 if(has(/\b(deal|sign it|let'?s sign|we have a deal|i accept|i'?ll take it|agreed|let'?s do it|where do i sign|send the (pi|contract))\b/)&&S.turns>1){return hgSign(S)}
 /* rude / scam */
 if(has(/scam|rip.?off|cheater|liar|stupid|too expensive|ridiculous|shit/)){bump(-14);say(hgTpick(["Aiyo. I am hurt. Not in money. In heart. (Also in money.)","You say 'scam' at my table? ... Tea?","(puts down the cup very slowly)"]));acted=true}
 /* friend / guanxi / thanks */
 if(has(/friend|brother|guanxi|my pleasure|thank you|thanks|please|honou?red|respect/)){bump(7);acted=true;say(hgTpick(["Friend! Of course friend! For you I check with my wife. She says no. But I check.","Ah, you speak well. I like. Tea!","Friend price is a special price. Special means 'a little less than normal'."]))}
 /* tea */
 if(has(/\btea\b|hotpot|lunch|dinner|eat/)){S.tea++;bump(8);acted=true;say(hgTpick(["Tea first! Always tea first. Sit. (Price +0.05 for the tea. Joking. Mostly.)","Lunch? YES. I know a place. My cousin's cousin owns it. 40 minutes away. (Sudden lunch invite: the haggle is paused. Your mood meter rises.)","*pours tea into a cup the size of a thimble* Drink, then talk."]))}
 /* ganbei */
 if(has(/ganbei|cheers|baijiu|cheng|toast|drink/)){S.ganbei++;bump(6);acted=true;
  if(S.ganbei>=3){S.qty=50000;S.price=3.9;S.over=true;S.log.push(["Boss Wang","GANBEI GANBEI GANBEI! 🥃 (You wake up with a signed paper. 50,000 units. 3.90 each. Net: lifestyle.)"]);S.log.push(["Result","💀 BAD ENDING: Three ganbeis. You signed for 50,000 units. Your 50-piece plan is now a warehouse.","res bad"]);S.log.push(["Real tip","Never sign anything after the third toast. A deal worth making is still a deal at 9 a.m. sober.","tip"]);return}
  say(hgTpick(["Ganbei! (He pours again. The price did not change. Your balance did.)","Ganbei! Now we are brothers. Brothers pay 30% more. Joking!","Drink slowly, negotiate faster."]))}
 /* spec */
 if(has(/spec|drawing|tolerance|\bbom\b|prd|gerber|cad|datasheet/)){S.spec=true;bump(6);acted=true;say("A written spec! With tolerances! Wah. Most customers send me a photo of a drawing of a photo. For you, I check the real cost, not the 'foreigner' cost.");tip("spec","A clear, written spec (drawing, tolerances, test limits) is your best negotiation tool: it removes the 'confusion premium' from the quote.")}
 /* sample */
 if(has(/sample/)){acted=true;if(has(/golden|approved|sealed|reference|signed/)){S.golden=true;S.sample=true;bump(4);say("Golden sample: one approved piece, signed by both sides, sealed in a bag, kept in both factories. Smart. You have done this before. Sample fee $250, returned on the order.");tip("golden","Golden sample: one approved unit, signed and sealed by both parties, kept at the factory AND by you. Production is judged against it, not against memory.")}
  else{S.sample=true;say(hgTpick(["Sample: $250. Returned if you order. I swear on my cousin. (My cousin says no.)","Sample is ready in 7 days. Which sample? The pretty one or the production one? Same price. Different life."]));}}
 /* pilot */
 if(has(/pilot|trial run|small batch|test batch|first batch|\b(100|200|300|500)\s*(units|pcs|pieces)\b/)||(n.qty&&n.qty<=500)){acted=true;S.pilot=true;S.moq=Math.min(S.moq,300);S.qty=Math.min(S.qty,Math.max(100,n.qty||300));bump(S.mood>35?2:-6);
  say(S.mood>35?"Pilot run? Hmm. Small batch costs me setup, same as big batch. Price 1.7x for pilot. But OK, because you are a serious person. 300 pieces. Paid up front for the pilot, then the real price after.":"Pilot?? I need to sit. My cousin does pilots. Not me. (He relents after more tea.)");
  tip("pilot","A paid pilot run (small batch at a higher price) is the best MOQ hack: it proves the process and makes the next price conversation honest.")}
 /* payment / split */
 if(n.split||n.dep||has(/payment|deposit|balance|t\/t|net ?\d+|upfront|advance|30\/70|escrow|letter of credit|\blc\b/)){acted=true;
  const dep=n.split?n.split[0]:(n.dep!==undefined?n.dep:null);
  if(dep!==null&&dep<=40){if(S.mood>=45||S.golden||S.pilot){S.payPct=dep;S.pay=dep+"/"+(100-dep);bump(-2);say(`${dep}/${100-dep}? ...Aiyo. My bank says no. My wife says no. OK, ${dep}/${100-dep}. Balance before shipment, I have your word.`);tip("pay","Pay 30% to start, 70% only after the goods pass your inspection (before shipping). Never pay 100% upfront to a new supplier.")}
   else{S.payPct=50;S.pay="50/50";bump(-3);say("30/70?? Not possible! 50/50. Everybody does 50/50. (Everybody is wrong.)")}}
  else if(dep!==null&&dep>40){S.payPct=dep;S.pay=dep+"/"+(100-dep);bump(5);say(`${dep}% first? You are a friend. A good friend. For this I give you 1% off.`);S.price=+(S.price*.99).toFixed(2);tip("pay","Pay 30% to start, 70% only after the goods pass your inspection (before shipping). Never pay 100% upfront to a new supplier.")}
  else say(hgTpick(["Payment is simple: 100% in advance, I buy materials, you receive happiness.","Terms: T/T. You send money, I send happiness. Order matters. (The order is: you first.)"]))}
 /* inspection */
 if(has(/inspect|\baql\b|\bqc\b|quality check|before (shipping|balance|final)|third.?party|test report/)){acted=true;
  if(S.payPct>0&&S.payPct<=60){S.insp=true;bump(-3);say("Inspection before the balance? ...You don't trust me? ...OK. It is not mistrust, it is professional. My QC is your QC. But you pay for the inspector.");tip("insp","Inspection before balance: AQL level in the contract, a third-party report, then you release the final payment. The inspector is cheaper than a bad container.")}
  else{S.insp=true;bump(-1);say("Inspection? Of course! (He writes it down on the back of a hand.) But how will you pay? Payment first, we talk inspection after.");tip("insp","Inspection before balance: AQL level in the contract, a third-party report, then you release the final payment. The inspector is cheaper than a bad container.")}}
 /* lead time */
 if(n.lead||has(/lead time|deliver|delivery|how fast|rush|asap|when can/)){acted=true;
  if(n.lead){if(n.lead<25){S.lead=Math.max(S.lead-5,35);bump(-5);say(`${n.lead} days?! Wah. I can do ${S.lead} days. Or ${n.lead} days at +15% and a prayer.`)}
   else if(n.lead<S.lead){S.lead=Math.max(n.lead,30);bump(-2);say(`${S.lead} days. Because it's you. Typhoon season may disagree.`)}
   else say(hgTpick(["Yes yes, no problem. 45 days is very comfortable.",`${n.lead} days? That is slow. I like slow. Slow is cheap.`]))}
  else say(hgTpick(["Lead time is 45 days. Quoted. Real lead time is 45 days plus one holiday I will remember at day 44.","Fast, cheap, good. Pick two. (I pick cheap, you pick fast, nobody picks good.)"]));
  tip("lead","Ask for the lead time in a calendar date plus the milestones (materials in, first article, pack-out). A vague 'about 45 days' is not a date.")}
 /* price */
 if(n.price||n.pct||has(/price|cheaper|discount|lower|cost|expensive|cut/)){acted=true;
  const t=n.price||(n.pct?S.price*(1-n.pct/100):S.price*.9);const floor=5.10;
  if(t<floor*.8){bump(-10);say(hgTpick([`${t.toFixed(2)}?? At that price I pay you to take it! My mother is crying (she is not here).`,"This price is a joke. A good joke. I laugh. Now a real price.","Aiyo. My heart. Did you drop something on the way? Like a zero?"]))}
  else{const gap=S.price-t;const give=gap>0?Math.max(.05,Math.min(gap,gap*(S.mood/130+.12))):0;
   const extra=(S.payPct&&S.payPct>=50?.1:0)+(S.pilot?0:0);
   if(gap<=0)say("That price? Already lower than mine? Then you take it, I take a break.");
   else{S.price=+Math.max(floor,S.price-give-extra).toFixed(2);bump(-4);
    say(S.price<=t+.001?`${S.price.toFixed(2)}. Final. Friend price. (He writes it down in a notebook titled 'Final'.)`:hgTpick([`${S.price.toFixed(2)}. For you special price. For my other customers is secret price.`,`I go ${S.price.toFixed(2)}. My cousin's factory would say 'no'. My cousin's factory doesn't exist.`,`OK ${S.price.toFixed(2)}. I ask my accountant. (He is on the phone. WeChat voice message: 58 seconds. Nobody understands.)`]))}}
  tip("price","Compare quotes on the same terms: unit price, MOQ, tooling, payment, lead time, and what's included. A lower price with 100% upfront and no inspection is not lower.")}
 /* quantity */
 if(n.qty&&!(has(/pilot|trial/))){acted=true;const q=n.qty;
  if(q>=S.moq){S.qty=q;S.price=+(q>=20000?S.price*.9:q>=10000?S.price*.95:S.price).toFixed(2);say(q>=20000?`${q.toLocaleString("en")}?! Very good friend! Price down. Also: it's a lot of widgets. You have a customer for ${q.toLocaleString("en")}? (Say yes.)`:`${q.toLocaleString("en")} pieces. Good. Price ${S.price.toFixed(2)}. Sign?`);bump(q>=20000?3:1);
   if(q>=20000)tip("big","Don't buy a big MOQ because the price break looks nice. Check demand first; a big MOQ is a loan you make to the factory.")}
  else if(S.mood>=40||S.pilot){S.moq=Math.max(300,Math.round(S.moq*(S.mood>=60?.5:.7)/50)*50);S.qty=Math.max(q,S.moq);bump(-4);say(S.qty<=q?`${q.toLocaleString("en")}? Hmm. OK, for you, MOQ ${S.moq.toLocaleString("en")}. But the price goes up 12%.`:`${q.toLocaleString("en")} is too small, friend. ${S.moq.toLocaleString("en")} I can do. Price +12% below that.`);
   tip("moq","Ask for price breaks at 3 quantities (e.g. 300 / 1,000 / 5,000) in writing. It shows you where the real cost curve is.")}
  else{bump(-6);say(`${q.toLocaleString("en")} pieces? Not possible. MOQ ${S.moq.toLocaleString("en")}. Mould is the same. Drink tea.`)}}
 /* other factory */
 if(has(/other factory|another factory|competitor|cheaper elsewhere|quote from|my cousin'?s|alibaba|1688/)){acted=true;
  if(Math.random()<.5){S.price=+(S.price*.97).toFixed(2);bump(-6);say("(smile freezes) They are also my cousin. OK. Fine. I look again at price. 3% less. Don't tell cousin.")}else{bump(-9);say("Ha! Please! They are wonderful. They closed last year. (Quiet.) ...Tea?")}
  tip("other","A real second quote makes the first one honest. But compare exactly the same spec; 'cheaper elsewhere' often means 'different material'.")}
 /* walk */
 if(has(/walk away|not a fit|goodbye|bye\b|i'?ll think|have to go|no deal|leave/)){acted=true;
  if(S.mood>=25){S.price=+Math.max(5.1,S.price*.94).toFixed(2);S.moq=Math.max(300,Math.round(S.moq*.8/50)*50);bump(-8);say("Wait wait wait! Friend! (He runs after you with a thermos.) OK. New number. Just for you. Look: "+S.price.toFixed(2)+" and MOQ "+S.moq.toLocaleString("en")+".");tip("walk","The ability to walk away is the strongest lever. Say it politely, mean it, and be ready to follow through.")}
  else{S.over=true;S.log.push(["Boss Wang","OK. Goodbye, friend. (He is already on the phone.)"]);S.log.push(["Boss Wang","鸡飞蛋打 jī fēi dàn dǎ — chicken flies, eggs break. Next time, bring a sample. (Also a second supplier.)"]);S.log.push(["Result","😴 BOSS WANG LEFT FOR A MEETING. The deal is dead. You paid for lunch.","res bad"]);S.log.push(["Real tip","Don't negotiate everything in one sitting. Come back with a clearer spec and one concrete trade (e.g. a paid pilot).","tip"]);return}}

 if(!acted){bump(-3);say(hgTpick(["Hmm hmm. Yes. (He is looking at his phone.)","I send you a voice message. It is 61 seconds. You will understand 12 of them.","Ah! You must meet my cousin. He is in the next building. Also in Foshan. Also in your inbox.","Good question. My cousin's friend knows the answer. We have lunch. You pay.","Maybe. Maybe yes. Maybe 'maybe yes' means 'maybe no'. Tea!","Wah, so complicated. In Chinese there is a saying, but it is too long. Let's eat."]))}
 /* mood decay & ending checks */
 if(S.mood<=0){S.over=true;S.log.push(["Boss Wang","I go to a meeting. (He is already gone. The meeting is hotpot.)"]);S.log.push(["Boss Wang","鸡飞蛋打. Deal fell apart, friend. Tea?"]);S.log.push(["Result","😴 Patience ran out. Boss Wang is 'in a meeting'. You paid for lunch.","res bad"]);S.log.push(["Real tip","Mood and trust are real inputs. Build them with specifics and small paid steps, not with pressure.","tip"]);return}
 if(S.turns>=16&&!S.over){S.over=true;S.log.push(["Boss Wang","It is late! Lunch! We continue another day, friend."]);S.log.push(["Result","🍲 Parked: Boss Wang took you to lunch. No deal, no loss. Come back with a spec and a pilot proposal.","res"]);S.log.push(["Real tip","Long negotiations without a written trade-off sheet go in circles. Write the 5 terms (price, MOQ, lead time, payment, inspection) and tick them off.","tip"]);return}
 S.mood=Math.round(S.mood-1)}
function hgSign(S){
 S.over=true;const q=S.pilot&&S.qty<=500?Math.max(100,S.qty):Math.max(S.qty,S.moq);const pilotDeal=S.pilot&&q<=500;
 const price=pilotDeal?+(S.price*1.7).toFixed(2):hgPriceAt(S,q);const total=Math.round(q*price);
 S.log.push(["Boss Wang",`Deal! ${q.toLocaleString("en")} pieces × $${price.toFixed(2)} = $${total.toLocaleString("en")}. ${S.pay}. ${S.lead} days. ${S.insp?"Inspection before balance.":"Inspection: later."} ${S.golden?"Golden sample: sealed.":""} Ganbei!`]);
 let pts=0;if(S.golden||S.sample)pts++;if(S.spec)pts++;if(S.payPct>0&&S.payPct<=40)pts++;if(S.insp)pts++;if(pilotDeal||q<=1000)pts++;
 const gold=pilotDeal&&S.golden&&S.spec&&S.payPct>0&&S.payPct<=40&&S.insp;
 let res,cls="res",tip;
 if(gold){res=`🏅 GOLDEN DEAL: paid pilot (${q} pcs), golden sample, written spec, ${S.pay}, inspection before balance. Boss Wang respects you now. He will never admit it.`;tip="That is the real playbook: golden sample → paid pilot → 30/70 with inspection before balance → then scale the MOQ with real data.";trophy("haggleGold")}
 else if(S.payPct===0){res=`💸 Wire-and-pray: $${total.toLocaleString("en")} paid 100% upfront, no inspection clause, no golden sample. You will meet your goods in 45 days. Or not.`;cls="res bad";tip="Never pay 100% in advance to a new supplier. 30% deposit, 70% after you've inspected the goods."}
 else if(q>=20000){res=`📦 You wanted 50. You bought a warehouse: ${q.toLocaleString("en")} pcs, $${total.toLocaleString("en")}.`;cls="res bad";tip="Before you buy a big MOQ, check demand, stock parts, shared moulds or someone else's leftover run."}
 else if(pts>=3){res=`✅ Good deal: ${q.toLocaleString("en")} pcs, $${price.toFixed(2)}. Score ${pts}/5 on the real-tip checklist (golden sample, spec, 30/70, inspection, pilot-size). Missing items are next time.`;tip="Write the five terms in the contract: price, MOQ, lead time, payment split, inspection before balance."}
 else{res=`🤝 Signed: ${q.toLocaleString("en")} pcs × $${price.toFixed(2)}. Not terrible. Score ${pts}/5 on the real-tip checklist.`;tip="Next time: ask for a golden sample, send a written spec, and pay 30/70 with inspection before balance."}
 S.log.push(["Result",res,cls]);S.log.push(["Real tip",tip,"tip"]);S.deal={q,price,total,pts,gold,pilotDeal,res}}
function haggleHtml(open){
 return `<div class="pcard hg" id="hg"><div class="hg-head"><span class="hg-av">🧔</span><div><b>🤝 Haggle with Boss Wang</b><div class="meta">Type like a human: "can you do $5.50 at 300 pieces?", "30/70 payment", "golden sample", "ganbei"… Runs in your browser. No AI, no server, nothing stored except in your own browser.</div></div></div>
  <div class="hg-meter"><span>Mood</span><div class="hg-mbar"><div class="hg-mfill" id="hgm"></div></div><b id="hgmv"></b></div>
  <div class="hg-deal" id="hgd"></div><div class="moq-log" id="hgl"></div>
  <div class="tool-row hg-in" id="hgi"><input id="hgt" placeholder="Say something to Boss Wang…" maxlength="200" autocomplete="off"><button class="btn" id="hgs">Send</button></div>
  <div class="tool-row" id="hgq"></div></div>`}
function haggleWire(){
 let S=LS.get(HG_KEY,null);if(!S||!S.log||S.v!==2){S=hgNew();S.v=2}
 const save=()=>LS.set(HG_KEY,S);
 const chip=(k,v,ok)=>`<span class="hg-chip${ok?" ok":""}"><i>${k}</i> ${v}</span>`;
 function draw(){
  const g=$("#hg");if(!g)return;
  $("#hgm").style.width=S.mood+"%";$("#hgm").style.background=S.mood>60?"#2a9d8f":S.mood>30?"#f4a261":"#e63946";$("#hgmv").textContent=(S.mood>70?"🙂 ":S.mood>40?"😐 ":S.mood>15?"😬 ":"💀 ")+S.mood;
  $("#hgd").innerHTML=chip("Price","$"+S.price.toFixed(2),S.price<=6)+chip("MOQ",S.moq.toLocaleString("en"),S.moq<=1000)+chip("Lead",S.lead+" d",S.lead<=35)+chip("Pay",S.pay,S.payPct>0&&S.payPct<=40)+chip("Golden sample",S.golden?"✓":"–",S.golden)+chip("Pilot",S.pilot?"✓":"–",S.pilot)+chip("Inspection",S.insp?"✓":"–",S.insp)+chip("Spec",S.spec?"✓":"–",S.spec);
  $("#hgl").innerHTML=S.log.map(l=>`<div class="mb ${l[2]||(l[0]==="You"?"you":"")}"><b>${esc(l[0])}</b> ${esc(l[1])}</div>`).join("");$("#hgl").scrollTop=1e6;
  const over=S.over;
  $("#hgi").style.display=over?"none":"";
  $("#hgq").innerHTML=over?`<button class="btn" id="hgre">🔁 Haggle again</button>${S.deal?`<button class="btn ghost" id="hgpost">📝 Post my deal in r/buildthisbullshit</button>`:""}`:
   `<button class="btn ghost" data-q="Boss Wang, have some tea. Let's talk, friend.">🍵 Tea</button><button class="btn ghost" data-q="Can we do a paid pilot run of 300 units?">🧪 Pilot run</button><button class="btn ghost" data-q="I'd like an approved golden sample, signed by both of us.">🏅 Golden sample</button><button class="btn ghost" data-q="Can we do 30/70 payment, with inspection before the balance?">💳 30/70</button><button class="btn ghost" data-q="I'll send a written spec with tolerances.">📐 Send spec</button><button class="btn ghost" data-q="Can you do $5.50 each?">💲 $5.50?</button><button class="btn ghost" data-q="Ganbei!">🥃 Ganbei</button><button class="btn ghost" data-q="OK. Deal.">✍️ Sign</button>`;
  const re=$("#hgre");if(re)re.onclick=()=>{S=hgNew();S.v=2;save();draw()};
  const pb=$("#hgpost");if(pb)pb.onclick=()=>{const d=S.deal;go("/r/buildthisbullshit");setTimeout(()=>{$("#postbtn").click();$("#ps").value="buildthisbullshit";$("#pt").value=(d.gold?"I got the golden deal from Boss Wang: ":"My Boss Wang deal: ")+d.q.toLocaleString("en")+" pcs @ $"+d.price.toFixed(2);
   $("#pb").value=`Deal: ${d.q.toLocaleString("en")} pcs × $${d.price.toFixed(2)} = $${d.total.toLocaleString("en")}\nPayment: ${S.pay}. Lead time: ${S.lead} days. MOQ: ${S.moq.toLocaleString("en")}. Golden sample: ${S.golden?"yes":"no"}. Pilot: ${S.pilot?"yes":"no"}. Inspection before balance: ${S.insp?"yes":"no"}.\n\nVerdict: ${d.res}\n\nWhat would you do differently?`},120)};
  g.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>send(b.dataset.q))};
 function send(t){t=(t||"").trim();if(!t||S.over)return;hgReply(S,t);if(S.over){trophy("haggle");stat("haggles")}save();$("#hgt").value="";draw()}
 $("#hgs").onclick=()=>send($("#hgt").value);$("#hgt").addEventListener("keydown",e=>{if(e.key==="Enter")send(e.target.value)});
 draw()}
function haggleMount(host,collapsed){
 if(!host)return;
 if(collapsed){host.innerHTML=`<div class="pcard hg-collapse"><span style="font-size:26px">🧔</span><div><b>🤝 Haggle with Boss Wang</b><div class="meta">Negotiate a price, MOQ and payment terms. Scripted, funny, with real tips inside.</div></div><button class="btn" id="hgopen">Haggle</button></div>`;
  $("#hgopen").onclick=()=>{host.innerHTML=haggleHtml();haggleWire()};return}
 host.innerHTML=haggleHtml();haggleWire()}
function haggleFeedHook(sub){
 if(sub!=="moqmisery"&&sub!=="bosswang")return;
 const f=$("#realfeed");if(!f)return;const d=document.createElement("div");d.id="hgpin";
 const tag=`<div class="meta" style="margin:0 0 6px 4px">📌 Pinned by <a href="${lu("Boss_Wang")}">u/Boss_Wang</a> · ${"Weekly haggle thread"} · "prices subject to tea"</div>`;
 d.innerHTML=tag+'<div id="hgh"></div>';f.parentNode.insertBefore(d,f);haggleMount($("#hgh"),true)}
function haggleThreadHook(p){
 if(!haggleWanted(p))return;const host=document.createElement("div");host.id="hgh";const c=$("#pc");if(c&&c.parentNode)c.parentNode.insertBefore(host,c.nextSibling);haggleMount(host,true)}
function viewHaggle(){
 document.title="Haggle with Boss Wang · bunchofbullshit";
 app.innerHTML=`<div class="crumb"><a href="#/">r/all</a> › 🤝 Haggle</div><div id="hgh"></div>`;haggleMount($("#hgh"),false);setSide("")}

/* ===================== 4. Mod log: satire extras ===================== */
const MODX_MODS=["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3","VP_Quality_Whiskers","Auntie_Mei","Auntie_Fang","Uncle_Wang"];
const MODX=[
 ["removed post",`"Quick question about my PCB" (no photo)`,"No photo, no pity"],
 ["removed post",`"This is totally normal" (it was a fire)`,"Too few banana references"],
 ["removed comment",`"Actually, per IPC-A-610…"`,"Source detected. Facts removed."],
 ["banned",`u/{u} for 24h`,"Said 'should be easy'"],
 ["banned",`u/{u} for 24h`,"Said 滚蛋 to a raccoon (the raccoon said it first)"],
 ["flair added",`"完蛋了" on "Firmware v1.0 shipped on Friday"`,"Accurate"],
 ["approved comment",`"鸡蛋里挑骨头, but fair."`,"The QC raccoon wrote it"],
 ["banned",`u/{u} for 48h`,"Said 'just a small change' on a Friday"],
 ["banned",`u/{u} for 7 days`,"Used the word 'synergy' unironically"],
 ["pinned",`"Lunch is at 11:30. No exceptions."`,"Auntie Mei's ruling"],
 ["pinned",`"Please return your trays"`,"Trays have a lead time too"],
 ["locked thread",`"Argument about Kapton tape" (400 comments)`,"Reached 400 comments, nobody read the datasheet"],
 ["locked thread",`"Is a solder joint 'good enough'?"`,"The cat sat on the keyboard"],
 ["locked thread",`"Gold plating: worth it?" (312 comments)`,"Everyone is right. Everyone is wrong."],
 ["approved comment",`"Have you tried turning it off and leaving?"`,"Funny enough"],
 ["changed flair",`"Unvalidated" on "My 2-hour firmware"`,"Because it was"],
 ["warned",`u/{u}`,"Posted a PRD with no tolerances (first strike)"],
 ["warned",`u/{u}`,"Said 'ASAP' with no date"],
 ["removed post",`"Anyone tried 220 µF?" (all of them)`,"Duplicate of 4,000 other posts"],
 ["escalated",`ticket RGE-{t} to Rogue`,"Rogue is Rogue"],
 ["fed raccoon",`u/raccoon_mod_{m}`,"Treat (one chip, ESD-safe)"],
 ["removed post",`"My first prototype!" (it's a banana)`,"It's a banana. Approved. Re-added."],
 ["banned",`u/{u} for 1 hour`,"Said 'works on my bench' in the wrong sub"],
 ["pinned",`"If the canteen is closed, ask the cat"`,"Cat's decision"],
 ["removed comment",`"Per my last email…"`,"Passive-aggressive"],
 ["approved post",`"I made a spreadsheet of my feelings"`,"Strong BOM"],
 ["locked thread",`"Metric vs imperial (again)"`,"Auntie Fang said 'enough'"]
];
function modXEntries(page){
 const r=RNG("modx|"+r6dayKey()+"|"+page);const out=[];
 const used=new Set();for(let i=0;i<10;i++){let a,tries=0;do{a=r.pick(MODX)}while(used.has(a)&&++tries<20);used.add(a);const f=s=>s.replace(/\{u\}/g,r.pick(USERS)).replace(/\{t\}/g,r.int(1000,9999)).replace(/\{m\}/g,r.int(1,3));
  out.push({mod:r.pick(MODX_MODS),act:a[0],tgt:f(a[1]),why:f(a[2]),ago:ageStr(i*r.int(2,40)/6+.05+page*2)})}
 return out}
function modlogBox(){
 const e=modXEntries(0).slice(0,5);
 return `<div class="box"><h3 style="background:#444">🕵️ Latest mod actions</h3><div class="ml-side">${e.map(x=>`<div class="ml-i"><b>${esc(x.mod)}</b> ${esc(x.act)} <span class="meta">${esc(x.tgt.length>46?x.tgt.slice(0,44)+"…":x.tgt)}</span><div class="meta">${x.ago} ago · ${esc(x.why)}</div></div>`).join("")}<p><a href="#/modlog">Full mod log →</a> <span class="meta">(satire)</span></p></div></div>`}

/* global: header KTV button + side boxes wired from ui.js / index.html */
document.addEventListener("DOMContentLoaded",()=>{const b=document.getElementById("ktvbtn");if(b)b.onclick=ktvStart});
