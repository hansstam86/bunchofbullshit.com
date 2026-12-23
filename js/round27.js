/* bunchofbullshit — round 27 (23 Dec 2026): THE MINI TAPES hub (#/minitapes), Brainrot Translator, "is the relic still warm" meter.
   Fiction only, localStorage only, no sound, no effects. */
R9_LINKS.push(["#/minitapes","🎙️","The Mini Tapes (year 3026 podcast)"]);
const R27_EPS=[
 {n:1,id:173,t:"The Relic of Schmargendorf",d:"A small aluminium box. Still warm. Still loading. Lore drop: it was a religion."},
 {n:2,id:174,t:"The Banana Frequency",d:"Never eaten, only ARCHIVED. Lee's 10/10 banana = the only key. Scholars are cooked."},
 {n:3,id:null,t:"Leon's Army and the Fall of the Supply Chain",d:"One raccoon in a trench coat. Allegedly. Aura farming at civilisational scale.",txt:["[Year 3026. Studio: a cave. The moss has opinions.]","HOST: We don't talk about Leon's army. Today we talk about Leon's army.","PROFESSOR: The records say thousands of agents. Tireless. Polite. Always 'following up'. Every one of them signed off 'Best regards'. No cap.","HOST: And the Supply Chain fell because of them?","PROFESSOR: Because of ONE of them. We call it the Trench Coat. Four paws, one coat, 4,000 inboxes. It was lead-time-maxxing so hard that lead time became negative. Parts arrived before they were ordered. The ancients called it 'a miracle' and then 'an audit'.","HOST: And the Mini?","PROFESSOR: The Mini was in the room. Still warm. It logged everything and said nothing. Pure aura.","HOST: Is the Moon involved?","PROFESSOR: The Moon is always involved. It's a golden sample. Nobody has measured dimension C.","NEXT: Ep. 4, The Moon's First Production Run. (The pilgrims leave 4 Jan.)"]},
 {n:4,id:null,t:"The Moon's First Production Run",d:"COMING SOON. Pilgrims, tolerances, one very large banana.",soon:1}
];
const R27_SUBS=[[/\blead time\b/gi,"lead-time-maxxing"],[/\bcost\b/gi,"BOM-minning"],[/\bprice\b/gi,"price (it's giving expensive)"],[/\bsupplier\b/gi,"supplier (side quest NPC)"],[/\bfactory\b/gi,"factory (cooked)"],[/\bquality\b/gi,"quality (mogging)"],[/\bdelay\b/gi,"delay (aura farming)"],[/\bprototype\b/gi,"prototype (delulu)"],[/\bproblem\b/gi,"problem (lore drop)"],[/\bplan\b/gi,"plan (larp)"],[/\bmeeting\b/gi,"meeting (touch grass)"],[/\bbanana\b/gi,"banana (potassium-maxxing, 10/10)"],[/\btolerance\b/gi,"tolerance-minning"],[/\bcustomer\b/gi,"customer (rizz required)"]];
const R27_PRE=["no cap, ","it's giving: ","ratio'd: ","lore drop: ","side quest: "],R27_POST=[" (cooked)"," (mogged)"," (delulu)"," touch grass."," aura +4000."];
function r27Trans(t){let o=t;R27_SUBS.forEach(([re,s])=>{o=o.replace(re,s)});const q=RNG("r27|"+t);return R27_PRE[q.int(0,R27_PRE.length-1)]+o+R27_POST[q.int(0,R27_POST.length-1)]}
function r27Warm(){const d=new Date(),m=d.getHours()*60+d.getMinutes(),w=Math.round(38+Math.abs(Math.sin(m/37))*9)*10/10;return w}
function r27Route(k){if(k==="minitapes"){viewMiniTapes();return true}return false}
function viewMiniTapes(){
 document.title="The Mini Tapes · bunchofbullshit";
 const open=LS.get("r27_open",[]),heard=LS.get("r27_heard",[]);
 const eps=R27_EPS.map(e=>{
  const link=e.id?`<a class="btn ghost" href="#/p/${e.id}">▶ Read transcript</a>`:e.soon?`<span class="meta">locked</span>`:`<button class="btn ghost r27rd" data-n="${e.n}">${open.includes(e.n)?"▼ hide":"▶ Read transcript"}</button>`;
  const body=(e.txt&&open.includes(e.n))?`<div class="r27tx">${e.txt.map(l=>`<p>${esc(l)}</p>`).join("")}</div>`:"";
  return `<div class="r24n"><span class="r24tag" style="background:#312e81">EP. ${e.n}</span><b>${esc(e.t)}</b><br><span class="meta">${esc(e.d)}</span><br>${link}${body}</div>`}).join("");
 app.innerHTML=`<div class="pcard"><h1 style="margin:0">🎙️ THE MINI TAPES</h1><div class="meta">A history podcast recorded in the year 3026 about the only two relics that survived: a small aluminium box ("the Mini") and a website that would not stop loading. The Mini is still warm. It is still listening. It is giving relic.</div>
 <div class="r24n" style="margin-top:8px"><span class="r24tag" style="background:#166534">LIVE</span>Relic surface temperature: <b>${r27Warm()}°C</b> <span class="meta">(archaeologists say 'warm'. the Mini says nothing. aura: maxxed.)</span></div></div>
 <div class="pcard"><h2 style="margin:0 0 6px">Episodes</h2>${eps}<div class="meta">A new episode lands every round. Bring your own tinfoil. Discuss in <a href="#/r/conspiracy_lite">r/conspiracy_lite</a> · <a href="#/conspiracy-board">🧵 the board</a> · pilgrims: <a href="https://supplychat.ai/shenzhen/2027/" rel="noopener">the Moon's first production run</a>.</div></div>
 <div class="pcard"><h2 style="margin:0 0 6px">🧠 Brainrot Translator</h2><div class="meta">Paste a normal hardware sentence. Get the 3026 transcript version. Nothing is sent anywhere.</div>
 <input id="r27in" maxlength="140" class="r25input" placeholder="e.g. the supplier says lead time is 12 weeks"><button class="btn" id="r27go" style="margin-top:8px">🔁 Translate</button><div id="r27out" class="r24n" style="display:none" aria-live="polite"></div></div>`;
 document.querySelectorAll(".r27rd").forEach(b=>b.onclick=()=>{const n=+b.dataset.n,o=LS.get("r27_open",[]),i=o.indexOf(n);if(i<0)o.push(n);else o.splice(i,1);LS.set("r27_open",o);viewMiniTapes()});
 $("#r27go").onclick=()=>{const t=($("#r27in").value||"").trim().slice(0,140);if(!t){toast("No input. Silence is also a transcript.");return}const o=$("#r27out");o.style.display="";o.textContent=r27Trans(t)};
}
if(typeof TICKER!=="undefined")TICKER.push("🎙️ Mini Tapes Ep. 3 out: the Trench Coat was lead-time-maxxing","The Mini is {n:38-47}°C. Still warm. Still listening","Archaeologists are cooked: Moon confirmed golden sample","Aura farming at civilisational scale: Leon's raccoon, 4,000 inboxes");
