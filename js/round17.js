/* bunchofbullshit — round 17: The Hardest Lessons cinematic universe.
   Hub (#/hardest), Which-Lesson-Are-You quiz (#/lessonquiz), The PRD Nobody Wrote (#/prd), Glossary of Lies (#/glossary-lies), Merch shop (#/shop).
   Parody of two real hardware books by their author. Paraphrase only. Affectionate. */
R9_LINKS.push(["#/hardest","📚","The Hardest Lessons Universe"],["#/prd","📄","The PRD Nobody Wrote"],["#/lessonquiz","🧩","Which Hardest Lesson Are You?"],["#/glossary-lies","📖","Glossary of Lies"],["#/shop","🛍️","Book Merch (sold out)"]);

const R17={
 site:"https://thehardesthardwarelessons.com",
 gum:{hhl:"https://hansolo42.gumroad.com/l/thehardesthardwarelessons",hfl:"https://hansolo42.gumroad.com/l/cmysdx",gb:"https://hansolo42.gumroad.com/l/gongbans"},
 toys:[["#/hardest","📚","Universe hub"],["#/lessonquiz","🧩","Which lesson are you?"],["#/prd","📄","The PRD Nobody Wrote"],["#/glossary-lies","📖","Glossary of Lies"],["#/shop","🛍️","Merch (sold out)"],["#/arcade/turnstile","🚇","Hold the Gate (turnstile)"],["#/arcade/hotpot","🍲","Three Plates (hotpot)"],["#/arcade/canteenline","🍚","Read the Line (canteen)"],["#/r/hardestlessons","📚","r/hardestlessons"],["#/r/gamesoftheline","🎮","r/gamesoftheline"]],
 strip(except){return `<div class="pcard"><div class="meta">The Hardest Lessons universe</div><div class="r11toys">${R17.toys.filter(t=>t[0]!==except).map(t=>`<a class="r11toy" href="${t[0]}">${t[1]} ${t[2]}</a>`).join("")}</div></div>`},
 real(label){return `<a class="r17real" href="${R17.site}" target="_blank" rel="noopener" data-r17real="1">${label||"The real books and free games →"}</a>`},
 wire(){document.querySelectorAll("[data-r17real]").forEach(a=>a.addEventListener("click",()=>trophy("r17_real")))}
};
function r17Route(k,seg){
 const m={hardest:viewHardest,lessonquiz:viewLessonQuiz,prd:viewPrd,"glossary-lies":viewGlossLies,shop:viewShop};
 if(m[k]){m[k](seg);return true}return false}

/* ================= HUB ================= */
function viewHardest(){
 stat("r17hub");trophy("r17_hub");document.title="The Hardest Lessons universe · bunchofbullshit";
 const tile=(h,e,t,d)=>`<a class="pcard r17tile" href="${h}"><div class="r17e">${e}</div><b>${t}</b><div class="meta">${d}</div></a>`;
 app.innerHTML=R9.head("📚","The Hardest Lessons Universe","Two real hardware books, one fake book club. Everything here parodies a real lesson. Tags like <b>[HHL 4]</b> or <b>[HFL 10]</b> tell you where the real one lives.")+
 `<div class="r17grid">
 ${tile("#/r/hardestlessons","📚","r/hardestlessons","Book club from hell. 23 pinned weekly threads. Boss Wang disagrees with all of them.")}
 ${tile("#/r/gamesoftheline","🎮","r/gamesoftheline","Parody games with real lessons and worse lighting.")}
 ${tile("#/r/prdsnobodyread","📄","r/prdsnobodyread","Now with +12 PRDs that were a voice message.")}
 ${tile("#/lessonquiz","🧩","Which Hardest Lesson Are You?","12 questions. One chapter. A share card.")}
 ${tile("#/prd","📄","The PRD Nobody Wrote","Generate a gloriously bad PRD. Read the red pen.")}
 ${tile("#/glossary-lies","📖","Glossary of Lies","The real definition. What the factory means.")}
 ${tile("#/shop","🛍️","Book merch shop","Sold out until after CNY. Sorry.")}
 ${tile("#/arcade/turnstile","🚇","Hold the Gate (turnstile)","Futian edition. Hold the gate. Don't hold the queue.")}
 ${tile("#/arcade/hotpot","🍲","Three Plates (of hotpot)","Looks like. Works like. Feels like. Keeps spinning.")}
 ${tile("#/arcade/canteenline","🍚","Read the Line at the Canteen","Find the bottleneck. It's the soup.")}
 </div>
 <div class="pcard"><div class="meta">The real ones</div><p>The real books and the 18 free games are the source of all of this. ${R17.real("thehardesthardwarelessons.com →")}</p><p class="meta">Not affiliated with anything except the author. This is his idea of a joke.</p></div>`;
 setSide("hardestlessons");R17.wire()}

