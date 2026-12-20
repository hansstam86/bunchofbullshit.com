/* bunchofbullshit — round 23 (20 Dec 2026): THE TOLERANCE TRIBUNAL. #/tribunal — file a case, get a verdict, appeal (always worse).
   Fiction only, localStorage only, nothing sent anywhere. */
R9_LINKS.push(["#/tribunal","⚖️","Tolerance Tribunal"]);
const R23_JUDGE=["Judge Reel (presiding, laminated)","Judge Gerber (mirrored)","Judge MOQ (minimum 500)","Judge Fifth-Screw","Judge Thursday (it is not Thursday)","Judge Raccoon (clipboard, 3 snacks)"];
const R23_FIND=["The court finds the defendant guilty of being 'about' 0.2 mm.","The court finds that the schedule was always 'next week'. Always.","The court finds the BOM innocent, and the BOM's author suspicious.","The court finds that 'as discussed' was never discussed.","The court finds the golden sample was merely gold-coloured.","The court finds both parties right, and the part wrong.","The court finds that the group chat did it.","The court finds a screw missing and declines to say which.","The court finds the lead time was a feeling.","The court finds the root cause is Thursday, again."];
const R23_SENT=["Sentence: one banana, placed carefully on the desk.","Sentence: re-read the drawing aloud to a raccoon.","Sentence: 40 hours of community service sorting 0402s by vibes.","Sentence: must reply 'noted' to everything until Friday.","Sentence: Rev D, immediately, then Rev C.","Sentence: sit with the pick-and-place until it forgives you.","Sentence: suspended, pending a meeting that is itself suspended.","Sentence: the defendant must say 'quick question' exactly once, and mean it."];
const R23_APPEAL=["Appeal DENIED. Also the court has reopened your original case on a new floor.","Appeal GRANTED, and the verdict is now in a different language. The same one.","Appeal heard by the same judge, wearing a different laminate. DENIED.","Appeal ACCEPTED. The sentence is now a different banana.","Appeal lost in transit. Courier says 'delivered'. Court says 'where'.","Appeal upheld by the Tolerance Council. Nobody voted. It's unanimous."];
function r23Route(k){if(k==="tribunal"){viewTribunal();return true}return false}
function viewTribunal(){
 document.title="Tolerance Tribunal · bunchofbullshit";
 const hist=LS.get("r23_cases",[]);
 const hl=()=>hist.length?`<ul class="r22list r23hist">${hist.slice(-6).reverse().map(h=>`<li><b>Case #${h.n}</b> — ${esc(h.t)} <i>→ ${esc(h.v)}</i></li>`).join("")}</ul>`:`<div class="meta">No cases yet. The court is bored. The raccoon is asleep.</div>`;
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">⚖️ The Tolerance Tribunal</h1><div class="meta">Something went wrong at work? Describe it in one line. The court will rule. Nothing is sent anywhere — the court has no memory, only a stamp.</div>
 <div class="r23form" style="margin-top:10px"><textarea id="r23t" maxlength="200" placeholder="e.g. Supplier said 'two weeks' and meant 'some weeks'"></textarea><button class="btn" id="r23go" style="margin-top:8px">⚖️ File case</button></div><div id="r23out" aria-live="polite"></div></div>
 <div class="pcard"><h2 style="margin:0 0 4px">🗂️ Your recent cases</h2><div id="r23hist">${hl()}</div></div>`;
 let cur=null,ap=0;
 $("#r23go").onclick=()=>{
  const t=($("#r23t").value||"").trim().slice(0,200);if(!t){toast("The court cannot rule on nothing. It has tried.");return}
  const q=RNG("r23|"+t+"|"+todayKey()),n=q.int(1000,9999);
  cur={n,t,j:R23_JUDGE[q.int(0,R23_JUDGE.length-1)],f:R23_FIND[q.int(0,R23_FIND.length-1)],s:R23_SENT[q.int(0,R23_SENT.length-1)]};ap=0;
  hist.push({n,t:t.slice(0,60),v:cur.s.replace("Sentence: ","")});LS.set("r23_cases",hist.slice(-20));
  $("#r23out").innerHTML=`<div class="r23v"><h3>Case #${n} — Verdict</h3><div>Presiding: ${esc(cur.j)}</div><p>${esc(cur.f)}</p><p><b>${esc(cur.s)}</b></p><span class="r23stamp">AS DISCUSSED</span><div style="margin-top:10px"><button class="btn" id="r23ap">📨 Appeal</button></div><div id="r23ao"></div></div>`;
  $("#r23hist").innerHTML=hl();
  $("#r23ap").onclick=()=>{ap++;const r=RNG("r23a|"+cur.n+"|"+ap);$("#r23ao").innerHTML=`<p class="r22out">Appeal #${ap}: ${esc(R23_APPEAL[r.int(0,R23_APPEAL.length-1)])}</p>`;if(ap===3)toast("Three appeals. The court is now appealing to you.")};
 };
}
