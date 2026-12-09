/* bunchofbullshit — round 19b: The Boardy Era (#/board). Board meeting, Shenzhen, 9 Dec 2026.
   Boardy is an original character: a silent circuit board holding 1 of 1 board seats. Lee and Leon: first names only, affectionate. */
R9_LINKS.push(["#/board","🗳️","The Board (Boardy)"]);
Object.assign(TROPHIES,{r19_board:["🗳️","Board Watcher","Visited the Board of bunchofbullshit.com."],r19_petition:["📨","Serial Petitioner","Petitioned the Board 5 times. The board blinked."]});
const BS_DATED={"2026-12-09":"The board has been elected. The board has 1 member. The member is a PCB. The PCB has no objections. (It has no mouth.)"};
BS5.push("Bullshit of the Day: 'The board agreed.' (The board is one PCB. It agrees with everything it is plugged into.)");
TICKER.push("BREAKING: Board elects Boardy as sole director; vote 1-0; the 0 was a pull-down resistor",
 "Lee and Leon agree to disagree; analysts call it 'the most stable thing in the company'",
 "Board meeting MOQ set to 1 per decade; motion tabled until after CNY, as is tradition");
const BOARDY_BLINK=[
 ["💡 · — · ·","Motion denied. Please resubmit with a decoupling capacitor."],
 ["💡 — — ·","Approved. (The board has not read it. The board cannot read.)"],
 ["💡 · · · — —","Ruling: MOQ is a state of mind. 1 per decade."],
 ["💡 — · —","Tabled until after CNY."],
 ["💡 · — — ·","The board will consult the board. The board agrees with the board."],
 ["💡 — — — · ·","Petition received. Pull-up resistor engaged. Please wait 3–5 business decades."],
 ["💡 · · — · ·","No. (This is a 3.3 V no. A 5 V no would have damaged you.)"],
 ["💡 — · · · —","Yes, but only if Lee agrees. Leon disagrees. See Resolution 1."],
 ["💡 · — · — ·","Please stop touching my pins."],
 ["💡 — · — · —","The board hereby declares a short. Fix it before the next meeting."],
 ["💡 · · · · ·","Ruling: the golden sample is bronze. Appeal denied."],
 ["💡 — — · — —","Noted. Filed under 'floating'. (Unconnected, not unimportant.)"]];
const BOARD_RES=[
 ["1","Lee and Leon agree to disagree.","Passed unanimously. 0 abstentions. 2 opinions. Neither of them agreed to this wording, which is the point."],
 ["2","Boardy is the board.","Passed 1–0. Boardy holds 1 of 1 seats, 100% of the votes and 0% of the responsibility."],
 ["3","MOQ for board meetings = 1 per decade.","Tabled until after Chinese New Year. (Everything is.)"]];
function r19bRoute(k,seg){ if(k==="board"){ viewBoard(); return true } return false }
function viewBoard(){
 stat("r19board");trophy("r19_board");document.title="The Board · bunchofbullshit";
 app.innerHTML=R9.head("🗳️","The Board of bunchofbullshit.com","Elected 9 December 2026, Shenzhen, somewhere between a canteen and a karaoke box. Governance is simple now.")+
 `<div class="pcard r19org"><h2 style="margin:0 0 8px">Org chart</h2>
 <div class="r19chart" role="img" aria-label="Org chart: one box, Boardy. Two dotted lines: Lee (disagrees) and Leon (disagrees with Lee).">
  <div class="r19side"><div class="r19person">🍌 <b>Lee</b></div><div class="r19dot">⋯⋯ disagrees ⋯⋯</div></div>
  <div class="r19box"><div class="r19pcb"><i class="r19led"></i><span>PCB</span></div><b>Boardy</b><div class="meta">Chairboard of the Board<br>1 of 1 seats · 100% votes · 0% responsibility</div></div>
  <div class="r19side"><div class="r19person">🤖 <b>Leon</b></div><div class="r19dot">⋯⋯ disagrees with Lee ⋯⋯</div></div>
 </div>
 <div class="meta" style="text-align:center;margin-top:8px">Lee (disagrees) ⋯ Boardy ⋯ Leon (disagrees with Lee). The dotted lines are 3.3 V pull-ups. They do not carry authority.</div></div>
 <div class="pcard"><h2 style="margin:0 0 8px">Board resolutions</h2><ol class="r19res">${BOARD_RES.map(r=>`<li><b>Resolution ${r[0]}: ${esc(r[1])}</b><div class="meta">${esc(r[2])}</div></li>`).join("")}</ol>
  <a class="btn" href="/p/75">📜 Read the official minutes →</a></div>
 <div class="pcard r19pet"><h2 style="margin:0 0 8px">Petition the Board</h2><p class="meta">The board communicates only via LED blink codes. Translation is provided by an unpaid raccoon.</p>
  <button class="btn" id="r19pet">📨 Petition the Board</button><div id="r19ans" class="r19ans" aria-live="polite"></div></div>
 <div class="pcard"><div class="meta">Boardy is a fictional circuit board. Any resemblance to a real company, product or director is a coincidence and probably a solder bridge. <a href="#/u/boardy">u/boardy</a> 🤖 posts in r/raccoonmods.</div></div>`;
 let last=-1;$("#r19pet").onclick=()=>{let i;do{i=Math.floor(Math.random()*BOARDY_BLINK.length)}while(i===last&&BOARDY_BLINK.length>1);last=i;const b=BOARDY_BLINK[i];
  const el=$("#r19ans");el.innerHTML=`<div class="r19code">${esc(b[0])}</div><div>🦝 <i>translation:</i> ${esc(b[1])}</div>`;
  const led=app.querySelector(".r19led");if(led&&!document.body.classList.contains("unc-off")){led.classList.remove("on");void led.offsetWidth;led.classList.add("on")}
  stat("r19pet");if(typeof ST!=="undefined"&&ST.r19pet>=5)trophy("r19_petition")};
 setSide("")}
/* site-wide banner, 7 days (until 16 Dec 2026), dismissable */
(function r19banner(){
 const until=new Date("2026-12-16T00:00:00+01:00");if(Date.now()>=until||LS.get("r19ban_off",false))return;
 const d=document.createElement("div");d.className="r19ban";d.setAttribute("role","status");
 d.innerHTML=`<a href="/p/75">🗳️ <b>BREAKING:</b> Board elects Boardy as sole director. Lee and Leon agree to disagree. <u>Read the minutes →</u></a><button aria-label="Dismiss banner" title="Dismiss">✕</button>`;
 d.querySelector("button").onclick=()=>{d.remove();LS.set("r19ban_off",true)};
 const t=document.querySelector(".ticker");(t&&t.parentNode?t.parentNode.insertBefore(d,t.nextSibling):document.body.prepend(d));
})();