/* ================= QUIZ ================= */
const LQ17=[
 ["Hold the Gate","The Turnstile Optimist","🚇","HHL 1","You hold the gate with great ceremony and let it open on a Friday. Your metro card is a gym card. It beeped, so we passed.","Real lesson (HHL ch. 1): hold the gate when the evidence says not yet, not when the calendar says go."],
 ["Three Plates","The Hotpot Juggler","🍲","HHL 2","Looks like, works like, feels like: three plates, one pair of chopsticks, and the lamb is always the one that falls.","Real lesson (HHL ch. 2): prototypes answer one question each. Pick the question before you build."],
 ["Critical Path","The Canteen Path-Finder","🍚","HHL 3","Your critical path goes through the canteen at 11:30, accounting, and a man called Kevin. Your Gantt chart is a river.","Real lesson (HHL ch. 3): the PRD, TRD and critical path are the operating system. Write them so they can be tested."],
 ["EVT War Room","Everything Vaguely Tested","🧪","HHL 4","Every issue was triaged to an owner. The owner is 'team'. The date is 'soon'. The status is 'vibes'.","Real lesson (HHL ch. 4): fix the interfaces between teams, and don't bury open issues in the next phase."],
 ["Steel Safe","The Steel-Safe-ish Cutter","🔩","HHL 5","You cut the tool, then you read the drawing. You release 'basically' and re-cut 'carefully'.","Real lesson (HHL ch. 5): tooling release is a decision on evidence. Thermal, fit and tolerance first."],
 ["Breaking Point","The HALT Enthusiast","🔥","HHL 6","You HALT everything. You halted the schedule. You halted the lunch. It halted back.","Real lesson (HHL ch. 6): the pilot proves the line. A conditional pass has a bill."],
 ["The Dock","Released Under Protest","📦","HFL 2","You find the wrong part at the dock and release it 'under protest'. The protest is you, quietly.","Real lesson (HFL ch. 2): the dock is the cheapest place to find a wrong part. Don't let schedule release it."],
 ["The Quiet Machine","The Quiet Machine","🤫","HFL 4","You trust any number that arrives with a bar chart. You love a calm AOI. It's either perfect or asleep.","Real lesson (HFL ch. 4): ask for first-pass yield and the escape audit. Silence is not quality."],
 ["The Last Honest Report","The Retest Astrologer","🔁","HFL 10","You retest until it passes. You read the fixture's moods. Your final yield is a beautiful lie.","Real lesson (HFL ch. 10): test is the last honest report. Cap the retests, run the golden sample, check the gauge."],
 ["The Audit","The Thread Puller","🧵","HFL 14","You pick one serial number and walk it backwards. The factory discovers a new language. You discover the truth. You also discover a very nice lunch.","Real lesson (HFL ch. 14): audit the connections binders can't fake. Evidence beats escorts."],
 ["The Deal","'Later' Is A Delayed Invoice","🤝","HFL 15","You deferred everything 'until we're up and running'. They're running. The invoices are running faster.","Real lesson (HFL ch. 15): everything is negotiable once, before the tooling exists."],
 ["The Long Run","The Stay-or-Go Sentimentalist","🐈","HFL 17","You've stayed with the same factory since 2012. The cat is now the plant manager. You love the cat. The yield is down a point a quarter.","Real lesson (HFL ch. 17): rates beat events. Decide to stay, split or leave on evidence, not on cake."]];
