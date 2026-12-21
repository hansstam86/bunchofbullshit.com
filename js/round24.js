/* bunchofbullshit — round 24 (21 Dec 2026): THE GREAT RECALL. #/recall — fictional recall notices, file your own, chaos index feeds on your tribunal cases.
   Fiction only, localStorage only, nothing sent anywhere. */
R9_LINKS.push(["#/recall","📢","The Great Recall"]);
const R24_ITEM=["the 'Quick Question' (rev B)","the fifth mounting hole","every third 0402","the Golden Sample (gold-coloured)","a pallet of unclear origin","the 'final_final_v3' firmware","the grey elevator button","the laminator","the Tolerance Council's minutes","the word 'urgent'","a banana (unripe, 0.2 mm)","the canteen's 'usual'"];
const R24_DEFECT=["may arrive before it was ordered","has been 'about' the right size","contains 4% more Thursday than labelled","is quietly changing revision overnight","works on the bench and nowhere else","smells faintly of reflow and regret","has developed opinions","was never discussed, as discussed","can be found in the wrong place, reliably","is technically correct, which is worse"];
const R24_ACTION=["Return it to sender. Sender has moved floors.","Do not use. Do not stop using. Wait for the raccoons.","Replace with a slightly different one. No refund, one banana.","Stop reading this notice. (Too late.)","Place it gently on the desk and walk away backwards.","Contact the Tolerance Council. They will say 'noted'."];
function r24Route(k){if(k==="recall"){viewRecall();return true}return false}
function viewRecall(){
 document.title="The Great Recall · bunchofbullshit";
 const mine=LS.get("r24_recalls",[]),cases=(LS.get("r23_cases",[])||[]).length;
 const mk=(r,id)=>`<div class="r24n"><span class="r24tag">RECALL #${id}</span><b>${esc(r.i)}</b> ${esc(r.d)}.<br><i>${esc(r.a)}</i></div>`;
 const daily=[0,1,2,3,4].map(i=>{const q=RNG("r24d|"+todayKey()+"|"+i);return mk({i:R24_ITEM[q.int(0,R24_ITEM.length-1)],d:R24_DEFECT[q.int(0,R24_DEFECT.length-1)],a:R24_ACTION[q.int(0,R24_ACTION.length-1)]},q.int(100,999))}).join("");
 const lvl=Math.min(100,62+cases*7+mine.length*5);
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">📢 The Great Recall</h1><div class="meta">Everything is being recalled. Today's notices are below. No one is in charge of this department. It is staffed by a clipboard.</div>
 <div class="r24meter" role="img" aria-label="Chaos feed ${lvl} percent"><div style="width:${lvl}%"></div></div><div class="meta">Your personal chaos contribution: ${lvl}% (${cases} tribunal case${cases===1?"":"s"}, ${mine.length} recall${mine.length===1?"":"s"} filed — each raises it. Max 100. It does not help.)</div></div>
 <div class="pcard"><h2 style="margin:0 0 6px">📋 Today's notices</h2>${daily}</div>
 <div class="pcard"><h2 style="margin:0 0 6px">🖊️ File a recall</h2><div class="meta">Name the thing. The department will find the defect.</div><input id="r24in" maxlength="60" placeholder="e.g. my 3 pm meeting" style="width:100%;box-sizing:border-box;padding:8px;border:2px solid #111;border-radius:8px;font:inherit"><button class="btn" id="r24go" style="margin-top:8px">📢 Recall it</button><div id="r24out" aria-live="polite"></div>
 <ul class="r22list" id="r24my">${mine.slice(-5).reverse().map(r=>`<li>${esc(r.i)} — ${esc(r.d)}</li>`).join("")}</ul></div>`;
 $("#r24go").onclick=()=>{const t=($("#r24in").value||"").trim().slice(0,60);if(!t){toast("Nothing to recall. Suspicious.");return}
  const q=RNG("r24|"+t+"|"+Date.now()),r={i:t,d:R24_DEFECT[q.int(0,R24_DEFECT.length-1)],a:R24_ACTION[q.int(0,R24_ACTION.length-1)]};
  mine.push(r);LS.set("r24_recalls",mine.slice(-20));$("#r24out").innerHTML=mk(r,q.int(1000,9999));$("#r24in").value="";if(mine.length===5)toast("Five recalls. The department has recalled itself.");};
}
