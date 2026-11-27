/* bunchofbullshit — 🧰 Tools: five client-side toys. Nothing leaves your browser. All made up (with a few real tips hiding inside). */
TROPHIES.tool=["🧰","Tool Time","Used a bullshit tool. It said something rude."];
const TOOLS=[
 {id:"excuse",e:"🧾",n:"Supplier Excuse Generator",d:"Plausible-absurd reasons why your order is late."},
 {id:"leadtime",e:"⏳",n:"Real Lead Time Calculator",d:"Quoted weeks in. Real weeks out. Funny breakdown included."},
 {id:"pitch",e:"🎤",n:"Startup Name + Pitch Generator",d:"'Uber for soldering irons.' Investors in 3, 2, 1."},
 {id:"moq",e:"🥃",n:"MOQ Negotiator",d:"You want 50. Boss Wang wants 5,000 and a hotpot."},
 {id:"roulette",e:"🎰",n:"BOM Cost-Down Roulette",d:"Spin. Remove a part. See what breaks."}
];
const TOOLNUDGE=`<div class="tool-nudge">🛠️ <b>Want to build the real thing?</b> Post it in <a href="#/r/buildthisbullshit">r/buildthisbullshit</a>: describe the absurd idea, then explain how you'd actually make it. Real hardware people welcome. <button class="btn ghost" id="tnpost">Post it →</button></div>`;
function toolShell(t,inner,extra){
 return `<div class="crumb"><a href="#/">r/all</a> › <a href="#/tools">🧰 Tools</a> › ${esc(t.n)}</div>
 <div class="pcard tool"><div style="font-size:34px">${t.e}</div><h1>${esc(t.n)}</h1><div class="meta">${esc(t.d)} Runs in your browser. Results are bullshit (mostly).</div>${inner}${extra||""}${TOOLNUDGE}</div>`}
function toolWire(){const b=$("#tnpost");if(b)b.onclick=()=>{go("/r/buildthisbullshit");setTimeout(()=>$("#postbtn").click(),80)}}
function copyTxt(t){try{navigator.clipboard.writeText(t);toast("Copied. Go be wrong in public.")}catch(e){toast("Select and copy. The clipboard is on strike.")}}
const tpick=a=>a[Math.floor(Math.random()*a.length)];
const tint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

function viewTools(){
 document.title="Tools · bunchofbullshit";setSide("");
 app.innerHTML=`<div class="crumb"><a href="#/">r/all</a> › 🧰 Tools</div><div class="pcard"><h1>🧰 Tools</h1><div class="meta">${TOOLS.length} toys for hardware people (and their aunties). Client-side. Nothing is stored. Everything is wrong.</div></div>`+
  TOOLS.map(t=>`<a class="pcard toolcard" href="#/tool/${t.id}"><span style="font-size:34px">${t.e}</span><div><b>${esc(t.n)}</b><div class="meta">${esc(t.d)}</div></div></a>`).join("")}