/* each question: [text, [[option, resultIdx]×4]] */
const LQ17Q=[
 ["Friday, 17:40. The gate review has {n} open issues and the sponsor is on the way.",[["Pass. The schedule is the schedule.",0],["Move all of them to the next phase 'for visibility'.",3],["Ask what evidence we have. Pause the sponsor.",9],["Re-run the checks until they go green.",8]]],
 ["Your PRD says 'battery lasts long'. You…",[["Add a number, a unit, a test.",2],["Accept it. Long is long.",1],["Test it with the golden sample's nephew.",8],["Send it as a voice message.",3]]],
 ["The tool steel is ordered and the thermal results are 'due next week'. You…",[["Cut. The calendar said cut.",4],["Cut, but read the drawing during.",4],["Hold the tool until the thermals are in.",0],["Order a second tool. Just in case.",11]]],
 ["A part arrives that looks different from the sample. You…",[["Release it 'under protest'.",6],["Quarantine it. Argue later.",6],["Ask the AOI. It says nothing.",7],["Add it to the risk register (a group chat).",1]]],
 ["The factory's yield report says 99.8%. You…",[["Celebrate with the factory. Cake.",7],["Ask for first-pass yield.",8],["Ask for a thread pull on serial #1.",9],["Frame it. It's a nice number.",7]]],
 ["Contract time. The factory says 'we'll sort that later'. You…",[["Great. Later is great.",10],["Write 'later' in the contract in bold.",10],["Insist now, before the tooling is cut.",4],["Bring cake.",11]]],
 ["The pilot line is 'basically ready'. You…",[["Start the pilot. Basically is a phase.",5],["Wait for the readiness gate.",0],["Run it with the best operators only.",5],["Stand at the line and watch the hands.",9]]],
 ["Your supplier's quote is 20% below everyone else's. You…",[["Sign. Savings!",10],["Ask why. Then ask again.",9],["Take it and arm the contract.",10],["Take it and pray.",6]]],
 ["Where do you keep your known-good sample?",[["In a drawer, labelled 'good (maybe)'.",8],["Run through the fixture before every shift.",8],["On a shelf, next to the pile.",11],["I don't have one. I have a feeling.",1]]],
 ["Your factory has a quality manager with 'a very good chair'. You…",[["Hope.",11],["Check whether he can stop the line.",9],["Hire a resident engineer.",9],["Bring him snacks.",3]]],
 ["Three prototypes: looks like, works like, feels like. You…",[["Build all three, then think.",1],["Pick the one question that kills the project fastest.",2],["Build one that does all three badly.",3],["Keep all three. Name them. Cry a little.",11]]],
 ["Year five with the same factory. Yield is down a point a quarter. You…",[["Stay. They have a cat.",11],["Split the volume.",11],["Run a thread pull and decide on evidence.",9],["Change nothing, change everything on Monday.",10]]]];
function viewLessonQuiz(){
 stat("r17quiz");document.title="Which Hardest Lesson are you? · bunchofbullshit";
 let i=0;const votes=new Array(LQ17.length).fill(0);
 app.innerHTML=R9.head("🧩","Which Hardest Lesson Are You?",LQ17Q.length+" questions. Your answers map to one of 12 chapters (and 12 games) of the real books. Result: a portrait, a lesson and a share card. Affectionate: we are all the joke.")+`<div id="lqh17"></div>${R17.strip("#/lessonquiz")}`;setSide("hardestlessons");
 const host=()=>$("#lqh17");
 const q=()=>{const x=LQ17Q[i];host().innerHTML=`<div class="pcard"><div class="meta">Question ${i+1} / ${LQ17Q.length}</div><div class="hq-bar" style="margin:6px 0 10px"><i style="width:${Math.round(i/LQ17Q.length*100)}%"></i></div><h2 style="margin:0 0 10px;font-size:19px">${esc(x[0].replace("{n}",String(3+(i*7)%19)))}</h2><div class="lq-opts">${x[1].map((o,k)=>`<button class="btn ghost lq-o" data-k="${k}">${esc(o[0])}</button>`).join("")}</div></div>`;
  host().querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{votes[x[1][+b.dataset.k][1]]++;i++;JUICE.beep(380+i*28,.07,"square",.05);i<LQ17Q.length?q():result()})};
 function result(){
  let best=0;votes.forEach((v,k)=>{if(v>votes[best])best=k});const r=LQ17[best];trophy("r17_quiz");LS.set("r17quiz",{r:r[1]});
  host().innerHTML=`<div class="pcard" style="text-align:center"><div style="font-size:58px">${r[2]}</div><div class="meta">Your hardest lesson · ${esc(r[3])} · game: ${esc(r[0])}</div><h1 style="margin:4px 0">${esc(r[1])}</h1><p>${esc(r[4])}</p><div class="tool-nudge">💡 ${esc(r[5])}</div><p>${R17.real("Read the real one →")}</p></div>
  <div class="pcard dipwrap"><canvas id="lqcv17" width="1200" height="630" style="width:100%;height:auto;border:1px solid var(--bd)"></canvas></div>
  <div class="pcard dip-ui"><div class="r9form"><label class="meta">Your name on the card (optional)</label><input id="lqn17" maxlength="30" placeholder="Dave (ch. 7 survivor)"></div><div class="facbtns"><button class="btn" id="lqpng17">⬇ Download PNG</button><button class="btn ghost" id="lqli17">in Share on LinkedIn</button><button class="btn ghost" id="lqcopy17">🔗 Copy link</button><button class="btn ghost" id="lqagain17">↻ Retake</button></div></div>${R17.strip("#/lessonquiz")}`;
  R17.wire();
  const cv=$("#lqcv17");const redraw=()=>lqDraw17(cv,$("#lqn17").value,r);redraw();$("#lqn17").oninput=redraw;
  $("#lqpng17").onclick=()=>cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="my-hardest-lesson.png";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},"image/png");
  $("#lqli17").onclick=()=>window.open("https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://bunchofbullshit.com/#/lessonquiz"),"_blank","noopener");
  $("#lqcopy17").onclick=()=>{try{navigator.clipboard.writeText("https://bunchofbullshit.com/#/lessonquiz")}catch(e){}toast("Link copied. Send it to your chapter-7 survivor.")};
  $("#lqagain17").onclick=()=>viewLessonQuiz()}
 q()}
