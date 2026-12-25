/* bunchofbullshit — round 29 (25 Dec 2026): #/lanterns (hardware lantern riddles, 灯谜), #/naughty (Naughty-or-Nice Defect Ledger).
   Fiction only, localStorage only, no effects, nothing sent anywhere. */
R9_LINKS.push(["#/lanterns","🏮","Lantern Riddles (hardware 灯谜)"],["#/naughty","🎅","Naughty-or-Nice Defect Ledger"]);
const R29_RID=[
["I have 4 legs on the drawing and 5 in the box. What am I?","a screw (the BOM said 4)",["screw","bom","extra screw","5th screw"]],
["The more you inspect me, the less I exist. I am aura-positive until 5pm Friday.","the schedule",["schedule","lead time","leadtime","deadline"]],
["I am 0.2 mm off and nobody will say which dimension.","dimension C",["c","dimension c","dim c"]],
["Everyone says 'no cap' about me. I am a capacitor. Which size is my favourite lie?","0402",["0402"]],
["I ship in 7 days. I have shipped in 7 days since March.","the lead time",["lead time","leadtime","moq","quote"]],
["Cooked, yet raw. Golden, yet silent. The Moon is one of me.","a golden sample",["golden sample","golden","sample"]],
["I am yellow, 10/10, and the only key to Moon mass production.","Lee's banana",["banana","the banana","lee's banana","lees banana"]],
["Warm, listening, from the year 3026. Please do not unplug me.","the Mac mini (the relic)",["mac mini","mini","the mini","relic","the relic"]]];
const R29_NN=["sink marks","a flawless first-article report","a missing 0.1 µF","drawings in 3 languages, all different","a label printed upside-down on purpose","'we can do that' with no follow-up","a perfect 8-day sample (shipped on day 31)","a USB-C port that is actually charge-only","a screw rated 'trust me'","a golden sample that is gold-plated, not golden","a PO number written on a banana","a shared spreadsheet with 14 tabs and 1 truth"];
function r29Route(k){if(k==="lanterns"){viewLanterns();return true}if(k==="naughty"){viewNaughty();return true}return false}
function viewLanterns(){
 document.title="Lantern Riddles · bunchofbullshit";
 const solved=LS.get("r29_solved",[]);
 const rows=R29_RID.map((r,i)=>`<div class="r24n"><span class="r24tag" style="background:#b91c1c">${solved.includes(i)?"SOLVED":"RIDDLE "+(i+1)}</span> ${esc(r[0])}<br>${solved.includes(i)?`<b>${esc(r[1])}</b>`:`<input class="r29a" data-i="${i}" placeholder="your answer, no cap" style="max-width:260px"> <button class="r29b" data-i="${i}">guess</button> <span class="meta" id="r29m${i}"></span>`}</div>`).join("");
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">🏮 Lantern Riddles</h1><div class="meta">Lantern Festival (元宵节) is the day the factory pretends the holiday is over. Traditional: you guess riddles hanging on lanterns. Ours are about parts. Progress stays on this device.</div>
 <div class="r24n" style="margin-top:8px"><span class="r24tag" style="background:#166534">SCORE</span><b id="r29n">${solved.length}</b> of ${R29_RID.length}. <span id="r29t" class="meta"></span></div>${rows}
 <div class="meta" style="margin-top:8px"><a href="#/shutdown">🏮 who comes back?</a> · <a href="#/minitapes">🎙️ Mini Tapes</a> · <a href="#/naughty">🎅 ledger</a></div></div>`;
 const t=n=>n===0?"Zero. Delulu, but we respect it.":n<R29_RID.length?"Trending. Touch grass, guess again.":"All lanterns lit. Aura farmed. The Moon nods.";
 $("#r29t").textContent=t(solved.length);
 document.querySelectorAll(".r29b").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,v=document.querySelector(`.r29a[data-i="${i}"]`).value.trim().toLowerCase();
  if(R29_RID[i][2].includes(v)){const s=LS.get("r29_solved",[]);if(!s.includes(i))s.push(i);LS.set("r29_solved",s);viewLanterns()}
  else $("#r29m"+i).textContent=v?"not it. it's giving 'wrong dimension'.":"say something."});
}
function viewNaughty(){
 document.title="Naughty-or-Nice Defect Ledger · bunchofbullshit";
 const day=new Date().toISOString().slice(0,10),log=LS.get("r29_log",[]);
 const judge=n=>{const q=RNG("r29|"+n.toLowerCase());return{n,nice:q.int(0,99)<45,why:R29_NN[q.int(0,R29_NN.length-1)]}};
 const row=r=>`<div class="r24n"><span class="r24tag" style="background:${r.nice?"#166534":"#7c2d12"}">${r.nice?"NICE":"NAUGHTY"}</span><b>${esc(r.n)}</b>: ${r.nice?"passed, despite":"flagged for"} ${esc(r.why)}.</div>`;
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">🎅 Naughty-or-Nice Defect Ledger</h1><div class="meta">Santa keeps a supplier list. It is 1 spreadsheet. Type any name (a supplier, a part, your cousin). The ledger rules on it, deterministically. Stored on this device only. ${esc(day)}.</div>
 <input id="r29i" placeholder="who/what goes on the list?" style="max-width:280px"> <button id="r29g">judge</button><div id="r29o" style="margin-top:8px">${log.slice(0,8).map(n=>row(judge(n))).join("")}</div>
 <div class="meta" style="margin-top:8px"><a href="#/advent">🎄 Advent</a> · <a href="#/lanterns">🏮 lanterns</a> · <a href="#/recall">recall</a></div></div>`;
 $("#r29g").onclick=()=>{const v=$("#r29i").value.trim().slice(0,40);if(!v)return;const l=LS.get("r29_log",[]).filter(x=>x!==v);l.unshift(v);LS.set("r29_log",l.slice(0,20));viewNaughty()};
}
if(typeof TICKER!=="undefined")TICKER.push("🏮 Lantern Riddles live: 8 hardware 灯谜, 0 prizes, full aura","🎅 Naughty-or-Nice Defect Ledger: Santa's supplier list is one spreadsheet","Riddle solved: it is dimension C. We still didn't say which");