/* ---- 1. Supplier Excuse Generator ---- */
const EX_OPEN=["Dear customer, regarding your order:","Boss says sorry, but","Very sorry boss,","Update on your order:","We have a small situation,","Good news and bad news.","Quick update (sorry):","No problem, but","Honest answer:","I ask engineer. Engineer says:"];
const EX_CAUSE=["the mould is resting","the raw material was moved by a cat","a typhoon 800 km away has made the paint 'unhappy'","Chinese New Year starts earlier this year (it moved)","the QC inspector found a scratch visible only from the moon","the machine is in a good mood but the operator is not","the drawing was 'updated' last Friday (not by us)","the courier lost the courier","the forklift is on a coffee break that started in March","the supplier of the supplier is in a meeting","the sample was perfect, so we are worried","the factory dog sat on the PO","the paint dried too fast. It's a record","the screw is stuck at customs. The screw has a lawyer","we are waiting for the oven to forgive the PCB","the boss's cousin changed the packaging","Mercury is in retrograde and so is the shipment","the stencil is 'finishing its thoughts'","the part shortage is a rumour, and the rumour is out of stock","the batteries need to 'rest' in a safe, quiet room","the line manager discovered the 'M' in 'MOQ' means 'Mystery'","the drop-test rig has a new hobby","the paperwork is right but in the wrong cupboard","the thermal paste is on holiday","the new firmware is 'compiling' since Tuesday","the delivery truck is waiting for the delivery truck","the lamination machine had a feeling","the whole line moved to the next-door building (and left the line)","the tooling is 'almost'","the golden sample moved to another drawer and became a prototype"];
const EX_EFFECT=["So we need a small adjustment.","This changes nothing. And everything.","Don't worry. Please worry a little.","We will now do it better.","Quality is our priority. Speed is our hobby.","This is normal in our industry. (It's not.)","We have a plan. The plan has a plan.","Price is unchanged. (Except the price.)","We already told you. (We didn't.)","Same same, but later."];
const EX_DATE=["New date: next week.","New date: 'after the holiday'.","New date: 2 weeks. (Which 2 weeks? Yes.)","New date: soon. Very soon. Soon-ish.","New date: tomorrow. (A tomorrow.)","New date: depends on the cat.","New date: 15 working days from the next 15 working days.","New date: when the stars align and the paperwork too.","New date: Q-next.","New date: 'in 7 to 10 days' (days defined by management).","New date: end of the month. Which month? Good question.","New date: after your deposit has been 'seen'."];
const EX_END=["Please stay calm.","Thank you for your understanding!","Boss says: friend price remains.","Real tip: always ask for a daily or weekly photo of the line. Excuses hate photos.","Sorry for the inconvenience. (The inconvenience is you.)","We love you. Don't call.","Please send 30% more deposit for the excuse.","Please confirm receipt of this excuse.","(Real tip: ask for the production schedule and the date the material arrives, not just 'delivery'.)","No problem!"];
function viewExcuse(){
 const t=TOOLS[0];document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-out" id="exout"></div><div class="tool-row"><button class="btn" id="exgo">🎲 Another excuse</button><button class="btn ghost" id="excp">📋 Copy</button></div><div class="meta" id="exmeta"></div><div id="exhist" class="tool-hist"></div>`);
 let hist=[],cur="",n=0;
 function gen(){const txt=`${tpick(EX_OPEN)} ${tpick(EX_CAUSE)}. ${tpick(EX_EFFECT)} ${tpick(EX_DATE)} ${tpick(EX_END)}`;
  if(cur){hist.unshift(cur);hist=hist.slice(0,4)}cur=txt;n++;
  $("#exout").textContent=txt;$("#exmeta").innerHTML=`Believability: <b>${tint(3,97)}%</b> · Excuses generated this visit: ${n} · Probability the real reason is simpler: 100%`;
  $("#exhist").innerHTML=hist.length?`<div class="meta">Previous excuses:</div>`+hist.map(h=>`<div class="tool-h">${esc(h)}</div>`).join(""):"";
  trophy("tool");if(n===10)toast("10 excuses. You're now qualified to be a supplier.")}
 $("#exgo").onclick=gen;$("#excp").onclick=()=>copyTxt(cur);gen();toolWire()}