function lqDraw17(cv,name,r){
 const W=1200,Hh=630,g=cv.getContext("2d");g.clearRect(0,0,W,Hh);
 const gr=g.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,"#e8f7ee");gr.addColorStop(1,"#bfe8cf");g.fillStyle=gr;g.fillRect(0,0,W,Hh);
 g.strokeStyle="#0b6e4f";g.lineWidth=12;g.strokeRect(24,24,W-48,Hh-48);g.strokeStyle="#c9a227";g.lineWidth=3;g.strokeRect(44,44,W-88,Hh-88);
 g.textAlign="center";g.fillStyle="#0b3d2e";g.font="700 26px Georgia,serif";g.fillText("WHICH HARDEST LESSON ARE YOU?",W/2,108);
 g.font="130px serif";g.fillStyle="#1c1c1c";g.fillText(r[2],W/2,250);
 g.font="900 62px Georgia,serif";g.fillStyle="#0b6e4f";let t=r[1],fs=62;while(g.measureText(t).width>W-160&&fs>32){fs-=4;g.font=`900 ${fs}px Georgia,serif`}g.fillText(t,W/2,342);
 g.font="700 24px Georgia,serif";g.fillStyle="#7a5a00";g.fillText("["+r[3]+"] · game: "+r[0],W/2,386);
 g.font="italic 27px Georgia,serif";g.fillStyle="#1f3a2d";
 const words=r[4].split(" ");let line="",y=436;words.forEach(w=>{const t2=line?line+" "+w:w;if(g.measureText(t2).width>W-240){g.fillText(line,W/2,y);y+=34;line=w}else line=t2});g.fillText(line,W/2,y);
 const nm=(name||"").trim().slice(0,30);if(nm){g.font="700 30px Georgia,serif";g.fillStyle="#1c1c1c";g.fillText(nm,W/2,548)}
 g.font="20px Georgia,serif";g.fillStyle="#0b3d2e";g.fillText("bunchofbullshit.com/#/lessonquiz · read the real one: thehardesthardwarelessons.com",W/2,590)}

/* ================= THE PRD NOBODY WROTE ================= */
/* [section, [bad, redpen]...] */
const PRD17=[
 ["Product",[["Must be like the iPhone but cheaper.","'Cheaper' is a feeling. Give a target unit cost, a quantity, and a date."],["A smart thing. For people. With a screen (or not).","Who is the user, in one sentence, and what job does it do? If you can't test it, it isn't defined."],["Disruptive. Premium. Delightful.","Delightful has no unit. Replace with 3 observable user outcomes and a pass line."]]],
 ["Battery",[["Battery: yes.","A requirement has a number, a unit, a method and a pass line: 'at least 48 h on the standard use profile at 25 °C.'"],["Lasts long.","Long compared to what? State hours, duty cycle, temperature and end-of-life capacity."],["Same as the competitor, plus one day.","Which competitor, which mode, measured by whom? Write the profile, not the rival."]]],
 ["Water resistance",[["Waterproof. Hopefully.","Hope is not a test method. Name the IP rating, the test standard and the sample size."],["Should survive rain. And a baby.","Define 'rain' (mm/h, minutes) and 'baby' (drop height, saliva, grip)."],["IP67, the real one.","Which IP67, which lab, which sample, which fixture, which pass line?"]]],
 ["Price",[["Cheap.","Target landed cost per unit at 1k / 10k / 100k, with the BOM share and margin assumptions."],["Under 100 (currency TBD).","Currency, incoterm, quantity. Price without volume is a mood."],["Premium but affordable.","Pick one. Or give two SKUs."]]],
 ["Connectivity",[["WiFi, Bluetooth, 5G, LoRa and 'maybe NFC'.","Each radio is a certification, an antenna and a battery cost. Rank them and cut the weakest."],["Connects to everything.","Test matrix: which phones, which OS versions, which routers. 'Everything' is not a list."],["Works offline too. Also online.","Define the offline feature set and what syncs when."]]],
 ["Size & weight",[["Smaller than a phone. Thicker than it looks.","Give dimensions with tolerances and the datum. Stack-ups are decided by numbers, not by hands."],["Light.","Grams, with a tolerance, with the battery in."],["Fits in a pocket (any pocket).","Define the pocket: width, depth, jeans or not."]]],
 ["Design",[["Premium feel.","Premium is a CMF sheet: material, finish, colour (ΔE), texture (VDI), gloss. Tested with a gauge, not a thumb."],["Looks like the render.","Which render? Revision? The render is a hope with lighting."],["Matt black, but not too black.","Give a colour reference and a tolerance. 'Not too black' is a ΔE."]]],
 ["Certification",[["Compliant.","With what? Which markets, which standards, which lab, which slot? Who owns the certificate?"],["CE (we think).","Write the directives and test reports you expect. 'We think' is an open issue."],["FCC, CE, UKCA, and whatever Amazon wants.","Name them, name the lab queue, name the owner. Nobody owns certification until someone says so."]]],
 ["Lifetime & reliability",[["Lasts years.","How many years, under which use profile, with what failure rate?"],["Rugged.","Drop height, surface, orientations, cycles. A thumb is not a test."],["Doesn't break.","1% field failure in the first 12 months, across the installed base, is a requirement. 'Doesn't break' is a wish."]]],
 ["Timeline",[["ASAP.","Dates for each gate, with the evidence needed to pass. ASAP is not a date."],["Q4 (which one is unclear).","Name the year. Then the phase, then the gate. EVT ≠ launch."],["Before the trade show. Which one? Yes.","A trade show date is a constraint. List it with the gate it needs."]]],
 ["Packaging",[["Nice box.","Define the pack-out: what's in the box, label, GTIN, master carton, ISTA test."],["Eco-friendly, but also premium.","Material, recycled content, claims you can evidence. Eco is a requirement with a test."],["Same box as the sample.","Which sample? Which revision? The box has a revision too."]]],
 ["Test",[["Tested.","By whom, against what limit, on how many units, with what pass/fail action?"],["Pass if it works.","Define 'works': the condition, the threshold, the coverage and what happens on a fail."],["Quality will check.","Who is Quality, and do they have the power to stop the line?"]]]];
