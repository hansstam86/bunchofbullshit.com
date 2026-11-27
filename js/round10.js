/* bunchofbullshit — round 10: Huaqiangbei + Shenzhen laowai. HQB Simulator, "How long have you been in Shenzhen?" quiz, SZ glossary, laowai bingo.
   Client-side only. Affectionate, self-deprecating, no politics. */
Object.assign(TROPHIES,{
 r10_hqb:["🏬","Market Walker","Stepped onto the HQB market floor."],
 r10_hqbwin:["📱","Gadget by 18:00","Built a working gadget before closing time."],
 r10_hqbperfect:["🧾","Receipts & Tests","Built the gadget with receipts and tested parts. The real playbook."],
 r10_quiz:["🧭","How Long Have You Been Here?","Took the Shenzhen laowai quiz."],
 r10_elder:["🎣","Fishing Village Elder","Scored the top rank on the laowai quiz."],
 r10_gloss:["📖","SZ Glossary","Opened the Shenzhen survival glossary."]
});
R9_LINKS.push(["#/hqb","🏬","HQB Simulator"],["#/laowaiquiz","🧭","Laowai Quiz"],["#/glossary-sz","📖","SZ Glossary"]);
BINGO.laowai={n:"Laowai life",e:"🧭",p:["'你中文说得很好!'","'Russia?'","'English teacher?'","Shenzhen used to be a fishing village","Farewell party #3","Meituan at 2 a.m.","Walls sweating (回南天)","Typhoon signal 8 = holiday","The favourite restaurant vanished","'Only 1 hour' (2.5 h)","Luohu queue, lane 7","Milk powder for a friend","Power bank rescue","Beggar with a QR code","Face-payment moment","明天 (some day)","马上 (not now)","KTV at 23:00 on a Tuesday","Baijiu strategy: 干杯","Hotpot: point and say 'same'","Hot water cures it","Bring your own tissue","'I came for 6 months in 2012'","Shekou bubble brunch","Coco Park night","OCT Loft hipster","Dameisha beach traffic","A 59-second voice message","Colleague's 3rd English name","CNY: everyone's 'back after the 15th'","Didi driver takes the 'last turn'","'Nobody is from Shenzhen'","'Basically local'","New building overnight","Screen: 'Smart Life'"]};

/* ---------- common bits ---------- */
const r10pad=n=>String(n).padStart(2,"0");
function r10Route(k,seg){
 if(k==="hqb"){viewHqb();return true}
 if(k==="laowaiquiz"){viewQuiz();return true}
 if(k==="glossary-sz"){viewGlossSz();return true}
 return false}

/* ================= HQB SIMULATOR ================= */
const HQB_PARTS=[
 {id:"mcu",e:"🧠",n:"Wi-Fi MCU module",base:68,floor:[3,4,5],bad:"The 'ESP' module boots, then forgets how. Its marking was re-done by a very good pen."},
 {id:"sensor",e:"🌡️",n:"Temp/humidity sensor",base:24,floor:[3,4],bad:"The sensor reads 21 °C. Always. In a freezer. In a kettle."},
 {id:"display",e:"📟",n:"OLED display",base:42,floor:[2,3,4],bad:"The display shows half a sentence and a diagonal line."},
 {id:"battery",e:"🔋",n:"LiPo battery",base:36,floor:[1,2,3],bad:"The battery is a '1000 mAh' that holds 140. It also gets warm. Never use these."},
 {id:"charger",e:"🔌",n:"USB-C charge board",base:18,floor:[1,2,3],bad:"The charge board charges for 4 min and then plays dead."},
 {id:"case",e:"📦",n:"Plastic case",base:30,floor:[1,2,5],bad:"The case is sold as 'ABS' and smells like candle."}];
const HQB_NAMES=["Stall 3-17","Auntie's Corner","Stall by the lift","Boss Lin's","Stall 'Best Price'","Uncle Mai","The Curtain","Stall 14-A","Shoebox Row","'Same Same' Shop","Stall with the baby","Back-room Boss"];
const HQB_FLOORS=[[1,"Floor 1","retail, tourists, LED wall"],[2,"Floor 2","accessories, phone cases"],[3,"Floor 3","modules, 'same same'"],[4,"Floor 4","solutions, WeChat QR"],[5,"Floor 5","the Solution Guys, tea"]];
function hqbNew(){
 const r=RNG("hqb|"+Math.random());const stalls=[];const used={};
 HQB_PARTS.forEach(p=>{
  const fl=R9.shuffle(r,p.floor).slice(0,3);
  fl.forEach((f,i)=>{
   const honest=i===0;const nr=!honest&&(i===1||r()<.5);
   const bad=nr&&r()<.7;
   const nm=(()=>{let x,t=0;do{x=r.pick(HQB_NAMES)}while(used[f+x]&&++t<30);used[f+x]=1;return x})();
   stalls.push({id:stalls.length,part:p.id,floor:f,name:nm,receipt:!nr,bad,ask:Math.round(p.base*(nr?r.int(55,80)/100:r.int(95,125)/100)),floorPct:r.int(62,85)/100,patience:3,cool:0,sold:false,mood:2,tester:r()<.22})})});
 R9.shuffle(r,stalls);
 return{seed:Date.now(),time:540,budget:300,floor:1,stalls,inv:[],log:["09:00. You enter the market with a backpack and a plan. The plan is 'a gadget by 18:00'."],over:false,crazeOn:false,ev:null,sel:null}}
