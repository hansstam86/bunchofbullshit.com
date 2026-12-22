/* bunchofbullshit — round 25 (22 Dec 2026): ADVENT OF DEFECTS. #/advent — 24 doors (open up to today's date), each hides a defect;
   Secret Santa (MOQ 500, ships after Chinese New Year); factory holiday-shutdown countdown; recall notices now in the ticker.
   Fiction only, localStorage only, nothing sent anywhere. "0402 snow" respects Sanity mode (unc_off) + prefers-reduced-motion, has an off button. */
R9_LINKS.push(["#/advent","🎄","Advent of Defects"]);
const R25_GIFT=["a resistor that is 'about' 10k","a screw for the fifth hole (there are four holes)","a golden sample, gold-coloured","a BOM line you didn't write","one (1) left sock of the pick-and-place","a reel with no label and great confidence","a firmware update that updates itself back","a Gerber, mirrored, lovingly","a test fixture that only passes on Thursdays","a moisture card, pink, which is bad","a cable that is USB-C on both ends and neither","a box inside a box inside a quotation","a quick question (27 minutes)","an ECN signed 'as discussed'","a calendar invite titled 'sync?'","one banana, 0.2 mm out of tolerance","a pallet that arrived before it shipped","a spare part for a different product","a sticker that says QC PASS, slightly crooked","the original design intent (missing)","a revision letter nobody has used yet","a 0402, somewhere on the floor","a dongle for your dongle","an apology from the courier, undated"];
const R25_NOTE=["Door hinge out of spec. It opened anyway.","Packed by the night shift. They were very sure.","Counted twice. Two different numbers.","QC says: fine. QC also says: don't ask.","Ships with a datasheet for something else.","Warranty void if looked at directly.","Arrived early. Nobody trusts it.","Contains small parts. And big feelings."];
const R25_SANTA=["500 left-handed screwdrivers","500 identical 'urgent' stickers","500 rubber ducks (pre-debugged)","500 Gerbers of one christmas tree, mirrored","500 moisture cards (all pink)","500 golden samples, varied gold","500 reels of 0 Ω resistors (decorative)","500 USB sticks containing one PDF called final_v7","500 tiny Santa hats for 0603s","500 bananas, conformally coated"];
const R25_CNY=new Date(2027,1,6); /* Chinese New Year 2027: 6 Feb */
function r25Route(k){if(k==="advent"){viewAdvent();return true}return false}
function r25Gift(d){const q=RNG("r25|"+d);return{g:R25_GIFT[(d-1)%R25_GIFT.length],n:R25_NOTE[q.int(0,R25_NOTE.length-1)],qc:q.int(81,99)}}
function viewAdvent(){
 document.title="Advent of Defects · bunchofbullshit";
 const now=new Date(),dec=now.getMonth()===11,day=dec?now.getDate():(now.getMonth()<10?0:25),opened=LS.get("r25_open",[]);
 const daysCNY=Math.max(0,Math.ceil((R25_CNY-now)/864e5));
 const door=d=>{const isOpen=opened.includes(d),can=d<=day;return `<button class="r25d${isOpen?" open":""}${can?"":" locked"}" data-d="${d}" aria-label="Door ${d}${isOpen?", opened":can?"":", locked"}">${isOpen?`<span class="r25g">🎁</span>`:`<span class="r25n">${d===24?"24*":d}</span>`}</button>`};
 const order=[...Array(24)].map((_,i)=>i+1).sort((a,b)=>H("r25o|"+a)-H("r25o|"+b));
 app.innerHTML=`<div class="pcard r25top"><h1 style="margin:0">🎄 Advent of Defects</h1><div class="meta">24 doors. Each one hides a gift from the factory. Doors open on their date (factory time, which is roughly your time). The doors are numbered in the order the parts arrived.</div>
 <div class="r25cny">🏭 Factory holiday shutdown starts in <b>${daysCNY}</b> days (Chinese New Year). Factory reopens: <i>after the Lantern Festival, probably, depending on who comes back.</i></div>
 <div class="r25grid">${order.map(door).join("")}</div><div id="r25out" aria-live="polite"></div>
 <div class="meta" style="margin-top:8px">* Door 24 opens on the 24th, or the 26th, depending on the courier. <button class="btn r25snowbtn" id="r25snow">❄️ 0402 snow: ${LS.get("r25_snow_off",false)?"off":"on"}</button></div></div>
 <div class="pcard"><h2 style="margin:0 0 6px">🎅 Secret Santa (MOQ 500)</h2><div class="meta">Type a name. The factory picks the gift. Minimum order 500. Ships after Chinese New Year. No refunds, one banana.</div>
 <input id="r25in" maxlength="40" placeholder="e.g. the person who wrote 'quick question'" class="r25input"><button class="btn" id="r25go" style="margin-top:8px">🎁 Assign gift</button><div id="r25sout" aria-live="polite"></div></div>`;
 const show=d=>{const g=r25Gift(d);$("#r25out").innerHTML=`<div class="r24n"><span class="r24tag" style="background:#166534">DOOR ${d}</span><b>You got ${esc(g.g)}.</b><br><i>${esc(g.n)}</i> <span class="meta">(QC confidence ${g.qc}%)</span></div>`};
 app.querySelectorAll(".r25d").forEach(b=>b.onclick=()=>{const d=+b.dataset.d;
  if(d>day){const q=RNG("r25l|"+d+"|"+Date.now());toast(["Door "+d+" is locked. Lead time: "+(d-day)+" day(s), or 6 weeks.","Door "+d+": MOQ not met. Open more doors first.","Door "+d+" is held at customs. Customs is also on holiday.","Door "+d+" is in Rev B. You are in Rev A."][q.int(0,3)],3200);return}
  if(!opened.includes(d)){opened.push(d);LS.set("r25_open",opened);b.classList.add("open");b.innerHTML=`<span class="r25g">🎁</span>`;
   if(opened.length===day&&day>=1)setTimeout(()=>toast("All available doors opened. A 25th door has appeared somewhere. (It hasn't.)",3600),900)}
  show(d)});
 $("#r25go").onclick=()=>{const t=($("#r25in").value||"").trim().slice(0,40);if(!t){toast("Secret Santa for nobody. Very secret.");return}
  const q=RNG("r25s|"+t.toLowerCase());$("#r25sout").innerHTML=`<div class="r24n"><span class="r24tag" style="background:#166534">PO #${q.int(10000,99999)}</span>For <b>${esc(t)}</b>: ${esc(R25_SANTA[q.int(0,R25_SANTA.length-1)])}.<br><i>ETA: after Chinese New Year. Tracking number: "soon".</i></div>`;$("#r25in").value=""};
 $("#r25snow").onclick=()=>{const off=!LS.get("r25_snow_off",false);LS.set("r25_snow_off",off);$("#r25snow").textContent="❄️ 0402 snow: "+(off?"off":"on");r25Snow()};
 r25Snow();
}
function r25Snow(){
 const old=document.getElementById("r25flakes");if(old)old.remove();
 if(!location.hash.startsWith("#/advent"))return;
 if(LS.get("unc_off",false)||LS.get("r25_snow_off",false)||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;
 const w=document.createElement("div");w.id="r25flakes";w.setAttribute("aria-hidden","true");
 for(let i=0;i<18;i++){const f=document.createElement("span");f.className="r25f";f.style.left=(i*5.5+Math.random()*4)+"%";f.style.animationDuration=(9+Math.random()*8)+"s";f.style.animationDelay=(-Math.random()*12)+"s";w.appendChild(f)}
 document.body.appendChild(w);
}
window.addEventListener("hashchange",()=>{if(!location.hash.startsWith("#/advent")){const o=document.getElementById("r25flakes");if(o)o.remove()}});
/* recall notices + advent in the ticker (backlog item from round 24) */
if(typeof TICKER!=="undefined"&&typeof R24_ITEM!=="undefined"){for(let i=0;i<4;i++){const q=RNG("r25t|"+todayKey()+"|"+i);TICKER.push("📢 RECALL: "+R24_ITEM[q.int(0,R24_ITEM.length-1)]+" "+R24_DEFECT[q.int(0,R24_DEFECT.length-1)])}}
if(typeof TICKER!=="undefined")TICKER.push("🎄 Advent of Defects: door {n:1-24} found to contain door {n:1-24}","Factory holiday shutdown announced; three suppliers already on holiday since October","Secret Santa MOQ raised to 500; HR says it's 'festive'");