const PRD17_TITLES=["PRD v{n}","PRD final FINAL (2)","PRD_new_use_this_one","Product Spec (WeChat voice, 4:12)","PRD (napkin, scanned)"];
function viewPrd(){
 stat("r17prd");trophy("r17_prd");document.title="The PRD Nobody Wrote · bunchofbullshit";
 let cur=null,red=false;
 app.innerHTML=R9.head("📄","The PRD Nobody Wrote","A PRD generator for people who don't have one. Click <b>Generate</b>. Then click <b>Field Guide red pen</b> to see what a real reviewer would write next to every line. Everything is fictional. The red pen is not.")+`<div class="pcard"><div class="facbtns"><button class="btn" id="prdgen">🎲 Generate a PRD</button><button class="btn ghost" id="prdred">🖍️ Field Guide red pen</button><button class="btn ghost" id="prdcopy">📋 Copy as text</button><button class="btn ghost" id="prdpost">📢 Post to r/prdsnobodyread</button></div></div><div id="prdout"></div>
 <div class="pcard"><div class="tool-nudge">💡 Rule #1: <b>if you can't test it, it isn't defined.</b> A good requirement has a number, a unit, a test method and a pass line.</div><p class="meta">The real "Write It Down: A Field Guide to Consumer Electronics PRDs" is coming soon. (We'll tell you. Maybe in a voice message.) Meanwhile, the real testable-requirement chapter is ${R17.real("here in the Hardest Hardware Lessons →")}</p></div>${R17.strip("#/prd")}`;setSide("prdsnobodyread");R17.wire();
 const out=()=>$("#prdout");
 const gen=()=>{const r=RND;cur=PRD17.map(s=>[s[0],s[1][Math.floor(r()*s[1].length)]]);const n=Math.floor(r()*14)+2;const tt=PRD17_TITLES[Math.floor(r()*PRD17_TITLES.length)].replace("{n}",String(n));cur.title=tt;draw()};
 function draw(){
  out().innerHTML=`<div class="pcard prdsheet"><div class="prdhead"><b>${esc(cur.title)}</b><span class="meta">last edited by 'asdf' · status: approved</span></div>${cur.map(r=>`<div class="prdrow"><div class="prdsec">${esc(r[0])}</div><div class="prdbad">${esc(r[1][0])}</div>${red?`<div class="prdred">🖍️ ${esc(r[1][1])}</div>`:""}</div>`).join("")}</div>`}
 $("#prdgen").onclick=()=>{gen();JUICE.beep(500,.06,"triangle",.05)};
 $("#prdred").onclick=()=>{if(!cur)gen();red=!red;trophy("r17_redpen");$("#prdred").textContent=red?"🖍️ Hide red pen":"🖍️ Field Guide red pen";draw()};
 const text=()=>cur.title+"\n\n"+cur.map(r=>r[0]+": "+r[1][0]+(red?"\n   RED PEN: "+r[1][1]:"")).join("\n");
 $("#prdcopy").onclick=()=>{if(!cur)gen();try{navigator.clipboard.writeText(text())}catch(e){}toast("Copied. Please do not send this to a factory.")};
 $("#prdpost").onclick=()=>{if(!cur)gen();$("#ps").value="prdsnobodyread";$("#pt").value=cur.title+" — my PRD, generated";$("#pb").value=cur.map(r=>"• "+r[0]+": "+r[1][0]).join("\n")+"\n\nGenerate yours: "+location.origin+"/#/prd";$("#pnote").innerHTML=BOB.me?"✅ This is a <b>real</b> post.":"🔒 Not signed in: stored in your own browser only.";$("#modal").classList.add("show")};
 gen()}