/* ---- 2. Real Lead Time Calculator ---- */
const LT_CAT={pcb:["PCB fabrication",1.3,"Real tip: ask the board house for the 'standard' vs 'expedite' tiers in writing. Standard is the one that exists."],mould:["Injection mould (tooling)",1.5,"Real tip: ask for the tooling schedule with weekly milestones (steel in, rough cut, EDM, T0 date). A schedule you can check is worth more than a promise."],assy:["Assembly / SMT",1.4,"Real tip: the assembly lead time often hides in component procurement. Ask which parts are the long-lead items before you ask for the date."],battery:["Battery pack",1.6,"Real tip: cells, protection board and shipping paperwork each have their own lead time. Ask for UN 38.3 documents up front."],cnc:["CNC / metal parts",1.2,"Real tip: ask the shop for the raw material arrival date. Half the 'machining time' is actually material waiting."],chips:["Electronic components",1.8,"Real tip: check actual stock and the manufacturer's lead time on the distributor page; if it says '26 weeks', it means 26 weeks, not 'maybe 4'."],custom:["Custom everything",2.1,"Real tip: when everything is custom, build a pilot run first. The schedule only becomes real once you've done it once."]};
function viewLeadtime(){
 const t=TOOLS[1];document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-form"><label>Quoted lead time (weeks)<input type="number" id="ltq" min="1" max="52" value="4"></label>
  <label>What is it?<select id="ltc">${Object.keys(LT_CAT).map(k=>`<option value="${k}">${LT_CAT[k][0]}</option>`).join("")}</select></label>
  <label>Shipping<select id="lts"><option value="air">Air (1 week, 'door to door')</option><option value="rail">Rail (3 weeks, scenic)</option><option value="sea">Sea (5 weeks, depends on the ship)</option></select></label>
  <label class="ck"><input type="checkbox" id="lth"> Chinese New Year or other holiday is coming</label>
  <label class="ck"><input type="checkbox" id="ltf" checked> First order with this supplier</label>
  <label class="ck"><input type="checkbox" id="ltx"> Includes custom (non-stock) parts</label>
  <label class="ck"><input type="checkbox" id="ltb"> Includes a battery</label>
  <label class="ck"><input type="checkbox" id="ltr"> Needs certification before shipping</label></div>
  <div id="ltout"></div>`);
 function calc(){
  const q=Math.max(1,Math.min(52,+$("#ltq").value||1)),c=LT_CAT[$("#ltc").value],ship=$("#lts").value;
  const rows=[[`The quote ('${q} weeks')`,q,"What they said, in a happy moment."]];
  rows.push([`Category reality: ${c[0]} (×${c[1]})`,+(q*(c[1]-1)).toFixed(1),"Quotes assume nothing goes wrong. Things go."]);
  rows.push(["Clock starts when the sample is approved AND the deposit is 'seen'",1,"Two things must happen. Neither is on your calendar."]);
  if($("#ltf").checked)rows.push(["First order: everyone double-checks everything (twice)",1.5,"History is built on a first order and a second sample."]);
  if($("#ltx").checked)rows.push(["Custom parts: someone has to find them. Then they find the other ones.",2,"Stock parts are rumours; custom parts are myths."]);
  if($("#ltb").checked)rows.push(["Battery paperwork, dangerous-goods booking, carrier says 'maybe'",2,"The battery has more documents than you."]);
  if($("#ltr").checked)rows.push(["Lab queue + one failed scan + re-test",4,"Passing first time is a legend."]);
  if($("#lth").checked)rows.push(["Holiday: factory stops, workers return 'gradually', line restarts 'after the 15th'",3.5,"The holiday has no end date. The return is a fuzzy concept."]);
  rows.push([ship==="air"?"Air: 'door to door' (the door is far)":ship==="rail"?"Rail: scenic, includes a long wait at a border":"Sea: port, ship, port, customs, truck, truck's lunch",ship==="air"?1:ship==="rail"?3:5,"Real transit, not a PowerPoint."]);
  const sub=rows.reduce((a,r)=>a+r[1],0);const buf=+(sub*.12).toFixed(1);rows.push(["Murphy buffer (12%): because it will",buf,"Unavoidable. Don't argue."]);
  const total=+(sub+buf).toFixed(1);const lo=Math.round(total*.85),hi=Math.round(total*1.3);const mult=(total/q).toFixed(1);
  const verdict=mult<1.8?"Almost honest. Suspicious.":mult<2.5?"Normal for hardware. Sit down.":mult<3.5?"Standard factory time. Have a hotpot.":"Welcome to the real world. Order a pilot run.";
  $("#ltout").innerHTML=`<div class="tool-big"><div class="meta">Real lead time</div><div class="tool-num">${total} weeks</div><div class="meta">${mult}× the quote · realistic range ${lo}–${hi} weeks · ${esc(verdict)}</div></div>
  <table class="t"><tr><th>Where the time goes</th><th>weeks</th></tr>${rows.map(r=>`<tr><td>${esc(r[0])}<div class="meta">${esc(r[2])}</div></td><td><b>+${r[1]}</b></td></tr>`).join("")}</table>
  <div class="tool-nudge" style="margin-top:10px">💡 ${esc(c[2])}</div>
  <div class="tool-row"><button class="btn ghost" id="ltcp">📋 Copy result</button></div>`;
  $("#ltcp").onclick=()=>copyTxt(`Quoted ${q} weeks → real ${total} weeks (${mult}×). bunchofbullshit.com/#/tool/leadtime`);
  trophy("tool")}
 ["ltq","ltc","lts","lth","ltf","ltx","ltb","ltr"].forEach(i=>$("#"+i).addEventListener("input",calc));calc();toolWire()}

