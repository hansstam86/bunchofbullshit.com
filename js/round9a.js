/* bunchofbullshit — round 9 (part A): 🤪 Stupid stuff. Press office + $BULL, Graveyard, Horoscopes, My Factory, Test-lab reviews.
   All client-side except: /api/bull, /api/graveyard*, and r/labreviews posts. Tone: affectionate, PG-13, process/founder/hardware jokes only. */
Object.assign(TROPHIES,{
 r9_press:["📰","Press Release Reader","Read a press release from a company that does not exist."],
 r9_grave:["🪦","Mourner","Left a flower or a banana at a dead gadget."],
 r9_horo:["🔮","Datasheet Astrologer","Read your spec-sheet horoscope."],
 r9_factory:["🏭","Factory Owner","Opened your own tiny pixel factory."],
 r9_bubble:["🧋","Pivot to Bubble Tea","Your factory became a bubble-tea shop. Cash flow wins."],
 r9_labs:["🔬","Lab Rat","Visited the test-lab review site. Waited nine weeks."],
 r9_bingo:["🎱","BINGO!","Completed a line on a meeting bingo card."],
 r9_hotline:["☎️","On Hold","Called the Excuse Hotline. Position in queue: worse."],
 r9_match:["💘","It's a Match","Matched with a component. Auntie approves (mostly)."],
 r9_diploma:["🎓","Graduate","Printed a diploma from the University of Shenzhen Speedrun."],
 r9_golden:["🏆","Golden Sample","Found the daily Golden Sample.",1],
});
const R9={
 pad:n=>String(n).padStart(2,"0"),
 head(e,t,sub){return `<div class="crumb"><a href="#/">r/all</a> › ${e} ${esc(t)}</div><div class="pcard r9head"><div class="r9big">${e}</div><h1>${esc(t)}</h1><div class="meta">${sub}</div></div>`},
 day(off){const d=new Date();d.setDate(d.getDate()-(off||0));return d},
 dkey(off){return todayKey(R9.day(off))},
 pick(r,a){return a[Math.floor(r()*a.length)]},
 shuffle(r,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
};
const R9_LINKS=[
 ["#/press","📰","Press Office + $BULL"],["#/graveyard","🪦","Dead Gadget Graveyard"],["#/horoscope","🔮","Spec-sheet Horoscopes"],["#/myfactory","🏭","My Tiny Factory"],["#/labs","🔬","Test-Lab Reviews"],
 ["#/bingo","🎱","Meeting Bingo"],["#/hotline","☎️","Excuse Hotline"],["#/matchmaking","💘","Auntie's Matchmaking"],["#/diploma","🎓","Certified Diploma"]];
function stupidBox(){
 return `<div class="box"><h3 style="background:#ff2bd6;color:#1c1c1c">🤪 Stupid stuff</h3><div><ul style="list-style:none;padding:0;margin:0">${R9_LINKS.map(l=>`<li><a href="${l[0]}" style="color:inherit;text-decoration:none">${l[1]} ${l[2]}</a></li>`).join("")}<li><a href="#/golden" style="color:inherit;text-decoration:none">🏆 Daily Golden Sample</a></li></ul>
 <div class="meta" id="r9hintbox" style="margin-top:6px">🏆 hint: <i>loading…</i></div></div></div>`}
function stupidStrip(){return `<div class="stupid-strip"><b>🤪 Stupid stuff</b> ${R9_LINKS.map(l=>`<a href="${l[0]}">${l[1]} ${l[2].split(" ")[0]==="My"?l[2].replace("My ",""):l[2].split(" ").slice(0,2).join(" ")}</a>`).join("")}<a href="#/golden">🏆 Golden</a></div>`}
function r9Hint(){const e=$("#r9hintbox");if(!e)return;BOB.api("GET","/api/golden/hint").then(d=>{const x=$("#r9hintbox");if(x)x.innerHTML=`🏆 Golden Sample hint: <i>${esc(d.hint)}</i>${d.solved?" <b>(found today)</b>":""}`}).catch(()=>{const x=$("#r9hintbox");if(x)x.textContent=""})}

/* ================= 1. PRESS OFFICE + $BULL ================= */
const PR_CO1=["Toastr","Nimbus Crumb","Quantum Lanyard","Hyperfork","Blinkly","Snapdragnet","Lumina Pickle","Bluetoothbrush","Cobalt Muffin","Gizmonic","Fluxcapaci","Orbitron Nap","Pivotal Peel","Zephyr Zip","Mooncable","Vantablack Sock"];
const PR_CO2=["Labs","Inc.","GmbH","Robotics","Systems","& Sons Hardware","Technologies","Ltd.","Works","AB"];
const PR_THING=["toaster","doorbell","mug","lamp","water bottle","backpack","thermostat","fork","pillow","kettle","wallet","umbrella","charging cable","ruler","cat feeder"];
const PR_HEAD=[
 t=>`${t.co} pivots from smart ${t.a} to smart ${t.a}, announces Series B`,
 t=>`${t.co} unveils AI-powered ${t.a}; the ${t.a} is also a ${t.b}`,
 t=>`${t.co} raises $${t.m}M to 'disrupt' the ${t.a}. The ${t.a} was not consulted`,
 t=>`${t.co} announces ${t.a} 2.0 will ship 'very soon' (${t.q} quarters from now)`,
 t=>`${t.co} opens ${t.a} factory in Europe; first unit expected after the second factory`,
 t=>`${t.co} completes DVT on its ${t.a}. DVT stands for 'Definitely Very Tentative'`,
 t=>`${t.co} reaches ${t.k}k pre-orders for ${t.a}. ${t.k} of them are the founder's mother`,
 t=>`${t.co} appoints Chief ${t.ch} Officer to 'listen to the ${t.a}'`,
 t=>`${t.co} announces ${t.a} now 'works with ${t.b}'. Nobody asked the ${t.b}`,
 t=>`${t.co} cuts ${t.a} BOM cost by ${t.p}% by removing the part that made it work`,
 t=>`${t.co} certifies ${t.a} for CE. The certificate says 'CE'. That is all it says`,
 t=>`${t.co} partners with a raccoon to make a ${t.a} for ${t.b}s`,
];
const PR_CEO=["Chip Lanyard","Dana Breadboard","Rex Capacitor","Ingrid Solderby","Moe Mountingholes","Penny Pinout","Otto Overmould","Yuki Footprint"];
const PR_QUOTE=[
 t=>`“We are not a hardware company. We are a platform company that happens to make a ${t.a}, which is hardware.”`,
 t=>`“Our ${t.a} has been in the final design review since ${t.yr}. We are very close.”`,
 t=>`“This is a pivot, not a failure. Please do not use the word failure. Or pivot.”`,
 t=>`“The ${t.a} is the first step. The second step is also the ${t.a}.”`,
 t=>`“It should be easy. We just need a few more weeks and a few more million.”`,
 t=>`“Our supplier assured us delivery in 'two weeks'. We have chosen to believe in the weeks.”`,
];
const PR_BOILER=[`About ${"{co}"}: a leading provider of synergistic ${"{a}"} solutions. Founded in a garage, now incorporated in a bigger garage. Forward-looking statements are statements about the future, which has not been verified.`,`About ${"{co}"}: we make ${"{a}"}s for the connected, disconnected and reconnected world. Everything in this press release is made up, including the company.`];
function prFor(key){
 const r=RNG("press|"+key);
 const t={co:R9.pick(r,PR_CO1)+" "+R9.pick(r,PR_CO2),a:R9.pick(r,PR_THING),b:R9.pick(r,PR_THING),m:r.int(2,80),q:r.int(2,9),k:r.int(2,40),p:r.int(12,41),yr:r.int(2019,2024),ch:R9.pick(r,["Listening","Vibes","Pivot","Patience","Firmware","Delay"])};
 if(t.b===t.a)t.b="raccoon";
 const head=R9.pick(r,PR_HEAD)(t);const ceo=R9.pick(r,PR_CEO);const q=R9.pick(r,PR_QUOTE)(t);
 const city=R9.pick(r,["Shenzhen","Berlin","Eindhoven","Stockholm","Austin","Tallinn","Dongguan","Nowhere-on-Sea"]);
 const d=new Date(key+"T09:00:00");const ds=d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
 const body=[`${city}, ${ds} — ${t.co}, the world's leading provider of connected ${t.a}s, today announced a milestone of 'significant magnitude' (magnitude not disclosed).`,
  q+` said ${ceo}, CEO and co-founder.`,
  R9.pick(r,[`The company plans to scale production in Q${r.int(1,4)}, subject to supplier availability, certification, weather and the mood of the injection-moulding machine.`,`Early customers include ${r.int(3,40)} friends, ${r.int(1,4)} family members and one confused journalist.`,`The ${t.a} features a ${r.int(2,9)}-layer PCB, a ${r.int(200,5000)} mAh battery and a mission statement that does not fit on the box.`]),
  R9.pick(r,PR_BOILER).replace(/\{co\}/g,t.co).replace(/\{a\}/g,t.a),
  `Media contact: press@${t.co.toLowerCase().replace(/[^a-z]/g,"")}.example (this company does not exist)`];
 return{key,t,head,ceo,body,city,ds}}
/* $BULL: a fake stock. Price = seeded daily walk, minus optimism ("easy"/"just" in real posts), plus bananas. */
const BULL={easy:0,bananas:0,loaded:false,price:100,chg:0,series:[]};
function bullCompute(){
 const key=R9.dkey();const hours=new Date().getHours()+new Date().getMinutes()/60;
 const prev=RNG("bullbase|"+R9.dkey(1)).int(9000,13000)/100,base=RNG("bullbase|"+key).int(9000,13000)/100;
 const dip=Math.min(.35,BULL.easy*.028),up=Math.min(.3,BULL.bananas*.02);
 const pts=[];for(let h=0;h<=24;h++){const r=RNG("bullh|"+key+"|"+h);const w=(r()-.5)*.05+Math.sin(h/3.1)*.018;pts.push(base*(1+w))}
 const idx=Math.min(24,hours),i0=Math.floor(idx),f=idx-i0;const cur=pts[i0]+(pts[Math.min(24,i0+1)]-pts[i0])*f;
 BULL.series=pts.slice(0,i0+1).concat([cur]).map(v=>v*(1-dip+up));
 BULL.price=+(cur*(1-dip+up)).toFixed(2);BULL.chg=+((BULL.price/prev-1)*100).toFixed(2);BULL.dip=dip;BULL.up=up;
 return BULL}
function bullChip(){const e=$("#bull");if(!e)return;bullCompute();e.className="bullchip "+(BULL.chg>=0?"up":"dn");e.innerHTML=`$BULL <b>${BULL.price.toFixed(1)}</b> ${BULL.chg>=0?"▲":"▼"}${Math.abs(BULL.chg).toFixed(1)}%`;e.title="Bullshit Index. Dips when people say 'easy' or 'just'. Recovers on bananas."}
function bullLoad(){return BOB.api("GET","/api/bull").then(d=>{BULL.easy=d.easy||0;BULL.bananas=d.bananas||0;BULL.loaded=true}).catch(()=>{}).then(bullChip)}
function bullSvg(){bullCompute();const s=BULL.series,W=300,H=70,mn=Math.min(...s),mx=Math.max(...s),sc=v=>H-4-(v-mn)/Math.max(.01,mx-mn)*(H-8);const pts=s.map((v,i)=>`${(i/(Math.max(1,s.length-1))*W).toFixed(1)},${sc(v).toFixed(1)}`).join(" ");
 return `<svg viewBox="0 0 ${W} ${H}" class="r9spark" preserveAspectRatio="none"><polyline fill="none" stroke="${BULL.chg>=0?"#2a9d8f":"#e63946"}" stroke-width="2" points="${pts}"/></svg>`}
function viewPress(){
 trophy("r9_press");stat("r9press");document.title="Press Office · bunchofbullshit";
 bullCompute();
 const rel=[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>prFor(R9.dkey(i)));const t0=rel[0];
 app.innerHTML=R9.head("📰","Press Office","Daily press releases from companies that do not exist. Seeded by the date, so the whole internet gets the same lie.")+
 `<div class="pcard"><div class="bullbox"><div><div class="meta">Bullshit Index · ticker <b>$BULL</b></div><div class="bullbig ${BULL.chg>=0?"up":"dn"}">${BULL.price.toFixed(2)} <small>${BULL.chg>=0?"▲":"▼"} ${Math.abs(BULL.chg).toFixed(2)}%</small></div>
 <div class="meta">${BULL.easy?`📉 −${(BULL.dip*100).toFixed(1)}%: ${BULL.easy} real post/comment${BULL.easy>1?"s":""} in the last 24h said <i>"easy"</i>, <i>"just"</i> or <i>"simple"</i>. `:"No optimism detected in the last 24h. Market is calm. "}${BULL.bananas?`🍌 +${(BULL.up*100).toFixed(1)}%: ${BULL.bananas} banana${BULL.bananas>1?"s":""} posted.`:"No bananas posted. Post a banana to rally the market."}</div></div>${bullSvg()}</div>
 <div class="meta">Not financial advice. Not financial anything. Say "should be easy" in any real post or comment and watch it dip. 🍌 bananas recover it.</div></div>
 <div class="pcard prtoday"><div class="meta">📰 PRESS RELEASE · FOR IMMEDIATE RELEASE · ${esc(t0.ds)}</div><h1 class="prhead">${esc(t0.head)}</h1>${t0.body.map((p,i)=>`<p class="${i===t0.body.length-2?"prboiler":""}">${esc(p)}</p>`).join("")}<div class="meta">Every company, person and product here is made up. Any resemblance to a real pivot is your problem.</div></div>
 <div class="pcard"><h2>📚 Archive: last 14 releases</h2><div class="prarch">${rel.slice(1).map(r=>`<details><summary><b>${esc(r.ds.replace(/ 20\d\d$/,""))}</b> — ${esc(r.head)}</summary><div class="pr-in">${r.body.map(p=>`<p>${esc(p)}</p>`).join("")}</div></details>`).join("")}</div></div>`;
 setSide("")}

/* ================= 2. DEAD GADGET GRAVEYARD ================= */
const GRAVES=[
 ["Smart Fork (Bluetooth)","2019–2019","BOM cost","A fork is not a platform."],["WiFi Toaster Mk I","2017–2018","a firmware update that bricked the bread","Never OTA something that holds fire."],
 ["Pocket Hologram","2016–2016","physics","Run the physics check before the render."],["The Juicer That Needed an App","2015–2016","a subscription for oranges","Nobody wants a recurring orange."],
 ["Smart Mug 2","2020–2021","a leak (the mug first, then the investors)","Test the seal before the Bluetooth."],["Self-Tying Shoelace Dock","2018–2019","Kickstarter at 3,000% of nothing","Funding is not demand."],
 ["Dog Translator Collar","2019–2020","the dog stopped talking to us","Validate with the customer. The customer has a tail."],["Solar Backpack for Deserts","2017–2018","only charging in the shade","Read the datasheet's test conditions."],
 ["Mood-Ring Thermostat","2016–2017","the house felt judged","Features are not benefits."],["Bluetooth Toothbrush with Ads","2018–2018","customers brushed back","Do not monetise the mouth."],
 ["The 'Just Add Firmware' Lamp","2019–2021","there was no firmware","'Just' is a four-letter word."],["Quantum Lunchbox","2021–2021","the cat being both fed and not fed","Define the test conditions."],
 ["Smart Wallet (finds itself)","2017–2018","it could not find itself","Dogfood your own demo."],["Modular Phone Case v7","2018–2019","seven modules, zero compatible","Freeze the interface before the modules."],
 ["Fitness Tracker for Plants","2020–2022","the plants refused to wear it","Know who your user is."],["Voice-Controlled Light Switch (a switch)","2017–2017","it was a switch","A product needs a reason."],
 ["Drone That Follows Your Dog","2019–2019","following the wrong dog","Edge cases have fur."],["E-Ink Calendar of Everything","2020–2021","refreshing once per nine weeks","Refresh rate is a requirement, not a mood."],
 ["AI Fridge","2022–2023","judging the cheese","Do not give opinions to cold things."],["Blockchain Doorbell","2018–2018","a six-minute confirmation time","The guest left at minute two."],
 ["Wireless Charging Pad (needs a cable)","2016–2017","irony","Read your own spec sheet."],["Foldable Keyboard","2015–2016","a hinge stress-test with one sample","Test more than one sample."],
 ["Smart Water Bottle 3.0","2019–2020","hydration unclear, battery very clear","Battery life is a feature. So is water."],["Sneakers with Wi-Fi","2018–2019","connecting to the neighbour's","Security is a feature of the feet."],
 ["The Perfect Power Bank","2017–2018","20,000 mAh claimed, 2,000 delivered","The datasheet is not a prayer."],["Robot Vacuum for Stairs","2021–2022","exactly one run","Test downhill."],
 ["Bluetooth Hammer","2019–2019","latency on the thumb","Some things should not be wireless."],["Retro Console (clone)","2017–2018","a letter from legal","Check IP before the BOM."],
 ["Mini Projector with Heat","2020–2021","doubling as a mini oven","Thermal is not a surprise. It is a schedule."],["Smart Pillow","2018–2020","poor sleep data (and sleep)","Wearables should not wake you."],
 ["Kickstarter Smartwatch","2015–2017","shipping delayed 25 months and one typhoon","Add 30% to the schedule. Then add a typhoon."],["The 5-Minute Prototype","2019–2022","taking three years","Prototypes are not products."],
 ["LED Christmas Tree v2","2019–2019","certification arriving in January","Start certification in spring."],["Translator Earbuds","2018–2019","translating everything as 'sorry'","Real-world noise is a user."],
 ["Retrofit Smart Cooker","2020–2020","'cook' being a stretch goal","Ship the main function first."],["Pet Feeder with Camera","2019–2021","the pet looking into the camera and leaving","Do not make the customer a witness."],
 ["Antenna in the Battery","2017–2017","physics, again","Ask RF early. Ask RF often."],["Battery That Charged Itself","2016–2016","perpetual motion, perpetually late","Energy is conserved. Investors are not."],
 ["Mood Speaker","2018–2019","having moods","Test with the customer's mood. Then mute."],["Vegan Leather Case","2019–2019","dissolving at 60% humidity (the case, not the vegan)","Run the humidity test before the launch."],
 ["Self-Cleaning Mug","2021–2022","self-cleaning itself out of the market","Prove it works. Then name it."],["The Startup That Skipped DVT","2020–2021","skipping DVT, then payroll","Skipping a gate is spending it later."],
 ["Smart Ruler","2016–2017","measuring too long","Keep it short."],["The Great Pivot","2018–2022","pivoting into a wall (cat tracker → dog tracker → toaster)","Pivot with evidence, not with vibes."],
];
let GRV={trib:{},burials:[],mine:LS.get("r9trib",{})};
const grvTomb=(id,n,yrs,cause,lesson,extra)=>{const t=GRV.trib[id]||{flower:0,banana:0};const mine=GRV.mine[id]||{};
 return `<div class="tomb${extra&&extra.real?" real":""}" data-id="${id}"><div class="rip">RIP</div><div class="tn">${esc(n)}</div><div class="ty">${esc(yrs)}</div><div class="tc">Died of ${esc(cause)}</div><div class="tl"><b>Lesson:</b> ${esc(lesson)}</div>${extra&&extra.real?`<div class="tr real">🧑‍🔧 real founder: ${esc(extra.by)}${extra.status?` · <b>${esc(extra.status)}</b>`:""}</div>`:""}
 <div class="tb"><button class="tbtn${mine.flower?" on":""}" data-k="flower">🌸 <span>${t.flower}</span></button><button class="tbtn${mine.banana?" on":""}" data-k="banana">🍌 <span>${t.banana}</span></button></div></div>`};
function viewGraveyard(){
 document.title="Dead Gadget Graveyard · bunchofbullshit";stat("r9grave");
 app.innerHTML=R9.head("🪦","Dead Gadget Graveyard","Here lie the products that did not make it. Leave a 🌸 or a 🍌. Real founders can bury their own dead project: say what killed it and what you learned. This is therapy. The lesson is required.")+
 `<div class="pcard" id="burybox"></div><div id="graves"><div class="pcard meta">digging…</div></div>`;
 setSide("");const draw=()=>{
  const real=GRV.burials.map(b=>grvTomb("u"+b.id,b.name,b.years,b.cause,b.lesson,{real:true,by:"u/"+b.by,status:b.status}));
  const fake=GRAVES.map((g,i)=>grvTomb("g"+(i+1),g[0],g[1],g[2],g[3]));
  const box=$("#graves");if(!box)return;box.innerHTML=`<div class="tombs">${real.concat(fake).join("")}</div>`;
  box.querySelectorAll(".tomb").forEach(el=>el.querySelectorAll(".tbtn").forEach(b=>b.onclick=()=>tribute(el.dataset.id,b.dataset.k,b)))};
 async function tribute(id,kind,btn){
  const m=GRV.mine[id]||(GRV.mine[id]={});if(m[kind]){toast("You already left one today. The ground has limits.");return}
  const t=GRV.trib[id]||(GRV.trib[id]={flower:0,banana:0});t[kind]++;m[kind]=Date.now();LS.set("r9trib",GRV.mine);btn.classList.add("on");btn.querySelector("span").textContent=t[kind];trophy("r9_grave");
  toast(kind==="flower"?"🌸 A flower has been left. The raccoons are touched.":"🍌 A banana has been left. Potassium for the afterlife.");if(kind==="banana")bananaRain(8);
  try{await BOB.api("POST","/api/graveyard/tribute",{tomb:id,kind})}catch(e){if(e.status===429)toast("Slow down, mourner. "+e.message)}}
 BOB.api("GET","/api/graveyard").then(d=>{GRV.trib=d.tributes||{};GRV.burials=d.burials||[];draw()}).catch(()=>draw());
 BOB.ready.then(()=>{const b=$("#burybox");if(!b)return;
  if(!BOB.me){b.innerHTML=`<h2>⚰️ Bury your own dead project</h2><div class="meta">Members only (invite-only community). <a href="#/join">Join or log in</a> to bury a project. Guests can still leave flowers and bananas.</div>`;return}
  b.innerHTML=`<h2>⚰️ Bury your own dead project</h2><div class="meta">Be honest, be kind to yourself. No names of real people or companies, please. The <b>lesson</b> is required. It goes through the raccoons (auto-filter + mod queue).</div>
  <div class="r9form"><input id="gb-n" maxlength="60" placeholder="Name of the dead project"><input id="gb-y" maxlength="12" placeholder="Years, e.g. 2021–2023"><input id="gb-c" maxlength="100" placeholder="Cause of death (e.g. MOQ)"><textarea id="gb-l" rows="2" maxlength="400" placeholder="Lesson learned (required)"></textarea><button class="btn" id="gb-go">⚰️ Bury it</button></div>`;
  $("#gb-go").onclick=async()=>{const body={name:$("#gb-n").value,years:$("#gb-y").value,cause:$("#gb-c").value,lesson:$("#gb-l").value};
   if(!body.lesson.trim())return toast("No burial without a lesson. That's the whole point.");
   try{const r=await BOB.api("POST","/api/graveyard/bury",body);toast(r.message);const d=await BOB.api("GET","/api/graveyard");GRV.trib=d.tributes;GRV.burials=d.burials;draw();["gb-n","gb-y","gb-c","gb-l"].forEach(i=>$("#"+i).value="")}catch(e){toast(e.message)}}})}

/* ================= 3. SPEC-SHEET HOROSCOPES ================= */
const SIGNS=[
 {id:"capacitor",e:"🔋",n:"Capacitor",d:"Mar 21–Apr 19",tr:"stores up; releases at the worst moment",p:["You store feelings at 5% tolerance and release them at the demo.","Decouple from the person who keeps adding scope. Place a 100 nF within 2 mm.","A big surge is coming. Leave 20% voltage derating on your mood.","You will be asked to smooth something over. Charge your hourly rate accordingly.","ESR is high today. Do not let the meeting run past lunch."]},
 {id:"resistor",e:"🟫",n:"Resistor",d:"Apr 20–May 20",tr:"stable, resistant to change, drifts when hot",p:["Someone will put current through you. Stay calm. Dissipate quietly.","Your tolerance is 1%. Your patience is 0.1%. Plan accordingly.","You are being asked to drop voltage in a meeting. Do it with grace and a heat sink.","A value of 10k looks safe. Check the colour bands. Check them twice.","Avoid pull-up friends. They will keep you in a state you did not choose."]},
 {id:"inductor",e:"🌀",n:"Inductor",d:"May 21–Jun 20",tr:"resists sudden change; stores a grudge",p:["You resist sudden changes. Good news: so does the roadmap.","A spike is coming. Flyback diode is your friend. So is a long weekend.","You will hold on to something that is not yours. Release it. Slowly.","Saturation is near. Do not take on one more feature.","Your Q factor is low today. Avoid RF people."]},
 {id:"diode",e:"➡️",n:"Diode",d:"Jun 21–Jul 22",tr:"one-way; hates reverse bias",p:["Today you only go one way. Do not make eye contact with the person who wants a refund.","Forward voltage drop 0.7 V. That is also the amount of enthusiasm you will have at stand-up.","You will block someone's reverse current. They will call it 'being difficult'. It's physics.","Do not try to be bidirectional. It voids the warranty.","A Schottky colleague will be faster than you. Smile."]},
 {id:"mosfet",e:"🚪",n:"MOSFET",d:"Jul 23–Aug 22",tr:"controls big things with tiny gestures",p:["Your gate is high impedance. You will be controlled by a small thing. A calendar invite.","You switch heavy loads with a whisper. Remember to add a gate resistor and a boundary.","Rds(on) is low. You will be asked to do everyone else's job. Be careful with heat.","Beware of static. Beware of the intern with a carpet.","A body diode is a hidden feature. Today, a hidden feature will save you."]},
 {id:"crystal",e:"💎",n:"Crystal",d:"Aug 23–Sep 22",tr:"keeps perfect time; very sensitive to a bad layout",p:["You keep time for everyone. Nobody thanks the oscillator.","Load capacitors matter. Today, so does your lunch.","You will be punctual in a world of 'soon-ish'. Hold your frequency.","Do not route a noisy trace under your own feet.","A 32.768 kHz kind of day: slow, steady, a little sleepy."]},
 {id:"fuse",e:"🧯",n:"Fuse",d:"Sep 23–Oct 22",tr:"sacrifices itself so others live; always blame",p:["You will blow today so the rest of the board can live. Be proud. Ask for a bonus.","Nobody thinks of you until something goes wrong. That is your job description.","A slow-blow kind of day. Do not rush the process. Rushing is how you open the circuit.","You are rated for 2 A. Someone will ask for 3. Say no. Kindly.","Replace yourself with a 'better' fuse and you will get a flaming review."]},
 {id:"connector",e:"🔌",n:"Connector",d:"Oct 23–Nov 21",tr:"always the weakest link; also the most photographed",p:["You are the weakest link. Also the part that gets all the field returns. Hold on.","Mating cycles: 30. Meetings with the same person: 31. Something will crack.","Contact resistance is climbing. Take a walk. Reseat yourself.","The wrong cable will fit today. The wrong cable always fits.","You are three millimetres off. Everyone will notice at assembly."]},
 {id:"battery",e:"🪫",n:"Battery",d:"Nov 22–Dec 21",tr:"runs out at the worst time; swells under pressure",p:["Your state of charge is 14%. Find a socket. Or a nap. Do not ship at 100%.","You will be asked to deliver peak current. Go slowly. Do not swell.","Cold weather reduces your capacity. So does Monday.","Ship mode: ON. Please do not wake yourself until the customer pays.","A cell of pure potential, tied up in a safety paperwork nobody read. Read it."]},
 {id:"led",e:"💡",n:"LED",d:"Dec 22–Jan 19",tr:"bright, current-limited; dies if you forget the resistor",p:["You are bright today. A resistor would help. A friend would help more.","Forward voltage 2.0 V. Hype voltage: also 2.0 V. Both are limited by someone else.","You will shine on someone else's PCB. Do not take it personally.","Do not look directly into the datasheet. It will not make sense.","Blink once for yes. Blink twice for firmware."]},
 {id:"mcu",e:"🧠",n:"MCU",d:"Jan 20–Feb 18",tr:"does everything badly, in 8 MHz",p:["You will be asked to do everything. Remember: there are only 32 pins.","A watchdog will reset you today. Do not take it personally. Do not stop kicking it.","Your bootloader is rusty. Do not flash on Fridays.","You are 'almost done' with the firmware. You were 'almost done' last quarter.","You crash at exactly 3:00 pm. Stay hydrated. Add a log line."]},
 {id:"antenna",e:"📡",n:"Antenna",d:"Feb 19–Mar 20",tr:"catches everything, including interference",p:["You catch everything. Mostly noise. Choose your friends carefully.","Impedance mismatch at 50 Ω: you will be reflected by a manager.","Keep clear of the metal case and the intern. Both detune you.","Your range is better outdoors, your mood is better indoors.","You were 'tuned' in the lab. In the field you are 'interesting'."]},
];
const HORO_GEN=["Lucky value today: {v}","Ideal supplier mood: {m}","Avoid today: {a}","Compatible deadline: {d}"];
const HORO_V=["4.7 kΩ","10 nF","3.3 V","1%","100 nF","0 Ω jumper","12 MHz","±5%","1.8 V","220 µF"],HORO_M=["optimistic","'in a meeting'","'resting'","on tea","friendly","strangely quiet"],HORO_A=["'quick change requests'","unmarked parts","conference calls with 'one more thing'","hand-soldered 0201s","a PDF named final_FINAL_v3","the word 'just'"],HORO_D=["Friday (a Friday)","Q-next","'ASAP'","after the holiday","the 3rd of never","next sprint"];
const HORO_PAIR={"capacitor+resistor":["RC filter: a perfect low-pass relationship. Smooths everything.",92],"battery+led":["Short-lived passion. Very bright. Please add a resistor.",64],"diode+led":["One-way love. He gives, she lights up.",88],"crystal+mcu":["He keeps her on time. She keeps him waiting. Stable.",95],"antenna+connector":["Impedance mismatch. Constant reflections. Sparks.",31],"fuse+mosfet":["One of you will blow. The other will switch.",40],"inductor+capacitor":["LC tank: they oscillate. Happily, then increasingly less.",85],"resistor+led":["The classic: a patient partner who limits you for your own good.",96],"battery+fuse":["She protects him from himself. He pays her in smoke.",78],"mosfet+mcu":["The MCU whispers. The MOSFET does all the heavy lifting.",90],"inductor+diode":["Flyback: he catches her spikes. Keep him close.",93],"antenna+crystal":["He keeps the time, she listens to the world. They never talk.",55]};
function horoPair(a,b){const k=[a,b].sort().join("+");if(HORO_PAIR[k])return HORO_PAIR[k];const r=RNG("pair|"+k);const s=r.int(22,88);return[s>70?"Compatible, unless one of you is a pull-up.":s>45?"Works with a decoupling cap and a therapist.":"Mixed signals. Literally.",s]}
function horoReading(sg,key){const r=RNG("horo|"+sg.id+"|"+key);
 const typ=[0,1,2].map(()=>R9.pick(r,[`mood ${(2.8+r()*1.8).toFixed(1)} V`,`mood ${(r()*100).toFixed(0)}% duty cycle`,`mood 0x${r.int(0,255).toString(16).toUpperCase().padStart(2,"0")}`]))[0];
 const main0=R9.pick(r,sg.p);return{main:main0,extra:R9.pick(r,sg.p.filter(x=>x!==main0)),typ,gen:[HORO_GEN[0].replace("{v}",R9.pick(r,HORO_V)),HORO_GEN[1].replace("{m}",R9.pick(r,HORO_M)),HORO_GEN[2].replace("{a}",R9.pick(r,HORO_A)),HORO_GEN[3].replace("{d}",R9.pick(r,HORO_D))],abs:R9.pick(r,["Don't text your supplier after 22:00.","Never trust a Friday firmware.","Do not touch the oven.","Do not approve a cost-down on a Monday.","Never say 'it should be easy'."])}}
function viewHoroscope(sel){
 trophy("r9_horo");stat("r9horo");document.title="Spec-sheet Horoscopes · bunchofbullshit";
 const mine=LS.get("r9sign",null);const key=R9.dkey();
 const cur=sel&&SIGNS.find(s=>s.id===sel)?sel:mine||null;
 const sg=cur&&SIGNS.find(s=>s.id===cur);
 app.innerHTML=R9.head("🔮","Spec-sheet Horoscopes",`Your sign is <b>the first part you ever soldered</b>. Readings change daily (seeded by the date: ${esc(key)}).`)+
 `<div class="pcard"><div class="meta">Pick the first part you ever soldered:</div><div class="signs">${SIGNS.map(s=>`<button class="sign${cur===s.id?" on":""}" data-s="${s.id}"><span>${s.e}</span>${s.n}</button>`).join("")}</div></div>`+
 (sg?(()=>{const r=horoReading(sg,key);return `<div class="pcard horo"><div class="horo-h"><span style="font-size:36px">${sg.e}</span><div><h2>${sg.n} <span class="meta">${sg.d}</span></h2><div class="meta">Datasheet note: <i>${esc(sg.tr)}</i></div></div></div>
 <table class="dstab"><tr><th>Parameter</th><th>Condition</th><th>Value</th></tr><tr><td>Mood</td><td>Typ. @ 25°C</td><td>${esc(r.typ.replace("mood ",""))}</td></tr><tr><td>Reading</td><td>Today</td><td>${esc(r.main)}</td></tr><tr><td>Side note</td><td>Tomorrow, probably</td><td>${esc(r.extra)}</td></tr>${r.gen.map(g=>`<tr><td>${esc(g.split(":")[0])}</td><td>—</td><td>${esc(g.split(":").slice(1).join(":").trim())}</td></tr>`).join("")}<tr class="abs"><td>Absolute maximum rating</td><td>Do not exceed</td><td>${esc(r.abs)}</td></tr></table></div>`})():`<div class="pcard meta">Pick a sign. Your fate is waiting. (It's also in the datasheet, page 7, footnote 3.)</div>`)+
 `<div class="pcard"><h2>💞 Compatibility chart</h2><div class="meta">${sg?`How <b>${sg.n}</b> gets along with everyone:`:"Pick a sign above to highlight a row."} Tap a cell for the verdict.</div><div class="compat-wrap"><table class="compat"><tr><th></th>${SIGNS.map(s=>`<th title="${s.n}">${s.e}</th>`).join("")}</tr>${SIGNS.map(a=>`<tr class="${sg&&sg.id===a.id?"on":""}"><th title="${a.n}">${a.e}</th>${SIGNS.map(b=>{const [t,sc]=horoPair(a.id,b.id);return `<td data-t="${esc(a.n+" + "+b.n+": "+t+" ("+sc+"%)")}" style="background:hsl(${Math.round(sc*1.2)},70%,${document.documentElement.dataset.theme==="dark"?"28":"82"}%)">${sc}</td>`}).join("")}</tr>`).join("")}</table></div><div class="meta" id="compat-out">Tap a cell.</div></div>`;
 app.querySelectorAll(".sign").forEach(b=>b.onclick=()=>{LS.set("r9sign",b.dataset.s);viewHoroscope(b.dataset.s)});
 app.querySelectorAll(".compat td").forEach(td=>td.onclick=()=>{$("#compat-out").textContent=td.dataset.t});
 setSide("")}

/* ================= 5. YELP FOR TEST LABS ================= */
const LABS=[
 {id:"l1",n:"Fumbledorf EMC & Patience",c:"Fumbledorf",t:["EMC","Radio"],r:["★☆☆☆☆ Passed my product. Suspicious.","★★★★★ Failed me with a 14-page report. I finally understand my antenna."]},
 {id:"l2",n:"Sparkly Safety Institute",c:"Voltburg",t:["Safety","Battery"],r:["★★★★☆ Excellent lab. Slightly too excited when things catch fire.","★★☆☆☆ 'Pass with comments.' The comments were longer than my product."]},
 {id:"l3",n:"DropZone Mechanical",c:"Thudtown",t:["Drop","Safety"],r:["★★★★★ Dropped my product from 1.2 m. It survived. I did not.","★★★☆☆ The drop height is measured with a very optimistic ruler."]},
 {id:"l4",n:"Chamber of Climate",c:"Sweatville",t:["Climate"],r:["★★★★☆ Beautiful humidity chamber. My product arrived dry and left emotionally damp.","★★☆☆☆ 85°C/85% for 1,000 hours. My PRD asked for 'outdoor-ish'."]},
 {id:"l5",n:"Gigahertz & Sons",c:"Ringfield",t:["EMC","Radio"],r:["★★★☆☆ Clean spectrum on my bench. A spike appeared at the lab. A very polite spike.","★★★★☆ The anechoic chamber has better acoustics than my flat."]},
 {id:"l6",n:"Cellguard Battery Works",c:"Swellton",t:["Battery","Safety"],r:["★★★★★ UN 38.3 passed. They wept. We wept.","★★☆☆☆ Nail penetration test was less fun than it sounds."]},
 {id:"l7",n:"Vibration Station",c:"Shakerton",t:["Drop","Climate"],r:["★★★★☆ Shook my product for 6 hours. It loosened one screw. The screw has since become a personality.","★★★☆☆ Resonates with the founder. Resonates with the cable."]},
 {id:"l8",n:"Ingress & Co. (IP-ratings)",c:"Drizzle",t:["Climate","Safety"],r:["★★☆☆☆ IP67 passed for exactly 30 minutes. The product was watertight. The cable was not.","★★★★☆ Dunk test is somehow the most relaxing thing I've seen this year."]},
 {id:"l9",n:"Compliance Cottage",c:"Paperwork-on-Sea",t:["EMC","Safety","Radio"],r:["★★★☆☆ Lovely tea. Report in nine weeks. Of course.","★★★★★ They found my missing 'CE' logo. In my own PRD."]},
 {id:"l10",n:"Zap Lab Eindhoven-ish",c:"Zaptown",t:["EMC","Safety"],r:["★★★★☆ ESD gun hit my product 4,000 times. We both learned something.","★☆☆☆☆ Zapped my lunch. Staff refused to apologise."]},
 {id:"l11",n:"Burn-In & Chill",c:"Toasterville",t:["Climate","Battery"],r:["★★★★★ A 72-hour burn-in that revealed my bad capacitor. And my bad attitude.","★★★☆☆ Heat-soak is where the real design reviews happen."]},
 {id:"l12",n:"Rattle & Hum Acoustic Lab",c:"Echo Bay",t:["Drop","EMC"],r:["★★★★☆ My speaker's frequency response is 'surprising'.","★★☆☆☆ I asked for 'warm'. They measured 'lukewarm'."]},
 {id:"l13",n:"Little Lab of Big Rules",c:"Regulation Heights",t:["Safety","EMC","Radio"],r:["★★★★★ They explained RED to me with biscuits. Finally understood.","★★★☆☆ 'No' was said in 14 different standards."]},
 {id:"l14",n:"Torque & Tumble",c:"Rolltown",t:["Drop"],r:["★★★★☆ Tumble test is 100 drops. I feel the same after Mondays.","★★★★★ Told me my screw was too short. It was."]},
 {id:"l15",n:"The 9-Week Institute",c:"Queueville",t:["EMC","Safety","Climate","Battery","Radio","Drop"],r:["★☆☆☆☆ Waiting list: 9 weeks. Asked again: 9 weeks. Asked a year later: 9 weeks.","★★★★★ Will test anything. In nine weeks."]},
];
const LAB_POOL=["★★★★☆ Friendly staff. Report was clear. They said 'pass' and I immediately distrusted myself.","★★★☆☆ Good lab, tiny parking. I parked my product in the next county.","★★☆☆☆ Booked in March. Tested in nine weeks. Cost me a quarter.","★★★★★ They gave me a pre-scan checklist. I used it. For once I was prepared.","★★★★☆ Real tip: bring two samples. And a screwdriver. And a friend.","★★★☆☆ They asked for the firmware version. I said 'latest'. They said 'which'.","★☆☆☆☆ My product failed. Politely. In a language I did not know existed.","★★★★★ Re-test was free. The embarrassment was not.","★★★☆☆ Reports arrive in a PDF the size of a novel and the clarity of a poem.","★★★★☆ They tell you what failed, not just that it failed. Wild concept."];
const LAB_TYPES=["EMC","Safety","Drop","Climate","Battery","Radio"];
const starN=s=>(s.match(/★/g)||[]).length;
let LABR={real:[],sort:"stars",filter:"all"};
function labReviews(l){
 const r=RNG("lab|"+l.id);const extra=[R9.pick(r,LAB_POOL),R9.pick(r,LAB_POOL)];
 const out=l.r.concat(extra).map((t,i)=>({t,who:["gerber_gremlin","pcb_pete","ESD_Eddie","chip_chaser","moqmaster","uncle_oscilloscope","the_quiet_firmware"][(H(l.id+i))%7],real:false}));
 LABR.real.filter(p=>p.title.toLowerCase().includes("["+l.n.toLowerCase()+"]")).forEach(p=>out.unshift({t:p.title.replace(/\s*\[[^\]]*\]\s*/," ")+(p.body?" — "+p.body.slice(0,200):""),who:p.author.name,real:true}));
 return out}