/* ================= GLOSSARY OF LIES ================= */
/* [term, what it really means, what the factory means] */
const GL17=[
 ["AOI","Automated optical inspection: a camera checks boards after soldering.","'It's quiet, so it's perfect.' (It might be asleep.)"],
 ["BOM","The full list of parts, with quantities and suppliers.","A list that works for 10 units and has opinions at 10,000."],
 ["Bottleneck","The slowest station. It sets the line's capacity.","'No bottleneck. Everything is smooth.' (Look at the pile.)"],
 ["CAPA / 8D","A structured way to fix a problem and stop it recurring.","'Operator retrained.' Every time. Every root cause."],
 ["Certification","Mandatory lab testing for a market (CE, FCC).","'Compliant' (with something, somewhere, once)."],
 ["Checkweigher","A scale that weighs each box against its SKU tolerance.","The scale nobody checks. The cable is missing. The weigher knows."],
 ["Clear-to-build","A report of what is physically on the shelf against the work order.","'Green.' (The shelf has not been consulted.)"],
 ["CM","Contract manufacturer: the factory that builds for you.","'We do everything in-house.' (Down the road, in a different house.)"],
 ["Contingency","Time or money held back for unknown problems.","What gets eaten first."],
 ["Cost-of-change curve","The same mistake costs more later.","'We'll fix it in the next phase.' (It's more expensive in the next phase.)"],
 ["Counterfeit","A part sold as something it isn't.","'Genuine original sealed (resealed).'"],
 ["Critical path","The chain of tasks that sets the finish date.","Every task, when you ask the owner."],
 ["Cycle count","Counting a rotating sample of locations continuously.","The annual count: a New Year's resolution."],
 ["Dual-sourcing","Two suppliers or two factories for the same thing.","'We have two suppliers.' (Same factory. Different logo.)"],
 ["DFM","Design for manufacturability.","'The factory will make it work.' (They will. Invoice attached.)"],
 ["DFA","Design for assembly.","'The operator will figure it out.' (With tape.)"],
 ["DOE","Design of experiments: planned runs to map the process window.","'We changed one thing, then four things, then looked.'"],
 ["DVT","Design validation test: frozen design, hard tooling, certification.","Did Viktor Test?"],
 ["E&O","Excess and obsolete: parts bought on your forecast, never used.","The bill for a forecast that was a poem."],
 ["ECO / ECN","The formal record of a design change.","A change that was already made last Tuesday."],
 ["EMC","Electromagnetic compatibility.","The thing that failed in the lab. 'Must be the lab.'"],
 ["Epidemic-failure clause","Extends the factory's liability when workmanship defects pass a rate.","The clause that disappears from the contract between drafts."],
 ["Escape audit","Re-inspecting boards that AOI passed to count the escapes.","A thing nobody has a daily constituency for."],
 ["Evidence standard","Every claim is tested against a document or observation.","'We do SPC.' (Show me this week's chart.) 'Tomorrow.'"],
 ["EVT","Engineering validation test: first near-final build.","Everything Vaguely Tested."],
 ["Factory audit","Two days at a factory, run by someone who knows what good looks like.","A very nice lunch with a short factory tour."],
 ["FAI","First article inspection: first units are exhaustively checked.","First Anecdote Inspected."],
 ["Field failure","A fault that shows up with customers.","'It works on my bench.'"],
 ["FIFO","First in, first out.","First In, Fridge Out."],
 ["First-pass yield","The fraction that passes with no rework or retest.","'We don't track that.' (We track final yield. It has better branding.)"],
 ["Gauge R&R","A study of the tester: how much of the tolerance is noise?","'The gauge is fine.' (The gauge uses a third of the tolerance.)"],
 ["Gemba","The place where the work is done.","'Come to the meeting room. We'll show you slides of the gemba.'"],
 ["Gate","A go / no-go checkpoint at the end of a phase.","A turnstile. You have a monthly pass."],
 ["Golden sample","A known-good unit run through the fixture before each shift.","A bronze sample. MOQ unchanged."],
 ["Guardband","Test limits tighter than spec, leaving room for noise.","'Limits are limits.' (Limits are negotiable on Friday.)"],
 ["HALT","Highly accelerated life test: stress until it fails.","'We HALTed it.' (We halted lunch.)"],
 ["Interface issue","A problem at the boundary between two teams.","'Not ours.' (Neither team. The cable owns it.)"],
 ["IQC / OQC","Incoming / outgoing quality control.","'Inspected.' (Looked at. Fondly.)"],
 ["Jig and fixture","A holder that positions the part so the operator doesn't have to.","The fix for a design flaw that's now the product."],
 ["Lab slot","A booked time at a test lab.","'We'll get a slot.' (3rd of Never.)"],
 ["Last buy","Your right to place a final order when the relationship ends.","'We'll never end.' (In clause 14.)"],
 ["Latency profile","How long each request for evidence takes.","Seconds: fine. An hour: concerning. A meeting: ran."],
 ["Lien (on tooling)","The factory's claim to hold your tooling for unpaid invoices.","'It's just paperwork.'"],
 ["Mould","The steel block that shapes plastic parts.","'We can always cut more steel.' (You can. You can't add it back.)"],
 ["MP","Mass production.","Where all deferred decisions send their bills."],
 ["MRB","Material review board: decides on rejected material.","'Use as is.' (Three dangerous words.)"],
 ["MSD","Moisture-sensitive device with a floor life.","'It's been in the cabinet.' (The cabinet is a sandwich.)"],
 ["NRE","Non-recurring engineering: one-time charges.","'Small number.' (It decides who owns what.)"],
 ["Open issue","A known problem that's not closed.","Owner: TBD. Date: soon. Cost if deferred: vibes."],
 ["P1 / P2 / P3","Prototype rounds that retire risks before tooling.","P3 is P1 with a new sticker."],
 ["PCN","Process change notice.","The notice that never arrived. The change that did."],
 ["Phantom stock","Inventory the system says exists but the shelf doesn't hold.","'System says 3,000.' (It's very sure.)"],
 ["Pilot units","The batch built in PVT to prove the line.","The only units built the right way."],
 ["Poka-yoke","Mistake-proofing: a feature that makes the wrong action impossible.","'We told the operator.'"],
 ["PRD","Product requirements document: what the product must do, in testable terms.","A voice message. Segment 4. After the seagull."],
 ["Pre-ship audit right","The right to open N boxes before the truck is loaded.","'Truck's already gone.' (It's in the lobby.)"],
 ["Process window","Settings where the process makes good parts.","'Five good parts, so it's fine.'"],
 ["Prototype","An early build made to test an idea cheaply.","'Basically the final product.'"],
 ["PVT","Production validation test: a pilot build on the real line.","Please Validate, Tomorrow."],
 ["Quarantine","Segregated state where rejected material can't be used.","A shelf marked 'maybe'."],
 ["Re-spin","A new board revision to fix a problem.","'Tiny change.' (New revision. New letter. Same sigh.)"],
 ["Resident engineer","Your person at the factory.","A man who sees things. A man who is invited to lunch."],
 ["Red line","A finding that ends an audit regardless of score.","'That door? Storage.'"],
 ["Reluctance map","A chart of what the factory would prefer you not see.","'Please follow me.' (Faster.)"],
 ["Retest loop","Testing a failing unit again until it passes.","'Third time lucky.' (It's astrology.)"],
 ["Risk register","A list of what could go wrong, with owners and tests.","The group chat."],
 ["Scan gate","A station that blocks a unit if something doesn't match.","'Bypass for today.'"],
 ["Single-source","A part only one supplier can provide.","'Easy to get for prototypes.'"],
 ["Sink, flash, warp, short shot","The four classic moulding defects.","The four horsemen of the enclosure."],
 ["Sponsor confidence","How much the funder still believes.","Goes down faster than it goes up."],
 ["Stay or go","Fix, split the volume, or move.","'We'll stay.' (The cat is the plant manager.)"],
 ["Takt time","The time each unit has to take at the pace the customer needs.","'We run at takt.' (At the quoted rate. On a good day.)"],
 ["T1 sample","First parts from a new tool.","'Five good ones, so we're done.'"],
 ["Testable requirement","A requirement with a number, unit, method and pass line.","'Battery: yes.'"],
 ["Thermal runaway","A cell heating faster than it can shed heat.","'It's a little warm.'"],
 ["Thin quote","A quote visibly below the competitive band.","A strategy, not a bargain."],
 ["Thread pull","Walk one serial number backwards through the factory's own records.","The moment the factory discovers a new language."],
 ["Tooling release","The decision to start cutting production tooling.","'Basically released.'"],
 ["Traceability","The recorded chain linking supplier lots to serialised units.","'It's in my head.' (It's in Auntie Mei's head.)"],
 ["TRD","Technical requirements document: limits and interfaces.","Totally Random Demands."],
 ["WIP","Work in progress: units between stations.","The pile. Read it."],
 ["Yield","The share of units passing every test the first time.","'99%.' (Final. Retested. Twice.)"]];