let HQB=null;
const hqbClock=m=>r10pad(Math.floor(m/60))+":"+r10pad(m%60);
function hqbLog(S,m){S.log.unshift(hqbClock(S.time)+" "+m);S.log=S.log.slice(0,14)}
function hqbEvent(S){
 const r=RNG("hqbe|"+S.seed+"|"+S.time);if(!r.chance(.38))return;
 const k=r.pick(["trolley","craze","weigh","tomorrow","tea","power","cheese","expo","tailor","exit","dafen","airport","ghost","scanner"]);
 if(k==="trolley"){S.time+=15;if(S.inv.length&&r.chance(.5)){const lost=S.inv.pop();const ls=S.stalls.find(x=>x.id===lost.stall);if(ls)ls.sold=false;hqbLog(S,"🛒 A trolley uncle runs you over (让一让!). You lose 15 min and drop your "+HQB_PARTS.find(p=>p.id===lost.part).n+" under a cart. It does not come back.")}else hqbLog(S,"🛒 A trolley uncle runs you over. 让一让! −15 min. He apologises in 4 languages (all 'move').")}
 else if(k==="craze"){S.crazeOn=true;hqbLog(S,"📈 A new craze hits the floor: LED masks. Every stall now asks +15%. Your voice sounds weaker.")}
 else if(k==="weigh"){hqbLog(S,"⚖️ An auntie weighs your pocket of bits on a kitchen scale and says '9,970'. You have 3. You leave.");S.time+=5}
 else if(k==="tomorrow"){hqbLog(S,"📆 A stall offers 'sample tomorrow, no problem'. 没问题. You do not have a tomorrow. (Closing time 18:00.)")}
 else if(k==="tea"){S.time+=20;hqbLog(S,"🍵 A stall owner insists you drink tea first. It would be rude to leave. −20 min. The tea is great.")}
 else if(typeof hqbEvent11==="function"&&hqbEvent11(S,k,r)){}
 else if(k==="power"){hqbLog(S,"🔋 Your phone is at 4%. A shared power-bank station saves your day. (¥8 deducted from budget.)");S.budget-=8}
}
function hqbAdvance(S,min){S.time+=min;if(S.time>=1080&&!S.over){S.time=1080;S.over=true;hqbLog(S,"🔔 18:00. Closing time. The shutters come down. The trolley uncles go home.")}}
function hqbResult(S){
 const have=new Set(S.inv.map(i=>i.part));const missing=HQB_PARTS.filter(p=>!have.has(p.id));
 const bads=S.inv.filter(i=>i.bad&&!i.tested);const rec=S.inv.filter(i=>!i.receipt).length;const unt=S.inv.filter(i=>!i.tested).length;
 let h,tip,cls="res",win=false;
 if(missing.length){h=`🛍️ Closing time with ${6-missing.length}/6 parts. Missing: ${missing.map(m=>m.n).join(", ")}.`;cls="res bad";tip="Make a shopping list per floor and buy the long-pole part (module/display) first. Buy the easy stuff (cable, case) when you pass by."}
 else if(bads.length){h=`💥 You built it. It booted, then did a smell. ${HQB_PARTS.find(p=>p.id===bads[0].part).bad}`;cls="res bad";tip="Chips and batteries can be re-marked or a lower grade. Test every part before you leave the market (that's what the test booth is for). Prefer stalls that give a receipt and a datasheet."}
 else{win=true;
  const perfect=rec===0&&unt===0;
  h=perfect?`🏆 It works. Receipts for everything. Every part tested. Boss Lin cried a little. The real playbook is: receipt, datasheet, test before you leave.`:`✅ It works! ${rec?rec+" part(s) had no receipt. ":""}${unt?unt+" part(s) were untested (you got lucky). ":""}Next time: receipts + test everything.`;
  tip="At the market, a receipt (发票) and a datasheet are your first QC step. Test with your own bench before leaving. Re-marked chips exist. The cheapest stall is not always the cheapest part.";
  if(perfect)trophy("r10_hqbperfect");trophy("r10_hqbwin");JUICE.sfx("win")}
 return{h,tip,cls,win,missing,rec,unt,left:1080-S.time}}
