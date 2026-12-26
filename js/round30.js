/* bunchofbullshit — round 30 (26 Dec 2026): #/returns Boxing Day RMA Desk, Mini Tapes Ep. 3.6 + Ep. 4 self-unlocks on 4 Jan,
   Conspiracy Board gets the canon pins (the relic, the trench coat, floor 0, the Moon golden sample) + red string to the Tapes.
   Fiction only, localStorage only, no effects, nothing sent anywhere. */
R9_LINKS.push(["#/returns","📦","Boxing Day RMA Desk"]);
const R30_DAY=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
/* ---------- Mini Tapes: Ep 3.6 + Ep 4 (self-unlocks 2027-01-04) ---------- */
if(typeof R27_EPS!=="undefined"){
 const i35=R27_EPS.findIndex(e=>e.n===3.5);
 R27_EPS.splice(i35>=0?i35+1:3,0,{n:3.6,id:null,t:"Bonus: The Returns Desk",d:"26 Dec 2026. Everyone tried to return everything. The Mini tried to return itself.",txt:["[Year 3026. Studio: the cave. The fern has been returned. It came back.]","HOST: The archive says that on 26 December, the ancients stood in long lines to return things.","PROFESSOR: Correct. It was called Boxing Day. They returned the box. They kept the day.","HOST: What did they return?","PROFESSOR: Cables that were charge-only. Golden samples that were merely gold-plated. One prototype returned 'for being too delulu'. The RMA desk approved it. Then it RMA'd the RMA. Cooked.","HOST: And the Mini?","PROFESSOR: The Mini filed an RMA for itself. Reason code: 'still warm, still listening, unsure why'. The desk ruled: 'working as intended'. That is the earliest known aura farm in recorded history.","HOST: No cap?","PROFESSOR: No cap. The receipt is dated three days before it was filed. Scholars call this 'lead-time-maxxing in reverse'. Leon's raccoon was seen in the queue. In the coat. Holding a banana it refused to return.","NEXT: Ep. 4 unlocks itself on 4 January. The pilgrims leave. The Moon gets its first production run."]});
 const e4=R27_EPS.find(e=>e.n===4);
 if(e4&&R30_DAY()>="2027-01-04"){delete e4.soon;e4.d="The pilgrims arrive. The Moon is put on a conveyor. Nobody brought a big enough tray.";e4.txt=["[Year 3026. Studio: the cave. Someone has drawn a Moon on the wall. It is 0.2 mm off.]","HOST: Episode four. The pilgrimage.","PROFESSOR: On 4 January 2027 a small group of pilgrims arrived in the city of parts. They carried hand luggage only. Rizz-light. One of them carried a banana. Declared.","HOST: And the Moon?","PROFESSOR: The Moon was a golden sample. Everyone knew. Nobody said. The pilgrims asked for its first production run. The factory said: 'MOQ?' The Moon said nothing. It was being inspected.","HOST: Did it pass?","PROFESSOR: Dimension C was 0.2 mm off. Nobody said which. So yes. Pass. The stamp believed it.","HOST: And floor 0?","PROFESSOR: They found the stairs. They did not go down. That is a later episode. The Mini was warm the whole week. It was giving 'proud parent'.","NEXT: Ep. 5, Floor 0. (Date unknown. The lead time is a rumour.)"]}
}
/* ---------- Conspiracy Board: canon pins + strings, and links to the Tapes ---------- */
if(typeof R20T!=="undefined"){
 const add=[["relic","🖥️","p","The relic is still warm","The Mac mini is the relic. It is still warm. It is still listening. It is tuned to the Banana Frequency. Source: the Mini Tapes, year 3026.","a small warm aluminium box that is still listening"],
  ["trench","🦝","c","Leon's army = one raccoon","Leon's army of agents is one raccoon in a trench coat with 4,000 inboxes. It signs off 'Best regards'. Every time. (Mini Tapes Ep. 3.)","one raccoon in a trench coat, lead-time-maxxing"],
  ["floor0","⬇️","n","Huaqiangbei floor 0","Huaqiangbei has a floor 1 and a floor -1. Nobody has ever pressed 0. The button is there. It is warm. Like the relic.","floor 0 under Huaqiangbei"],
  ["moongs","🌕","p","The Moon is a golden sample","The Moon is not a planet-adjacent object. It is a golden sample. It has never been mass-produced. The pilgrims leave 4 Jan.","the Moon, a golden sample nobody may touch"],
  ["key","🍌","n","The 10/10 banana is the key","Lee's 10/10 banana is the only key to Moon mass production. It cannot be eaten. It can only be archived. Potassium-maxxed.","a 10/10 banana that is the only key"]];
 add.forEach(a=>{if(!R20E[a[0]]){R20T.push(a);R20E[a[0]]=a}});
 if(typeof R20S0!=="undefined")R20S0.push(["relic","trench"],["trench","chain"],["floor0","hqb"],["moongs","moon"],["moongs","key"],["key","banana"],["relic","floor0"],["moongs","golden"]);
 if(typeof viewConspiracy==="function"){const _vc=viewConspiracy;viewConspiracy=function(){_vc.apply(this,arguments);
  const out=document.getElementById("r20out");if(!out||document.getElementById("r30tape"))return;
  const d=document.createElement("div");d.id="r30tape";d.className="pcard";
  d.innerHTML=`<div class="meta">🎙️ Red string, leaving the board: <a href="#/minitapes">the relic</a> ⟷ <a href="#/minitapes">Ep. 3 (the trench coat)</a> ⟷ <a href="#/returns">the Returns Desk</a> ⟷ <a href="#/lanterns">riddle 7 (the banana)</a>. New pins: 🖥️ 🦝 ⬇️ 🌕 🍌. (Old board? ♻️ Reset to see the new strings.)</div>`;
  out.parentNode.insertBefore(d,out)}}
}
/* ---------- #/returns: Boxing Day RMA Desk ---------- */
const R30_GIFTS=["a USB-C cable (charge only)","a golden sample (gold-plated)","a 3D-printed enclosure that is 0.2 mm off","a prototype (too delulu)","a reel of 0402s, 1 short","a bench PSU that says 'noted'","a sweater with an ESD logo","a PCB with a 5th mounting hole","a banana (do not)","a Gantt chart, framed"];
const R30_CODES=[["NPC","item is an NPC, no side quests"],["COOKED","arrived cooked (reflowed twice)"],["MOGGED","mogged by a cheaper clone"],["DELULU","spec was delulu, item matches spec"],["RATIO","ratio'd by the datasheet"],["NOAURA","zero aura on unboxing"],["LARP","item is larping as a different item"],["GRASS","needs to touch grass, returned for airing"]];
const R30_OUT=[
 ["APPROVED","#166534","Replaced with an identical unit. Same defect. Faster. Lead-time-maxxing."],
 ["DENIED","#7c2d12","The defect is a feature. It's giving 'by design'."],
 ["ESCALATED","#312e81","Sent to the Tolerance Tribunal. Bring a banana for scale.","#/tribunal"],
 ["RECALLED","#b91c1c","Too late: it was already recalled before you bought it.","#/recall"],
 ["REFURBISHED","#92400e","Polished into a golden sample. Do not touch it. Nobody touches it."],
 ["ARCHIVED","#334155","The Mini has archived your return. It is warm about it."],
 ["RETURNED TO SENDER","#7c2d12","The sender is you. Aura +4000. Touch grass."],
 ["PENDING (FLOOR 0)","#1f2937","Your item is being inspected on floor 0. There is no floor 0."]];