function viewGlossLies(){
 stat("r17gloss");trophy("r17_gloss");document.title="Glossary of Lies · bunchofbullshit";
 app.innerHTML=R9.head("📖","Glossary of Lies",GL17.length+" terms from the hardware glossary. Each has the <b>real</b> definition and <b>what the factory means</b>. Based on the real glossary of the real books.")+`<div class="pcard"><input id="gl17q" class="r17q" placeholder="Search a term (try 'gate', 'yield', 'PRD')…" aria-label="search"></div><div id="gl17" class="r17gl"></div><div class="pcard"><div class="meta">The real glossary, the real definitions, no jokes: ${R17.real("thehardesthardwarelessons.com/glossary →")}</div></div>${R17.strip("#/glossary-lies")}`;setSide("hardestlessons");R17.wire();
 const draw=()=>{const q=($("#gl17q").value||"").toLowerCase();$("#gl17").innerHTML=GL17.filter(r=>!q||r.join(" ").toLowerCase().includes(q)).map(r=>`<div class="pcard gl17c"><div class="gl17t">${esc(r[0])}</div><div class="gl17r"><span>✅ Real</span> ${esc(r[1])}</div><div class="gl17f"><span>🏭 Factory</span> ${esc(r[2])}</div></div>`).join("")||`<div class="pcard">No term matches. Try a shorter word. Or a shorter excuse.</div>`};
 $("#gl17q").oninput=draw;draw()}