function viewHqb(){
 trophy("r10_hqb");stat("r10hqb");document.title="HQB Simulator · bunchofbullshit";
 if(!HQB||HQB.over&&HQB.res&&HQB.res.done)HQB=hqbNew();
 app.innerHTML=R9.head("🏬","HQB Simulator","Build a working gadget in one day at the electronics market. <b>Budget ¥300, closing time 18:00.</b> Walk the floors, haggle, test your parts, avoid the trolley. Everything is fictional. The real tips are not.")+`<div id="hqb"></div>`;
 setSide("");const host=$("#hqb");
 const draw=()=>{
  const S=HQB;const here=S.stalls.filter(s=>s.floor===S.floor);
  const have=Object.fromEntries(S.inv.map(i=>[i.part,i]));
  const parts=HQB_PARTS.map(p=>{const h=have[p.id];return `<span class="hq-chip${h?" ok":""}${h&&h.bad&&h.tested?" bad":""}">${p.e} ${esc(p.n)}${h?` ✓${h.receipt?" 🧾":""}${h.tested?" 🔬":""}`:""}</span>`}).join("");
  const map=HQB_FLOORS.slice().reverse().map(f=>`<button class="hq-floor${f[0]===S.floor?" here":""}" data-f="${f[0]}" ${S.over?"disabled":""}><b>${f[1]}</b><span>${esc(f[2])}</span>${f[0]===S.floor?"<i>🧍 you</i>":""}</button>`).join("");
  const pctLeft=Math.max(0,100-Math.round((S.time-540)/(1080-540)*100));
  const stall=s=>{const p=HQB_PARTS.find(x=>x.id===s.part);const ask=Math.round(s.ask*(S.crazeOn?1.15:1));const owned=!!have[s.part];
   return `<div class="pcard hq-stall${s.sold?" sold":""}"><div class="hq-sh"><span class="hq-pe">${p.e}</span><div><b>${esc(s.name)}</b><div class="meta">${esc(p.n)} · ${s.receipt?"🧾 gives receipt + datasheet":"💵 cash, no receipt, 'trust me'"}${s.tester?" · 'tester price'":""}</div></div><div class="hq-pr">¥${ask}</div></div>
   ${s.black?`<div class="meta">❌ Your test showed this stall's part is bad. You are not buying here again.</div>`:s.sold?`<div class="meta">Sold to you.</div>`:s.cool>S.time?`<div class="meta">😤 ${esc(s.name)} is not talking to you until ${hqbClock(s.cool)}.</div>`:`<div class="tool-row hq-act"><button class="btn" data-buy="${s.id}" ${S.over||owned?"disabled":""}>Buy ¥${ask}</button><button class="btn ghost" data-off="${s.id}:90" ${S.over||owned?"disabled":""}>Offer 90%</button><button class="btn ghost" data-off="${s.id}:75" ${S.over||owned?"disabled":""}>Offer 75%</button><button class="btn ghost" data-off="${s.id}:60" ${S.over||owned?"disabled":""}>Offer 60%</button></div>${owned&&!s.sold?`<div class="meta">You already have a ${esc(p.n)}.</div>`:""}`}</div>`};
  const inv=S.inv.map((i,ix)=>{const p=HQB_PARTS.find(x=>x.id===i.part);return `<div class="hq-inv"><span>${p.e} <b>${esc(p.n)}</b> ¥${i.paid}${i.receipt?" 🧾":" (no receipt)"}</span>${i.tested?`<span class="${i.bad?"hq-bad":"hq-ok"}">${i.bad?"❌ failed test":"✅ tested OK"}</span>`:`<button class="btn ghost" data-test="${ix}" ${S.over?"disabled":""}>🔬 Test (¥10, 20 min)</button>`}</div>`}).join("")||`<div class="meta">Your backpack is empty. Your confidence is not.</div>`;
  const res=S.over?(S.res||(S.res=hqbResult(S))):null;
  host.innerHTML=`<div class="pcard hq-top"><div class="hq-clock">🕘 ${hqbClock(S.time)}</div><div class="hq-bar"><i style="width:${pctLeft}%"></i></div><div class="hq-money">💴 ¥${Math.round(S.budget)}</div><div class="hq-parts">${parts}</div></div>
  <div class="hq-grid"><div class="hq-col"><div class="hq-map">${map}</div>${S.crazeOn?`<div class="meta">📈 LED-mask craze: asks +15%.</div>`:""}</div>
  <div class="hq-col">${here.length?here.map(stall).join(""):`<div class="pcard"><div class="meta">Nothing but LED walls and a trolley. Try another floor.</div></div>`}</div></div>
  <div class="pcard"><h3 style="margin:0 0 6px">🎒 Backpack</h3>${inv}<div class="facbtns" style="margin-top:8px"><button class="btn ghost" id="hqwait" ${S.over?"disabled":""}>🍵 Have tea (+20 min, resets stall moods)</button><button class="btn" id="hqend" ${S.over?"disabled":""}>🏁 Close the day and build it</button><button class="btn ghost" id="hqre">🔁 New day</button></div></div>
  ${res?`<div class="pcard"><div class="${res.cls}">${esc(res.h)}</div><div class="tool-nudge">💡 <b>Real tip:</b> ${esc(res.tip)}</div></div>`:""}
  <div class="pcard"><h3 style="margin:0 0 6px">📜 Log</h3><div class="moq-log">${S.log.map(l=>`<div class="mb">${esc(l)}</div>`).join("")}</div></div>`;
  host.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{if(S.over)return;const f=+b.dataset.f;if(f===S.floor)return;const d=Math.abs(f-S.floor)*10+5;S.floor=f;hqbAdvance(S,d);hqbLog(S,`🛗 Floor ${f}. (${d} min, incl. escalator negotiation.)`);if(!S.over)hqbEvent(S);if(S.time>=1080)S.over=true;draw()});
  host.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>buy(+b.dataset.buy,1));
  host.querySelectorAll("[data-off]").forEach(b=>b.onclick=()=>{const [id,p]=b.dataset.off.split(":");buy(+id,+p/100)});
  host.querySelectorAll("[data-test]").forEach(b=>b.onclick=()=>{const it=S.inv[+b.dataset.test];if(S.budget<10)return toast("Not enough for the test booth. Even ¥10 is a lot at 17:40.");S.budget-=10;hqbAdvance(S,20);it.tested=true;hqbLog(S,it.bad?"🔬 Test booth: "+HQB_PARTS.find(p=>p.id===it.part).n+" FAILED. Buy another before closing!":"🔬 Test booth: "+HQB_PARTS.find(p=>p.id===it.part).n+" is OK.");if(it.bad){S.inv.splice(+b.dataset.test,1);const st=S.stalls.find(x=>x.id===it.stall);if(st){st.sold=false;st.black=true}}draw()});
  $("#hqwait").onclick=()=>{hqbAdvance(S,20);S.stalls.forEach(s=>{s.cool=0;s.patience=3});hqbLog(S,"🍵 You sit. You drink the tea. The stalls forget you were rude.");if(!S.over)hqbEvent(S);draw()};
  $("#hqend").onclick=()=>{S.over=true;S.time=Math.max(S.time,1080-0);hqbLog(S,"🏁 You close the day and build the gadget on the metro ride home.");draw()};
  $("#hqre").onclick=()=>{HQB=hqbNew();draw()}};
 function buy(id,pct){
  const S=HQB;if(S.over)return;const s=S.stalls.find(x=>x.id===id);const ask=Math.round(s.ask*(S.crazeOn?1.15:1));
  if(pct>=1){if(S.budget<ask)return toast("Not enough budget. The raccoons suggest a cheaper stall.");S.budget-=ask;s.sold=true;S.inv.push({part:s.part,paid:ask,receipt:s.receipt,bad:s.bad,tested:false,stall:s.id});hqbAdvance(S,5);hqbLog(S,`🛍️ Bought ${HQB_PARTS.find(p=>p.id===s.part).n} for ¥${ask} at ${s.name}.`);draw();return}
  const offer=Math.round(ask*pct);hqbAdvance(S,5);
  if(offer/ask>=s.floorPct-(s.mood*.0)){
   if(S.budget<offer)return toast("Not enough budget.");S.budget-=offer;s.sold=true;S.inv.push({part:s.part,paid:offer,receipt:s.receipt,bad:s.bad,tested:false,stall:s.id});hqbLog(S,`🤝 ${s.name} accepts ¥${offer} for the ${HQB_PARTS.find(p=>p.id===s.part).n}. ${s.tester?"('tester price', you said.) ":""}"Boss, best price."`);}
  else{s.patience--;const lines=["'Aiyo, this is already friend price.'","'You buy 10 pcs, I do that. You buy 1, I do… no.'","'Boss. Same same. My cost is higher than your offer.'","She weighs the idea on the scale. The scale disagrees."];hqbLog(S,`🙅 ${s.name}: ${lines[Math.floor(Math.random()*lines.length)]} (counter: keep asking or walk)`);
   if(s.patience<=0){s.cool=S.time+60;hqbLog(S,`😤 ${s.name} stops talking to you for 1 h.`);s.patience=3}}
  draw()}
 draw()}