function r30Route(k){if(k==="returns"){viewReturns();return true}return false}
function r30Judge(g,c){const q=RNG("r30|"+g.toLowerCase()+"|"+c);const o=R30_OUT[q.int(0,R30_OUT.length-1)];return{g,c,o,rma:"RMA-3026-"+q.int(1000,9999),early:q.int(1,9)}}
function viewReturns(){
 document.title="Boxing Day RMA Desk · bunchofbullshit";
 const log=LS.get("r30_log",[]),led=LS.get("r29_log",[]);
 const called=led.length?`<div class="r24n"><span class="r24tag" style="background:#7c2d12">NOTE</span>The Naughty-or-Nice Defect Ledger called ahead about <b>${esc(led[0])}</b>. The desk is aware.</div>`:"";
 const row=e=>{const r=r30Judge(e.g,e.c);return `<div class="r24n"><span class="r24tag" style="background:${r.o[1]}">${esc(r.o[0])}</span><b>${esc(r.rma)}</b> · ${esc(r.g)} · code <b>${esc(r.c)}</b><br>${esc(r.o[2])}${r.o[3]?` <a href="${r.o[3]}">→</a>`:""}<br><span class="meta">Received ${r.early} day${r.early>1?"s":""} before you filed it.</span></div>`};
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">📦 Boxing Day RMA Desk</h1><div class="meta">26 December: the day you return the box and keep the day. Pick a gift (or type one), pick a reason code, file the RMA. The desk rules on it, deterministically. Stored on this device only. Nothing is sent anywhere. No cap.</div>
 ${called}
 <div class="r24n" style="margin-top:8px"><div class="chips">${R30_GIFTS.map((g,i)=>`<button class="chip r30g" data-i="${i}" type="button">${esc(g)}</button>`).join(" ")}</div>
 <input id="r30i" maxlength="60" class="r25input" placeholder="what are you returning?" style="margin-top:6px">
 <select id="r30c" style="margin-top:6px;max-width:100%">${R30_CODES.map(c=>`<option value="${c[0]}">${c[0]}: ${esc(c[1])}</option>`).join("")}</select>
 <button class="btn" id="r30go" style="margin-top:6px">📮 File RMA</button></div>
 <div id="r30o" aria-live="polite">${log.slice(0,8).map(row).join("")}</div>
 <div class="meta" style="margin-top:8px">Queue today: <b>${RNG("r30q|"+R30_DAY()).int(400,4100)}</b> pilgrims, 1 raccoon (in a coat, holding a banana). · <a href="#/minitapes">🎙️ Mini Tapes Ep. 3.6</a> · <a href="#/naughty">🎅 ledger</a> · <a href="#/tribunal">⚖️ tribunal</a></div></div>`;
 document.querySelectorAll(".r30g").forEach(b=>b.onclick=()=>{$("#r30i").value=R30_GIFTS[+b.dataset.i];$("#r30i").focus()});
 $("#r30go").onclick=()=>{const g=($("#r30i").value||"").trim().slice(0,60);if(!g){toast("Returning nothing. Bold. Denied.");return}
  const c=$("#r30c").value,l=LS.get("r30_log",[]).filter(x=>!(x.g===g&&x.c===c));l.unshift({g,c});LS.set("r30_log",l.slice(0,20));viewReturns()};
}
if(typeof TICKER!=="undefined")TICKER.push("📦 Boxing Day RMA Desk open: return the box, keep the day","RMA approved: identical unit, same defect, faster","Mini Tapes Ep. 3.6: the Mini filed an RMA for itself. 'Working as intended'","New on the board: floor 0, the trench coat, the relic. Red string to the Tapes");