/* ================= SHOP ================= */
const SHOP17=[
 ["🍵","Golden Sample Mug","€19","Known-good. Drifts slightly in the dishwasher. Comes with a certificate of 'trust me'."],
 ["🧥","'It's just a firmware update' Hoodie","€59","One size, many regrets. Pocket fits one (1) USB-C cable, two (2) excuses."],
 ["🎱","Gate Review Bingo","€9","Free square: 'we'll fix it in the next phase'. Winning row: 'Friday 17:40'."],
 ["🧊","'Freeze the Spec' Ice Tray","€12","Spec frozen. Cubes not. Makes 12 spherical open issues."],
 ["🎙️","PRD Voice-Memo Plushie","€24","Squeeze: 'like the iPhone but cheaper'. A seagull is included, loudly."],
 ["🔁","Retest Coin","€5","Flip until it passes. Warranty: three flips."],
 ["📦","Pile of the Month Club","€15/mo","We stack a pile. You read it. It's informative."],
 ["🛡️","Phantom Stock Shelf Insurance","€29","System says 3,000. Shelf says 1,200. We cover the 1,800 feelings."],
 ["🔥","HALT Chamber Candle","€18","Burns until it fails. Do not leave unattended, see book."],
 ["📏","Process-Window Ruler","€14","Measures exactly the part of the window you wanted it to."],
 ["🪪","Monthly Gate Pass","€39","Opens the gate. Does not hold it."],
 ["🐈","Plant Manager Cat Sticker Pack","€4","The cat has the process window. Sticker has glue (maybe)."]];
function viewShop(){
 stat("r17shop");trophy("r17_shop");document.title="Hardest Lessons merch · bunchofbullshit";
 app.innerHTML=R9.head("🛍️","Hardest Lessons Merch Shop","Everything is <b>sold out until after CNY</b>. All of it. Even the cat sticker. The only things that actually exist are the books, below.")+
 `<div class="r17shopgrid">${SHOP17.map(s=>`<div class="pcard r17item"><div class="r17e">${s[0]}</div><b>${esc(s[1])}</b><div class="r17price">${esc(s[2])}</div><div class="meta">${esc(s[3])}</div><button class="btn ghost" disabled>SOLD OUT until after CNY</button></div>`).join("")}</div>
 <div class="pcard r17books"><h2 style="margin:0 0 6px">📕 The only things that really exist</h2><p>The actual books. Real chapters, real lessons, real checklists. No hoodie required.</p><div class="facbtns">
 <a class="btn" href="${R17.gum.hhl}" target="_blank" rel="noopener" data-r17real="1">The Hardest Hardware Lessons</a>
 <a class="btn" href="${R17.gum.hfl}" target="_blank" rel="noopener" data-r17real="1">The Hardest Factory Lessons</a>
 <a class="btn ghost" href="${R17.gum.gb}" target="_blank" rel="noopener" data-r17real="1">GONGBANS</a></div><p class="meta">Buy the actual books. The mug will never ship. (The mug is a metaphor.)</p></div>${R17.strip("#/shop")}`;setSide("hardestlessons");R17.wire()}