/* ================= LAOWAI QUIZ ================= */
const LQ=[
 ["Someone says 'you speak Chinese very well!' after your 你好. How often does that happen?",["Never. I just arrived.","Once.","Every Didi ride","It stopped. I'm now 'basically local'."]],
 ["Where do they think you're from?",["Nobody asks.","The right country, after 3 tries","Russia. Always Russia.","I answer 'Shenzhen'. They believe me."]],
 ["How do you pay for things?",["Cash and a foreign card (hopeful)","A mix, and a small prayer","Face. QR. Done.","I also pay the beggar by QR. It's fine."]],
 ["What does 马上 mǎshàng mean?",["'Right now' (I believe)","'Soon'","'Not now'","'Whatever happens next, including never'"]],
 ["What do you do on a typhoon signal 8?",["Panic. Buy water.","Check the news. Then check again.","Nothing. It's a holiday.","Make hotpot. The factory still emails."]],
 ["Your favourite restaurant:",["I don't have one yet.","One I found last week.","It closed. I found another. It closed.","It closed. It's a phone shop. I remember it fondly."]],
 ["'Only 1 hour' to the factory means:",["1 hour","1.5 hours","2.5 hours","It means 'bring snacks and a book'"]],
 ["The border crossing:",["I've never done it.","Once. For the visa.","I know which lane moves.","I carry milk powder for 5 friends and a kettle for a sixth."]],
 ["回南天 (walls sweating) means:",["I hear it's humid.","Oh, that. The walls.","I own a dehumidifier.","I own FIVE dehumidifiers and a mouldy guitar."]],
 ["How many 'last nights in China' parties have you had?",["None.","I'm planning my first.","Two.","Three. The fourth is on the calendar."]],
 ["The restaurant says 'spicy?'",["Yes please. (regret)","Little spicy.","No spicy. Tissues ready.","I order without looking. They bring what they like."]],
 ["Hot water as medicine:",["Nonsense.","Interesting.","I drink it daily.","I give it to my friends. I believe."]],
 ["How long have you been here?",["Under 3 months","About a year","Around 5 years","Since 2012. 'For six months.'"]],
 ["The stall says 'tester price'. You think:",["Cool, a discount!","Hmm.","It's for 1 piece. Obviously.","It's for 1 piece, and it's a feeling."]],
 ["Where do you live?",["Hotel, still unpacking.","Futian. Close to the metro.","Shekou. Brunch within 400 m.","Wherever the building is today."]]];