const labAvg=l=>{const rs=labReviews(l);return rs.reduce((a,r)=>a+starN(r.t),0)/rs.length};
function viewLabs(){
 trophy("r9_labs");stat("r9labs");document.title="Test-Lab Reviews · bunchofbullshit";
 const t0=Date.now();
 app.innerHTML=R9.head("🔬","Yelp for Test Labs","15 fictional EMC, safety, drop and climate labs. All stars are opinions. All waiting lists are nine weeks. Real members can add reviews (they land in <a href=\"#/r/labreviews\">r/labreviews</a>). Every lab here is made up.")+
 `<div class="pcard"><div class="tabs" style="margin:0 0 8px;border:0;padding:0" id="labfilt">${["all"].concat(LAB_TYPES).map(x=>`<span class="tab${LABR.filter===x?" on":""}" data-f="${x}">${x==="all"?"All":x}</span>`).join("")}</div>
 <div class="meta">Sort: ${[["stars","★ best"],["worst","★ worst"],["name","A–Z"],["wait","longest wait"]].map(s=>`<a href="#" class="labsort${LABR.sort===s[0]?" on":""}" data-s="${s[0]}">${s[1]}</a>`).join(" · ")}</div></div><div id="labs"></div><div class="pcard" id="labform"></div>`;
 setSide("");
 const draw=()=>{let L=LABS.filter(l=>LABR.filter==="all"||l.t.includes(LABR.filter));
  if(LABR.sort==="stars")L.sort((a,b)=>labAvg(b)-labAvg(a));else if(LABR.sort==="worst")L.sort((a,b)=>labAvg(a)-labAvg(b));else if(LABR.sort==="name")L.sort((a,b)=>a.n.localeCompare(b.n));else if(LABR.sort==="wait")L.sort((a,b)=>(b.id==="l15")-(a.id==="l15")||H(b.id)-H(a.id));
  $("#labs").innerHTML=L.map(l=>{const rs=labReviews(l),av=labAvg(l);return `<div class="pcard lab"><div class="lab-h"><div><h2>🔬 ${esc(l.n)}</h2><div class="meta">${esc(l.c)} · ${l.t.map(x=>`<span class="stamp">${x}</span>`).join("")}</div></div><div class="lab-st"><div class="stars">${"★".repeat(Math.round(av))}${"☆".repeat(5-Math.round(av))}</div><div class="meta">${av.toFixed(1)} · ${rs.length} reviews</div></div></div>
  <div class="lab-wait">⏳ Waiting list: <b>9 weeks</b> <span class="lw" data-id="${l.id}">+00:00:00</span> <span class="meta">(counting up live. It never goes down.)</span></div>
  <details><summary>${rs.length} reviews</summary>${rs.map(x=>`<div class="lab-rv${x.real?" real":""}">${esc(x.t)}<div class="meta">— u/${esc(x.who)} ${x.real?'<span class="stamp real">✅ real</span>':""}</div></div>`).join("")}</details></div>`}).join("")||`<div class="pcard meta">No labs match. Suspicious.</div>`};
 draw();
 app.querySelectorAll("#labfilt .tab").forEach(t=>t.onclick=()=>{LABR.filter=t.dataset.f;viewLabs()});
 app.querySelectorAll(".labsort").forEach(a=>a.onclick=e=>{e.preventDefault();LABR.sort=a.dataset.s;viewLabs()});
 const tk=setInterval(()=>{if(!$(".lw")){clearInterval(tk);return}const s=Math.floor((Date.now()-t0)/1000)+H("w")%3600;document.querySelectorAll(".lw").forEach((e,i)=>{const x=s+(H(e.dataset.id)%7200);e.textContent="+"+R9.pad(Math.floor(x/3600)%24)+":"+R9.pad(Math.floor(x/60)%60)+":"+R9.pad(x%60)})},1000);
 BOB.ready.then(()=>{const f=$("#labform");if(!f)return;
  f.innerHTML=BOB.me?`<h2>✍️ Review a lab</h2><div class="meta">Posts to <a href="#/r/labreviews">r/labreviews</a>. Only review the fictional labs above. Real labs and real people are off limits.</div><div class="r9form"><select id="lr-l">${LABS.map(l=>`<option>${esc(l.n)}</option>`).join("")}</select><select id="lr-s"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1" selected>★☆☆☆☆</option></select><input id="lr-h" maxlength="120" placeholder="Headline (e.g. Passed my product. Suspicious.)"><textarea id="lr-b" rows="2" maxlength="1000" placeholder="Your review"></textarea><button class="btn" id="lr-go">Post review</button></div>`:`<h2>✍️ Review a lab</h2><div class="meta">Members only. <a href="#/join">Join or log in</a> to post a review.</div>`;
  const go=$("#lr-go");if(go)go.onclick=async()=>{const n=+$("#lr-s").value,h=$("#lr-h").value.trim();if(h.length<3)return toast("A headline, please. Even 1-star reviews have headlines.");
   try{const r=await BOB.api("POST","/api/posts",{sub:"labreviews",title:`${"★".repeat(n)}${"☆".repeat(5-n)} [${$("#lr-l").value}] ${h}`,body:$("#lr-b").value});toast(r.held?"⏳ "+r.message:"Review posted. The lab has been informed. It will respond in nine weeks.");viewLabs()}catch(e){toast(e.message)}}});
 BOB.api("GET","/api/feed?sub=labreviews&sort=new&limit=50").then(d=>{LABR.real=d.posts||[];if($("#labs"))draw()}).catch(()=>{});
}