/* ---- 3. Startup Name + Pitch Generator ---- */
const SP_THING=["soldering irons","capacitors","injection moulds","pallets","golden samples","QC inspectors","factory cats","BOMs","firmware updates","USB-C cables","3D printers","drop tests","datasheets","stand-up meetings","pick-and-place machines","screws","CE marks","shipping containers","thermal pads","prototypes","lanyards","enclosures","bananas","PCBs","feeders","antennas"];
const SP_ANALOG=["Uber","Airbnb","Tinder","Notion","Stripe","Duolingo","Spotify","Slack","Tesla","Figma","LinkedIn","Dropbox"];
const SP_PRE=["Volt","Nano","Flux","Hyper","Omni","Zen","Pico","Axi","Neo","Kilo","Mega","Orbit","Lumen","Torq","Fuse","Gizmo","Pivot","Quanta","Synth","Atom"];
const SP_SUF=["ly","io","ify","ora","ix","oid","ium","ex","ware","hub","able","ora","scape","ster","bot"];
const SP_CUST=["{n} paying customers (and a dog)","a waiting list of {n} (the founders' mums)","an LOI from a company that doesn't exist yet","{n} pilots, all unpaid, all 'strategic'","one very enthusiastic Reddit thread","a signed handshake with a distributor at a bar","{n} 'users' (the number of times the founder tested it)","{n} sign-ups, 4 of them real"];
const SP_EDGE=["a cat that understands DFM","a supplier who 'owes us one'","patent pending (in a drawer)","a team that has shipped 0 products and 4 decks","proprietary algorithm (an if-statement)","a strong feeling","our logo, which is a gradient","a lot of tape","three PhDs and one intern who actually builds","an AI that says 'it depends'"];
const SP_EXIT=["acquired by a bigger {noun}","acquihired by a company that wants the intern","a Series A that is mostly a tote bag","IPO on a Tuesday","a pivot to 'software' that lasts 3 weeks","a very generous acquisition by someone's uncle","a niche podcast and a sad exit","a documentary titled 'Hardware Is Hard'"];
const SP_TAGS=["{A} for {T}. But hardware.","{A} for {T}. But with a battery.","{A} for {T}, powered by vibes.","The {A} of {T}. Now with Bluetooth.","{T} as a service. (One service. Once.)","We're making {T} {adj}.","AI-powered {T}. Yes, the AI is a person.","Subscription {T}: you pay, we ship a box, it's empty."];
const SP_ADJ=["intelligent","connected","sentient","circular","vegan","cloud-native","trusted","quantum","web3","minimal"];
function mkName(){let p=tpick(SP_PRE),s=tpick(SP_SUF);let n=p+s;if(Math.random()<.35)n=n.replace(/[aeiou]/g,(m,i)=>i>0&&Math.random()<.7?"":m);if(Math.random()<.25)n=n[0].toUpperCase()+n.slice(1)+".ai";return n[0].toUpperCase()+n.slice(1)}
function viewPitch(){
 const t=TOOLS[2];document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-out" id="spout"></div><div class="tool-row"><button class="btn" id="spgo">🎤 Pitch me again</button><button class="btn ghost" id="spcp">📋 Copy</button></div>`);
 let cur="";
 function gen(){
  const th=tpick(SP_THING),an=tpick(SP_ANALOG),nm=mkName(),tag=tpick(SP_TAGS).replace("{A}",an).replace(/\{T\}/g,th).replace("{adj}",tpick(SP_ADJ));
  const tam=tint(2,95),ask=tint(3,90)*100,cust=tpick(SP_CUST).replace("{n}",tint(2,950)),exit=tpick(SP_EXIT).replace("{noun}",tpick(["toaster","PCB","factory","pallet","cloud"]));
  const lines=[["Name",nm],["Pitch",`"${an} for ${th}."`],["Tagline",tag],["TAM",`$${tam} trillion (bottom-up: every human, forever)`],["Traction",cust],["Unfair advantage",tpick(SP_EDGE)],["The ask",`${ask>=1000?"$"+(ask/1000).toFixed(1)+"M":"$"+ask+"k"} to 'finalise the packaging'`],["Exit",exit],["Hardware or software?",Math.random()<.7?"Software company (with a box)":"Hardware, but we call it a platform"]];
  cur=lines.map(l=>l[0]+": "+l[1]).join("\n");
  $("#spout").innerHTML=lines.map((l,i)=>i===0?`<div class="tool-name">${esc(l[1])}</div>`:`<div class="tool-line"><span>${esc(l[0])}</span> ${esc(l[1])}</div>`).join("");
  trophy("tool")}
 $("#spgo").onclick=gen;$("#spcp").onclick=()=>copyTxt(cur);gen();toolWire()}