const LQ_RANKS=[
 [0,7,"Fresh off the Luohu border","🧳","You still photograph the metro. You say 'Hello' at the machine. The driver loves you. You have a long way to go, and a very nice hotel.","Real tip: learn the numbers, 'no spicy' and 'where is the toilet' first. Then 谢谢."],
 [8,15,"Still Photographing Everything","📸","You've learned 'Russia?' is a greeting. You've eaten a thing you couldn't name and loved it. You carry tissue now.","Real tip: save your building address in Chinese on your phone."],
 [16,23,"Knows 'No Ice'","🧊","You order without a menu. You don't panic at the border. You still can't read the menu. You know the 'last turn'.","Real tip: add a power bank and an eSIM or local number to your pack."],
 [24,31,"Has an Opinion About the Metro","🚇","You prefer Line 7 over 5, and you'll say why. You've been to Shekou on purpose. You have a favourite stall.","Real tip: your WeChat is a second passport. Keep it tidy."],
 [32,39,"Farewell Party Veteran","🎉","You say 'I'm leaving in March' in every March. You've seen 3 restaurants close and 4 metros open. Your friends are all leaving. You are not.","Real tip: write the contact list in a notebook. WeChat will not always be there for you."],
 [40,60,"Fishing Village Elder","🎣","You remember when this was all a fishing village. You also remember 2012, which is when you came 'for six months'. You are the museum.","Real tip: write the stories down. The noodle place is a phone shop now."]];
