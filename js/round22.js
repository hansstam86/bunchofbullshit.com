/* bunchofbullshit — round 22: MAXIMUM CHAOS (18 Dec 2026). #/chaos = Chaos Index, daily Decree, Big Red Button incident generator.
   Fiction only. No real people/companies. Decree banner respects Sanity mode (unc_off) and is dismissable per day. */
R9_LINKS.push(["#/chaos","🌪️","Chaos Index & Decree"]);
const R22_DECREES=["Today every lead time is +2 weeks. Nobody was told which 2 weeks.","Today all tolerances are ±'about'.","Today the raccoons have taken over QA. Pass rate: 100%. Findings: 0. Snacks: missing.","Today the BOM is read aloud, in order, by Genry. Slowly.","Today every 'quick call' is exactly 47 minutes. By decree.","Today MOQ stands for Maybe Order Quantity.","Today the grey elevator button works. We do not recommend pressing it.","Today all Gerbers are mirrored. Do not check which side you are on.","Today bananas count as a unit of measure. 1 banana = 1 mild concern.","Today the magic smoke is on a day off. Please do not provoke it.","Today every ECN is approved retroactively and also never.","Today 'as discussed' is legally binding in r/bunchofbullshit.","Today the factory is in a good mood. Please keep this confidential.","Today all samples are golden. Tomorrow we will see.","Today the 8th floor has 8 floors. The 7th is upset.","Today every Friday is Thursday. Thursday has filed a complaint.","Today the pick-and-place is placing opinions.","Today a screw is missing. We will not say which one. It is always the fifth.","Today yield is 99.9%. (We have redefined 'yield'.)","Today the Tolerance Council meets in the group chat. Minutes: 'as discussed'.","Today every reply is 'noted'. Noted.","Today the canteen serves 'the usual'. Everyone has the usual.","Today firmware v1.0.3 is final. Also v1.0.3-final. Also v1.0.3-final-final2.","Today every resistor is 10k. This is not a drill. It is a rumour.","Today Boss Wang gives a discount of exactly the amount you were going to say.","Today the laminator has opinions about your hair.","Today all 'urgent' tickets are urgent in alphabetical order.","Today the reflow oven profile is 'vibes'.","Today the fifth mounting hole has been found. It was in the wrong place.","Today every prototype works on the bench and nowhere else. Standard Thursday."];
const R22_WHO=["a sleep-deprived forklift","Genry's parrot","the Tolerance Council","a rogue reel label","an unlabelled tray","Solder-Spider","a very confident intern","the 7th floor","a pallet of unclear origin","a raccoon with a clipboard","the group chat","a firmware update nobody wrote"];
const R22_DID=["approved the wrong revision","renamed every part number to 'banana'","ordered 40,000 of the 0402s","moved the line two metres to the left","re-labelled all fire exits 'MOQ'","sent a 'quick question' to everyone since 2019","started a new Rev D, already past Rev F","declared the BOM a living document","replaced the golden sample with a pretty good sample","scheduled the DFM review for 'tomorrow, in the past'","swapped left and right on the drawings","discovered a 3rd shift that nobody hired"];
const R22_RES=["The raccoons have opened an investigation. It has snacks.","Genry has been asked to look at it. He is looking at a different thing.","Chaos level raised. Nobody can say from what.","The incident has been closed as 'as discussed'.","A committee was formed. The committee is the pallet.","Corrective action: one banana, placed carefully.","Root cause: Thursday.","The ticket is escalated to Rogue → Rogue → Rogue.","Result: it works now. Nobody touches it. Nobody breathes.","Workaround: unplug it, and leave. Quietly."];
const r22day=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)};
const r22decree=n=>R22_DECREES[((n%R22_DECREES.length)+R22_DECREES.length)%R22_DECREES.length];
function r22Route(k){if(k==="chaos"){viewChaos();return true}return false}
function viewChaos(){
 document.title="Chaos Index · bunchofbullshit";
 const r=RNG("chaos|"+todayKey()),lvl=Math.round(62+r.int(0,38)),n=r22day();
 const unit=["bananas","raccoons","MOQs","unexplained screws","Genrys"][r.int(0,4)];
 const days=[0,1,2,3,4,5,6].map(i=>{const dn=n-i;const rr=RNG("chaos|d"+dn);return `<li><b>${i?`${i} day${i>1?"s":""} ago`:"Today"}</b> — chaos ${58+rr.int(0,42)}%. ${esc(r22decree(dn))}</li>`}).join("");
 app.innerHTML=`<div class="pcard r22hero"><h1 style="margin:0">🌪️ The Chaos Index</h1><div class="r22gauge" role="img" aria-label="Chaos level ${lvl} percent"><div class="r22fill" style="width:${lvl}%"></div><span>${lvl}%</span></div>
 <div class="meta">Today's chaos is measured in ${unit}. The goal is 100%. Management believes 100% is a rumour. Management is not here.</div></div>
 <div class="pcard"><h2 style="margin:0 0 4px">📜 Decree of the day</h2><div class="r22decree">${esc(r22decree(n))}</div><div class="meta">Signed: the Tolerance Council, as discussed.</div></div>
 <div class="pcard r22btn"><h2 style="margin:0 0 6px">🔴 The Big Red Button</h2><div class="meta">Press it to generate a fresh incident. It does nothing real, and that is the incident.</div><button class="btn" id="r22b" style="margin-top:8px">🔴 PRESS</button><div id="r22o" class="r22out" aria-live="polite"></div></div>
 <div class="pcard"><h2 style="margin:0 0 4px">🗓️ Last 7 decrees</h2><ul class="r22list">${days}</ul></div>`;
 let c=0;$("#r22b").onclick=()=>{c++;const q=RNG("r22|"+Date.now()+"|"+c);const t=`INCIDENT #${q.int(1000,9999)}: ${R22_WHO[q.int(0,R22_WHO.length-1)]} ${R22_DID[q.int(0,R22_DID.length-1)]}. ${R22_RES[q.int(0,R22_RES.length-1)]}`;$("#r22o").textContent=t;if(c===5)toast("Five incidents. The raccoons are concerned.")};
}
addEventListener("load",()=>{
 try{
  if(LS.get("unc_off",false))return;
  const k="r22_dismiss",td=todayKey();if(LS.get(k,"")===td||document.getElementById("r22bn"))return;
  const d=document.createElement("div");d.id="r22bn";d.className="r22bn";
  d.innerHTML=`<a href="#/chaos">🌪️ <b>DECREE OF THE DAY:</b> ${esc(r22decree(r22day()))} <u>Chaos Index →</u></a><button aria-label="Dismiss decree" title="Dismiss">✕</button>`;
  d.querySelector("button").onclick=()=>{LS.set(k,td);d.remove()};
  const h=document.querySelector("header")||document.body;h.parentNode.insertBefore(d,h.nextSibling);
 }catch(e){}
});