/* ---- 4. MOQ Negotiator ---- */
function viewMoq(){
 const t=TOOLS[3];document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="meta">You want <b>50</b> units of your gadget. <b>Boss Wang</b> has a MOQ. Get the best deal before his patience runs out. Sign when you're happy.</div>
  <div class="moq-top"><span>🥃 Patience <b id="mp"></b></span><span>🤝 Guanxi <b id="mg"></b></span><span>📦 MOQ <b id="mm"></b></span><span>💲 Unit <b id="mu"></b></span></div>
  <div class="moq-log" id="ml"></div>
  <div class="tool-row" id="mctl"></div><div class="tool-row" id="mact"></div>`);
 let S;
 function priceFor(q){return +(S.base*(1+Math.max(0,(5000-q)/5000)*.55)).toFixed(2)}
 function say(who,txt,cls){S.log.push([who,txt,cls||""])}
 function reset(){S={moq:5000,base:4.2,patience:6,guanxi:0,pilot:false,other:0,dep:false,ganbei:0,off:0,over:false,ask:50,log:[]};say("Boss Wang","Welcome, friend! Sit, eat, drink. MOQ is 5000. Price 4.20 at 5000.");say("You","I need 50 units. Fifty.","you");say("Boss Wang","Fifty? (laughs for eleven seconds) Friend, 5000. For you? Four thousand. Hotpot first.");S.moq=4000;S.patience-=1;draw()}
 function draw(){
  $("#mp").textContent="●".repeat(Math.max(0,S.patience))+"○".repeat(Math.max(0,6-S.patience));$("#mg").textContent=S.guanxi;$("#mm").textContent=S.moq.toLocaleString("en");$("#mu").textContent="$"+priceFor(Math.max(S.moq,1)).toFixed(2)+" @MOQ";
  $("#ml").innerHTML=S.log.map(l=>`<div class="mb ${l[2]||(l[0]==="You"?"you":"")}"><b>${esc(l[0])}</b> ${esc(l[1])}</div>`).join("");$("#ml").scrollTop=1e6;
  if(S.over){$("#mctl").innerHTML="";$("#mact").innerHTML=`<button class="btn" id="mre">🔁 Play again</button>`;$("#mre").onclick=reset;return}
  $("#mctl").innerHTML=`<label>I want <input type="number" id="mqn" min="1" max="100000" value="${S.ask}" style="width:90px"> units</label><button class="btn" id="mq">Ask for this quantity</button><button class="btn ghost" id="md">💸 Ask 10% off</button>`;
  $("#mact").innerHTML=`<button class="btn ghost" data-a="hotpot">🍲 Order hotpot</button><button class="btn ghost" data-a="ganbei">🥃 Ganbei!</button><button class="btn ghost" data-a="other">🏭 Mention another factory</button><button class="btn ghost" data-a="pilot">🧪 Ask for a paid pilot run</button><button class="btn ghost" data-a="dep">💵 Offer 50% deposit</button><button class="btn ghost" data-a="walk">🚶 Walk away</button><button class="btn" data-a="sign">✍️ Sign</button>`;
  $("#mq").onclick=()=>act("qty");$("#md").onclick=()=>act("off");$("#mact").querySelectorAll("button").forEach(b=>b.onclick=()=>act(b.dataset.a))}
 function end(txt,grade,tip){say("Result",txt,"res");if(tip)say("Real tip",tip,"tip");S.over=true;trophy("tool");draw()}
 function turn(){if(S.patience<=0&&!S.over){say("Boss Wang","I go to meeting. Boss is in meeting. (Boss is Boss.)");end("😴 Boss Wang left for 'a meeting'. Deal dead. You paid for lunch.","F","Real tip: never negotiate everything in one sitting. Come back with a clearer plan and a sample order.")}}
 function act(a){
  if(S.over)return;
  if(a==="qty"){const n=Math.max(1,Math.min(100000,+$("#mqn").value||1));S.ask=n;say("You",`Can we do ${n.toLocaleString("en")} units?`,"you");S.patience-=1;
   if(n>=S.moq){say("Boss Wang",`${n.toLocaleString("en")}! Very good, friend. Price ${priceFor(n).toFixed(2)} each. Sign?`)}
   else{const f=Math.min(.88,Math.max(.5,.85-S.guanxi*.06));S.moq=Math.max(300,Math.round(S.moq*f/50)*50);
    if(n>=S.moq)say("Boss Wang",`Okay okay. For you: ${S.moq.toLocaleString("en")} is OK, you take ${n.toLocaleString("en")}. Price ${priceFor(n).toFixed(2)}. Special.`);
    else say("Boss Wang",tpick([`${n.toLocaleString("en")}?? Not possible. ${S.moq.toLocaleString("en")}. I lose money.`,`Mould cost is the same for ${n.toLocaleString("en")} or 5000, friend. ${S.moq.toLocaleString("en")}.`,`My cousin buys 40,000. For you, ${S.moq.toLocaleString("en")}. Friend price.`,`${S.moq.toLocaleString("en")}. Final. (Not final.)`]))}}
  if(a==="off"){say("You","Could you do 10% off?","you");S.patience-=1;if(S.guanxi>=2){S.base=+(S.base*.95).toFixed(2);say("Boss Wang","For friend: 5% off. Not 10. Ten is for my enemy.")}else{S.base=+(S.base*1.03).toFixed(2);say("Boss Wang","Raw material very expensive this month. Price +3%. We are friends.")}}
  if(a==="hotpot"){S.guanxi+=1;S.patience=Math.min(6,S.patience+1);S.base=+(S.base*1.02).toFixed(2);say("You","Let's have hotpot first.","you");say("Boss Wang",tpick(["Good man! Sit. Eat. We talk later. (Price +2%: the hotpot is from the unit cost.)","Spicy or very spicy? Either way, MOQ is also spicy."]))}
  if(a==="ganbei"){S.ganbei+=1;S.guanxi+=2;say("You","Ganbei!","you");
   if(S.ganbei>=3){say("Boss Wang","Ganbei ganbei GANBEI! (you wake up with a signed paper for 50,000)");end("🥃 Three ganbeis. You signed 50,000 units at $"+priceFor(50000).toFixed(2)+". Your 50-unit plan is now a lifestyle.","D","Real tip: never sign anything the same evening. Sleep on it, then read it sober, in your own language.");return}
   say("Boss Wang",tpick(["Ganbei! Now we are brothers.","Ganbei! (He pours again.)","Again! Friend, you can drink! Guanxi up."]))}
  if(a==="other"){S.other+=1;S.patience-=1;say("You","Another factory offered me a lower MOQ.","you");if(Math.random()<.5){S.moq=Math.max(300,Math.round(S.moq*.8/50)*50);S.base=+(S.base*.97).toFixed(2);say("Boss Wang","(smile freezes) They are my cousin. OK. For you, "+S.moq.toLocaleString("en")+".")}else{S.base=+(S.base*1.06).toFixed(2);say("Boss Wang","They do not have our quality. Also raw material up 6%. Quality costs.")}}
  if(a==="pilot"){say("You","Could we do a small paid pilot run first? Like 300 units?","you");S.patience-=1;if(S.pilot){say("Boss Wang","Already said. 300. Double price.")}else if(S.guanxi>=1||S.patience>=3){S.pilot=true;S.moq=300;say("Boss Wang","Pilot? OK. 300 units. 2.2× price, because mould-setup time. But we make it, friend.")}else say("Boss Wang","Pilot? We do not know each other. Guanxi first. (Order hotpot.)")}
  if(a==="dep"){say("You","I can pay 50% deposit now.","you");if(!S.dep){S.dep=true;S.base=+(S.base*.96).toFixed(2);S.moq=Math.max(300,Math.round(S.moq*.9/50)*50);say("Boss Wang","Deposit? Now we talk! Price -4%, MOQ "+S.moq.toLocaleString("en")+". (He looks at the phone for the bank app.)")}else say("Boss Wang","You said already. I remember. (He counts it twice.)")}
  if(a==="walk"){if(S.guanxi>=1||S.patience>=3){S.moq=Math.max(300,Math.round(S.moq*.7/50)*50);S.base=+(S.base*.92).toFixed(2);say("You","Thanks for your time. I think this is not a fit. (stands up)","you");say("Boss Wang","Wait wait wait! Friend! (runs after you) New price! MOQ "+S.moq.toLocaleString("en")+"!");say("Real tip","Walking out calmly is often the real price discussion. Never as a bluff you can't back.","tip")}else{say("You","Okay, goodbye.","you");say("Boss Wang","Bye. (He doesn't follow.)");end("🚪 You walked away. He let you.","F","Real tip: only walk away if you have a real alternative and a relationship. A bluff with no plan B is just leaving.");return}}
  if(a==="sign"){const pilotDeal=S.pilot&&S.ask<=300;const useQ=pilotDeal?300:Math.max(S.ask,S.moq);
   const price=pilotDeal?+(S.base*2.2).toFixed(2):priceFor(useQ);const total=Math.round(useQ*price);
   say("You",`OK. ${useQ.toLocaleString("en")} units at $${price.toFixed(2)}.`,"you");
   let txt=`✍️ Signed: ${useQ.toLocaleString("en")} units × $${price.toFixed(2)} = $${total.toLocaleString("en")}.`;let tip;
   if(pilotDeal){txt+=" You got your pilot run. The real MOQ conversation starts when 300 work.";tip="Real tip: a paid pilot (small batch at a higher price) is the best MOQ hack. It proves the process and makes the next price conversation honest."}
   else if(useQ>=2000){txt+=" You wanted 50. You bought a warehouse.";tip="Real tip: before you buy a big MOQ, see if the factory has stock parts, a shared mould or another customer's leftover run."}
   else {txt+=" Not bad for friend price.";tip="Real tip: ask for price breaks at 3 quantities (e.g. 300 / 1,000 / 5,000). It tells you where the real cost curve is."}
   end(txt,"",tip);draw();return}
  turn();draw()}
 reset();toolWire()}

/* ---- 5. BOM Cost-Down Roulette ---- */
const BOMS={
 toaster:{n:"Smart Toaster Mk1",p:[["MCU (Wi-Fi)",1.9,"No more 'smart'. It's a very confident toaster.","Real tip: check the Wi-Fi module is pre-certified before you design around it."],["Heating element",3.4,"It's a toaster that gets slightly warm. Emotionally.",""],["Thermal fuse",.35,"The toaster now works. It's also a fire starter. Cost-down: $0.35. Recall: slightly more.","Real tip: safety parts are never the place to save a cent."],["Bimetal thermostat",.6,"It toasts until the heat death of the universe.",""],["Mains cable",.9,"Powered by ambition.",""],["Crumb tray",.45,"Crumbs now live a full life inside.",""],["Touch panel",1.2,"Now controlled by prayer.",""],["Housing screws (4×)",.12,"The toaster is now a toaster-shaped puzzle. Also a hazard.",""],["Rubber feet",.18,"Toaster tours the kitchen on its own.",""],["Manual (printed)",.25,"Users read the box instead. The box says 'see manual'.","Real tip: a one-page picture quick-start beats a 40-page manual."],["Gift box",.8,"The toaster arrives in a generous amount of air.",""]]},
 doorbell:{n:"AI Doorbell Cam Mk1",p:[["Image sensor",2.8,"Now a very good doorbell. With no eyes.",""],["IR cut filter",.15,"At night everything is pink. Day also.","Real tip: IR-cut filter mismatches are a classic day/night colour problem."],["Wi-Fi antenna",.3,"It rings only when you're standing next to it.","Real tip: antenna placement beats antenna cost."],["Battery cell",3.2,"The doorbell works as long as you hold the wire.",""],["Speaker",.8,"It speaks to the wall. The wall is satisfied.",""],["Gasket (IP rating)",.2,"IP65. In theory. In spring. In an Alpine desert.","Real tip: test sealing with real water, not a datasheet."],["Button",.25,"It's a doorbell you can't ring. The delivery driver knocks.",""],["Mounting plate",.5,"It rests on a bush. Quietly.",""],["Heat spreader",.18,"It's a doorbell that keeps itself warm for winter.",""],["Firmware signing",.0,"Nothing is free. This is 'free'.","Real tip: update signing must exist before you ship, not after."],["Quick-start card",.1,"Users call support. Support is you.",""]]},
 waterer:{n:"Desk Plant Waterer Mk1",p:[["Pump",1.4,"It's a decorative bucket.",""],["Moisture sensor",.6,"The plant now drowns on schedule.","Real tip: capacitive sensors last; resistive ones corrode."],["Water-level sensor",.4,"The pump runs dry. The pump sings.",""],["Silicone tube",.2,"The water goes everywhere except the plant.",""],["Check valve",.15,"Siphoning is a hobby now. The desk waters itself.",""],["USB-C port",.18,"Now powered by a micro-USB cable and regret.",""],["Battery backup",1.6,"It remembers nothing. Plants don't care.",""],["Tank cap",.12,"Water has opinions about gravity.",""],["Status LED",.05,"It silently fails. Silent failure is a feature, apparently.",""],["App",.0,"There's no app. The plant is relieved.",""],["Gift box",.7,"It arrives, no box. The box is back in the cat.",""]]}
};
function viewRoulette(){
 const t=TOOLS[4];document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-row"><label>Device <select id="rdd">${Object.keys(BOMS).map(k=>`<option value="${k}">${BOMS[k].n}</option>`).join("")}</select></label><button class="btn" id="rgo">🎰 Spin</button><button class="btn ghost" id="rre">↺ Reset BOM</button></div>
  <div class="tool-sum" id="rsum"></div><table class="t" id="rtab"></table><div class="tool-out" id="rres" style="display:none"></div>`);
 let B,gone,saved,spin=false;
 function init(){B=BOMS[$("#rdd").value];gone=[];saved=0;$("#rres").style.display="none";draw()}
 function total(){return B.p.reduce((a,p,i)=>a+(gone.includes(i)?0:p[1]),0)}
 function full(){return B.p.reduce((a,p)=>a+p[1],0)}
 function draw(hl){
  const left=B.p.length-gone.length;
  $("#rsum").innerHTML=`<div>BOM cost <b>$${total().toFixed(2)}</b> <span class="meta">(was $${full().toFixed(2)}, saved $${saved.toFixed(2)})</span></div><div>Parts left <b>${left}/${B.p.length}</b> · Reliability <b>${Math.round(Math.max(0,100-gone.length*9.5))}%</b> · Customer happiness <b>${Math.max(0,100-gone.length*12)}%</b></div>`;
  $("#rtab").innerHTML=`<tr><th>Part</th><th>$</th></tr>`+B.p.map((p,i)=>`<tr class="${gone.includes(i)?"gone":""}${hl===i?" hl":""}"><td>${gone.includes(i)?"❌ ":"▫️ "}${esc(p[0])}</td><td>${p[1].toFixed(2)}</td></tr>`).join("")}
 function go1(){
  if(spin)return;const avail=B.p.map((p,i)=>i).filter(i=>!gone.includes(i));
  if(!avail.length){toast("Nothing left to remove. The device is now a very elegant box.");return}
  spin=true;let k=0;const target=avail[Math.floor(Math.random()*avail.length)];
  const iv=setInterval(()=>{draw(avail[k%avail.length]);k++;if(k>14+Math.floor(Math.random()*6)&&avail[(k-1)%avail.length]===target){clearInterval(iv);spin=false;gone.push(target);saved+=B.p[target][1];draw(target);
    const p=B.p[target];const r=$("#rres");r.style.display="block";r.innerHTML=`<b>Removed: ${esc(p[0])}</b> (-$${p[1].toFixed(2)})<br>${esc(p[2])}${p[3]?`<div class="tool-nudge" style="margin-top:8px">💡 ${esc(p[3])}</div>`:""}`;
    trophy("tool");if(gone.length===B.p.length)toast("You removed everything. Management is delighted: cost is $0.00.")}},110)}
 $("#rgo").onclick=go1;$("#rre").onclick=init;$("#rdd").onchange=init;init();toolWire()}

function viewTool(id){
 const m={excuse:viewExcuse,leadtime:viewLeadtime,pitch:viewPitch,moq:viewMoq,roulette:viewRoulette};
 if(typeof TOOLEXTRA!=="undefined")Object.assign(m,TOOLEXTRA);if(!m[id])return view404();window.scrollTo(0,0);m[id]()}
function toolsBox(){return `<div class="box"><h3 style="background:#2a9d8f">🧰 Tools</h3><div><ul style="list-style:none;padding:0">${TOOLS.map(t=>`<li><a href="#/tool/${t.id}" style="color:inherit;text-decoration:none">${t.e} ${esc(t.n)}</a></li>`).join("")}</ul></div></div>`}