function lqRank(s){return LQ_RANKS.find(r=>s>=r[0]&&s<=r[1])||LQ_RANKS[0]}
function viewQuiz(){
 stat("r10quiz");document.title="How long have you been in Shenzhen? · bunchofbullshit";
 let i=0;const ans=[];
 const host=()=>$("#lqh");
 app.innerHTML=R9.head("🧭","How Long Have You Been in Shenzhen?",LQ.length+" questions. Pick the answer that is <b>closest to your life</b>. Result: a rank from 'Fresh off the Luohu border' to 'Fishing Village Elder', with a shareable card. Affectionate. We're the joke.")+`<div id="lqh"></div>`;setSide("");
 const q=()=>{
  const x=LQ[i];host().innerHTML=`<div class="pcard"><div class="meta">Question ${i+1} / ${LQ.length}</div><div class="hq-bar" style="margin:6px 0 10px"><i style="width:${Math.round(i/LQ.length*100)}%"></i></div><h2 style="margin:0 0 10px;font-size:19px">${esc(x[0])}</h2><div class="lq-opts">${x[1].map((o,k)=>`<button class="btn ghost lq-o" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`;
  host().querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{ans.push(+b.dataset.k);i++;JUICE.beep(400+i*30,.07,"square",.05);i<LQ.length?q():result()})};
 function result(){
  const sc=ans.reduce((a,b)=>a+b,0);const rk=(typeof lqSpecial==="function"&&lqSpecial(ans))||lqRank(sc);trophy("r10_quiz");if(rk[2]==="Fishing Village Elder")trophy("r10_elder");
  LS.set("r10quiz",{sc,rk:rk[2]});
  host().innerHTML=`<div class="pcard" style="text-align:center"><div style="font-size:58px">${rk[3]}</div><div class="meta">Your rank (${sc}/${LQ.length*3} points)</div><h1 style="margin:4px 0">${esc(rk[2])}</h1><p>${esc(rk[4])}</p><div class="tool-nudge">💡 ${esc(rk[5])}</div></div>
  <div class="pcard dipwrap"><canvas id="lqcv" width="1200" height="630" style="width:100%;height:auto;border:1px solid var(--bd)"></canvas></div>
  <div class="pcard dip-ui"><div class="r9form"><label class="meta">Your name on the card (optional)</label><input id="lqn" maxlength="30" placeholder="Dave (since 2012)"></div><div class="facbtns"><button class="btn" id="lqpng">⬇ Download PNG</button><button class="btn ghost" id="lqli">in Share on LinkedIn</button><button class="btn ghost" id="lqcopy">🔗 Copy link</button><button class="btn ghost" id="lqagain">🔁 Again</button></div></div>`;
  const cv=$("#lqcv");const redraw=()=>lqDraw(cv,$("#lqn").value,rk,sc);redraw();$("#lqn").oninput=redraw;
  $("#lqpng").onclick=()=>cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="shenzhen-laowai-rank.png";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},"image/png");
  $("#lqli").onclick=()=>window.open("https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://bunchofbullshit.com/#/laowaiquiz"),"_blank","noopener");
  $("#lqcopy").onclick=()=>{try{navigator.clipboard.writeText("https://bunchofbullshit.com/#/laowaiquiz")}catch(e){}toast("Link copied. Send it to Dave.")};
  $("#lqagain").onclick=()=>viewQuiz()}
 q()}
function lqDraw(cv,name,rk,sc){
 const W=1200,Hh=630,g=cv.getContext("2d");g.clearRect(0,0,W,Hh);
 const gr=g.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,"#fff0d9");gr.addColorStop(1,"#ffd6a5");g.fillStyle=gr;g.fillRect(0,0,W,Hh);
 g.strokeStyle="#c1121f";g.lineWidth=12;g.strokeRect(24,24,W-48,Hh-48);g.strokeStyle="#c9a227";g.lineWidth=3;g.strokeRect(44,44,W-88,Hh-88);
 g.textAlign="center";g.fillStyle="#7a1d1d";g.font="700 26px Georgia,serif";g.fillText("HOW LONG HAVE YOU BEEN IN SHENZHEN?",W/2,110);
 g.font="140px serif";g.fillStyle="#1c1c1c";g.fillText(rk[3],W/2,260);
 g.font="900 66px Georgia,serif";g.fillStyle="#c1121f";let t=rk[2],fs=66;while(g.measureText(t).width>W-160&&fs>34){fs-=4;g.font=`900 ${fs}px Georgia,serif`}g.fillText(t,W/2,355);
 g.font="italic 28px Georgia,serif";g.fillStyle="#3a2a1a";
 const words=rk[4].split(" ");let line="",y=420;words.forEach(w=>{const t2=line?line+" "+w:w;if(g.measureText(t2).width>W-240){g.fillText(line,W/2,y);y+=36;line=w}else line=t2});g.fillText(line,W/2,y);
 const nm=(name||"").trim().slice(0,30);g.font="700 30px Georgia,serif";g.fillStyle="#1c1c1c";g.fillText(nm?nm+" · "+sc+"/"+LQ.length*3:sc+"/"+LQ.length*3+" points",W/2,540);
 g.font="20px Georgia,serif";g.fillStyle="#7a1d1d";g.fillText("bunchofbullshit.com/#/laowaiquiz · 老外 edition · affectionate and made up",W/2,584)}

/* ================= SZ GLOSSARY ================= */
const GLOSS_SZ=[
 ["差不多","chàbuduō","'differs not much'","About the same. Not the same. The standard of precision for most things.","'Is it the same as the sample?' '差不多.' (It's a different colour.)","Real tip: ask for a number and a tolerance. 差不多 is not a spec."],
 ["没问题","méi wèntí","'no problem'","Yes, I heard you. There may be a problem. I'll find out later.","'Can you make it by Friday?' '没问题.' (It's Thursday. They have not started.)","Real tip: ask for a date and a photo."],
 ["明天","míngtiān","'tomorrow'","Some day. Possibly tomorrow. Possibly the 15th.","'Sample?' '明天.' (It's a different 明天.)","Real tip: ask 'which date can I put in my calendar?'"],
 ["马上","mǎshàng","'on the horse'","Soon. Not now. 'Right away' in the sense of 'in a bit'.","'Where is the food?' '马上.' (It's another hour.)",""],
 ["靠谱","kàopǔ","'leaning on a tune'","Reliable. Someone you can trust. The highest praise for a supplier.","'He's 靠谱.' = Give him the order.","Real tip: ask other founders 'is X 靠谱?' before the contract."],
 ["不靠谱","bú kàopǔ","'not leaning on a tune'","Unreliable. A wobbly sample. A guy who says 明天.","'The 5th-floor solution guy is 不靠谱.'",""],
 ["回南天","huínántiān","'return-to-the-south day'","The season in March/April when warm humid air makes walls and floors sweat.","'The walls are crying. It's 回南天.'","Real tip: store parts and boards in sealed boxes with silica gel."],
 ["干杯","gānbēi","'dry the cup'","Cheers, finish your glass. Baijiu-dinner strategy: sip, smile, delegate.","'干杯!' (You were supposed to sip.)",""],
 ["老外","lǎowài","'old outside'","Foreigner. Used affectionately and neutrally. We use it for ourselves.","'The 老外 group chat has {n} members, 2 are Frank.'",""],
 ["来了就是深圳人","láile jiùshì Shēnzhènrén","'Came = Shenzhener'","The city motto: you came, so you belong. Nobody is from here.","Said at every dinner with a stranger.",""],
 ["样品","yàngpǐn","'sample'","A prototype. Not production. Not 'the same as production'.","'Where's my 样品?' '明天.'","Real tip: demand a golden sample, signed by both parties."],
 ["现货","xiànhuò","'present goods'","In stock. (Possibly in a cousin.)","'现货?' '有,有.' (Maybe.)","Real tip: ask for a photo of the stock with a date note."],
 ["尾货","wěihuò","'tail goods'","Leftover or surplus stock. Where Shoebox Chen lives.","'尾货, half price, no returns.'","Real tip: test it, always."],
 ["发票","fāpiào","'issue ticket'","The official invoice. For a company. A real one has a stamp and a code.","'有发票吗?' 'Yes. +8%.'","Real tip: ask for it. The stall that gives you one is the stall that stays."],
 ["打样","dǎyàng","'hit a sample'","Making a prototype or sample, usually in a few days.","'The 打样 will take 7 days.'",""],
 ["小批量","xiǎo pīliàng","'small batch'","A small order: 100–1,000 pcs. 'Small customer'.","'We can do 小批量, but price is higher.'",""],
 ["包邮","bāoyóu","'wrapped post'","Free shipping included in the price.","'包邮!' (Carton included. Dignity not.)",""],
 ["红包","hóngbāo","'red packet'","The red envelope with money. For CNY, weddings and WeChat.","'发个红包.' (Send a little.)",""],
 ["外卖","wàimài","'outside sell'","Takeaway. Delivery culture. 20 minutes.","'点外卖.' (Order delivery.)",""],
 ["快递","kuàidì","'fast deliver'","Courier. Parcel. The locker code is a spiritual test.","'快递到了.' (It's in the locker.)",""],
 ["让一让","ràng yi ràng","'let one let'","Make way! The trolley uncle's anthem.","'让一让!' (Move.)",""],
 ["没办法","méi bànfǎ","'no method'","Nothing can be done. A full stop disguised as a shrug.","'没办法.' (There's a way. Not today.)",""],
 ["随便","suíbiàn","'follow convenience'","Whatever. Anything is fine. (It's not.)","'吃什么?' '随便.'",""],
 ["辛苦了","xīnkǔ le","'bitter-toil done'","Thanks for your hard work. Said to workers, cooks, drivers, everyone.","'辛苦了!' (It works every time.)",""],
 ["吃了吗","chī le ma","'have you eaten?'","A greeting. It means 'hello' and 'I care' and 'lunch?'.","'吃了吗?' '吃了.' (Even if not.)",""],
 ["麻烦","máfan","'hemp-trouble'","Troublesome, a nuisance. Also: 'sorry to bother you'.","'麻烦你.' (Politeness with a dent.)",""],
 ["稍等","shāoděng","'slightly wait'","Please wait a moment. A moment is a unit.","'稍等!' (It's {n} minutes.)",""],
 ["搞定","gǎodìng","'wrap it up'","Done! Fixed! Sorted.","'搞定了!' (It's not done.)",""],
 ["看情况","kàn qíngkuàng","'look at the situation'","It depends. A way to say 'maybe' without saying 'maybe'.","'能做吗?' '看情况.'",""],
 ["下次","xiàcì","'next time'","Never, politely. Or later.","'下次吧.' (I won't call.)",""],
 ["加微信","jiā wēixìn","'add WeChat'","The way to exchange contacts. Replaces business cards and trust.","'加个微信.' (QR, scan, done.)",""],
 ["贴牌","tiēpái","'stick brand'","OEM: a product with your label on it.","'We can do 贴牌.' (It's the same product.)","Real tip: ask what is the factory's own design vs. yours."],
 ["吃饭了没","chīfàn le méi","'eaten-meal-or-not'","'Have you eaten yet?' Often asked at 11:25 a.m. as an invitation to lunch.","Said just before the canteen door closes.",""]];
function viewGlossSz(){
 trophy("r10_gloss");stat("r10gloss");document.title="Shenzhen Survival Glossary · bunchofbullshit";
 app.innerHTML=R9.head("📖","Shenzhen Survival Glossary","The words you hear every day, with hanzi, pinyin, literal meaning and what they <b>really</b> mean. Affectionate. Pinyin with tones. Like the egg cards, but for laowai.")+
 `<div class="pcard dip-ui"><input id="gq" class="r9in" placeholder="Search: 明天, tomorrow, tea…" style="width:100%;box-sizing:border-box;padding:10px;background:var(--soft);color:var(--ink);border:1px solid var(--line);border-radius:6px"></div><div id="gl" class="gl-grid"></div>`;setSide("");
 const render=q=>{q=(q||"").toLowerCase();const rows=GLOSS_SZ.filter(g=>!q||g.join(" ").toLowerCase().includes(q));
  $("#gl").innerHTML=rows.map(g=>`<div class="pcard gl-card"><div class="gl-zh">${esc(g[0])}</div><div class="gl-py">${esc(g[1])}</div><div class="meta">literally: <i>${esc(g[2])}</i></div><div class="gl-me">${esc(g[3])}</div><div class="meta">e.g. ${esc(g[4].replace("{n}",String(5+Math.floor(Math.random()*40))))}</div>${g[5]?`<div class="tool-nudge" style="margin-top:6px">💡 ${esc(g[5])}</div>`:""}</div>`).join("")||`<div class="pcard meta">Nothing found. Try 'tomorrow'.</div>`};
 render("");$("#gq").oninput=e=>render(e.target.value)}

/* ================= SPRINKLES: canteen + factory events ================= */
(function(){
 if(typeof CAN_B!=="undefined")CAN_B.push("Stall-Side Congee (counted by weight)","Market Jianbing, Receipt Optional","Tea Egg With Datasheet");
 if(typeof CAN_L!=="undefined")CAN_L.push("Huaqiangbei Hotpot (point and say 'same')","Floor-3 Noodles (same same)","Shoebox Dumplings (don't ask how)","Reel-by-Weight Fried Rice (±3 pcs)");
 if(typeof CAN_D!=="undefined")CAN_D.push("Meituan 2 a.m. Late Dumplings (22 min)","Visa-Run Milk Tea, Take Home","Farewell-Party Leftovers (4th farewell)");
 if(typeof FAC_EV!=="undefined"){
  FAC_EV.mingtian={t:"📆 A supplier writes: '明天 for the part. No problem.' It's a rolling tomorrow.",o:[["Wait till tomorrow",S=>{S.orders=Math.max(0,S.orders-10);return"Tomorrow came. The part did not. Orders −10."}],["Ask for a date + photo (−20)",S=>{S.cash-=20;S.orders=Math.min(100,S.orders+8);return"A real date appeared! −20 for the courier. Orders +8."}]]};
  FAC_EV.hqbcraze={t:"📈 A craze hits: LED masks. Every stall near the market now sells them. Your supplier is distracted.",o:[["Chase the craze (−40, orders +15)",S=>{S.cash-=40;S.orders=Math.min(100,S.orders+15);return"You made 40 masks. The craze left. Orders +15, cash −40."}],["Ignore it",S=>{S.cash+=20;return"Boring wins. +20 for not buying inventory."}]]}}
})();
