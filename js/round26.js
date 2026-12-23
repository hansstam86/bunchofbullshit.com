/* bunchofbullshit — round 26 (23 Dec 2026): door 25 (appears 25 Dec), post-Christmas Inventory Count of opened gifts, #/shutdown "who comes back" lottery.
   Fiction only, localStorage only, no effects, nothing sent anywhere. */
R9_LINKS.push(["#/shutdown","🏮","Factory Shutdown: who comes back?"]);
const R26_BACK=["the line leader, with a new haircut and the same opinions","nobody from QC (QC is 'in spirit')","the guy who knew where the jig is, in a different province","the pick-and-place, but it won't say how its holiday was","your account manager, now responsible for 'a different region'","the whole night shift, plus a cousin nobody has met","the forklift. Not the driver. Just the forklift.","half the team and all of the rumours","everyone, 9 days late, in great spirits, asking about the order","a new supervisor who has read none of the notes","the cat that lives in Hall 2. Starts Monday.","the one person with the key to the one cabinet"];
const R26_STATUS=["BACK (probably)","BACK (late)","UNCLEAR","BACK, DIFFERENT","'next week'","ON A TRAIN (reportedly)"];
function r26Route(k){if(k==="shutdown"){viewShutdown();return true}return false}
function viewShutdown(){
 document.title="Factory Shutdown · bunchofbullshit";
 const cny=(typeof R25_CNY!=="undefined")?R25_CNY:new Date(2027,1,6),days=Math.max(0,Math.ceil((cny-new Date())/864e5));
 const names=LS.get("r26_names",[]);
 const roll=n=>{const q=RNG("r26|"+n.toLowerCase());const k=q.int(0,99);return{n,back:R26_BACK[q.int(0,R26_BACK.length-1)],st:R26_STATUS[q.int(0,R26_STATUS.length-1)],odds:k}};
 const row=r=>`<div class="r24n"><span class="r24tag" style="background:#7c2d12">${esc(r.st)}</span><b>${esc(r.n)}</b>: ${esc(r.back)}. <span class="meta">(return odds ${r.odds}%, the factory says 100%)</span></div>`;
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">🏮 Factory Shutdown</h1><div class="meta">Chinese New Year 2027 starts in <b>${days}</b> days. The factory closes. The lottery decides who comes back. Add a name (a person, a part, a supplier, a hope).</div>
 <input id="r26in" maxlength="40" class="r25input" placeholder="e.g. my 12-week lead time"><button class="btn" id="r26go" style="margin-top:8px">🎟️ Draw</button><div id="r26out" aria-live="polite">${names.map(n=>row(roll(n))).join("")}</div>
 <div class="meta" style="margin-top:8px"><button class="btn" id="r26clr">Clear list</button> Results are the same every time you ask. Reality is not.</div></div>`;
 $("#r26go").onclick=()=>{const t=($("#r26in").value||"").trim().slice(0,40);if(!t){toast("Nobody to draw. Same as the factory in February.");return}
  if(!names.includes(t)){names.unshift(t);names.length=Math.min(names.length,12);LS.set("r26_names",names)}
  $("#r26out").innerHTML=names.map(n=>row(roll(n))).join("");$("#r26in").value=""};
 $("#r26clr").onclick=()=>{LS.set("r26_names",[]);$("#r26out").innerHTML=""};
}
/* door 25 + inventory count, appended under the advent page */
if(typeof viewAdvent==="function"){
 const _va=viewAdvent;
 viewAdvent=function(){_va();
  const now=new Date(),after=(now.getMonth()===11&&now.getDate()>=25)||now.getMonth()<2&&now.getFullYear()>=2027;
  if(!after||!app.querySelector(".r25top"))return;
  const opened=LS.get("r25_open",[]).slice().sort((a,b)=>a-b),got=LS.get("r26_d25",false);
  const box=document.createElement("div");box.className="pcard";
  const inv=opened.map(d=>esc(r25Gift(d).g)).join("; ");
  box.innerHTML=`<h2 style="margin:0 0 6px">📦 Door 25 &amp; Inventory Count</h2><div class="meta">The 25th door was not in the plan. It is here anyway.</div>
  <button class="btn" id="r26d25" style="margin-top:6px">${got?"🎁 Door 25 (opened)":"🚪 Open door 25"}</button><div id="r26o" aria-live="polite">${got?`<div class="r24n"><span class="r24tag" style="background:#166534">DOOR 25</span><b>You got one (1) extra door.</b><br><i>Packed inside door 24. Counted as part of door 24 on paper.</i></div>`:""}</div>
  <div class="r24n" style="margin-top:10px"><span class="r24tag" style="background:#1e3a8a">INVENTORY</span>Opened: <b>${opened.length}</b> of 24 doors. System count: <b>${opened.length+(opened.length%2?1:-1)>=0?opened.length+(opened.length%2?1:-1):0}</b>.<br>${inv?`<span class="meta">${inv}.</span>`:`<span class="meta">Nothing opened. Nothing to count. Count: 1.</span>`}</div>
  <div class="meta" style="margin-top:8px">Next: <a href="#/shutdown">who comes back after Chinese New Year? →</a></div>`;
  app.appendChild(box);
  $("#r26d25").onclick=()=>{LS.set("r26_d25",true);$("#r26d25").textContent="🎁 Door 25 (opened)";$("#r26o").innerHTML=`<div class="r24n"><span class="r24tag" style="background:#166534">DOOR 25</span><b>You got one (1) extra door.</b><br><i>Packed inside door 24. Counted as part of door 24 on paper.</i></div>`};
 };
}
if(typeof TICKER!=="undefined")TICKER.push("🏮 Shutdown lottery: {n:20-90}% of the team 'definitely' returning","Door 25 opened; contents counted as door 24","Inventory count: system says one more, shelf says one fewer");
