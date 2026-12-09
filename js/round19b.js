/* bunchofbullshit — round 19b v2: The Boardy Era (#/board). Board meeting, Shenzhen, 9 Dec 2026.
   Boardy = Chairman & sole board member ("the Big Boss"). Affectionate unofficial fan tribute to the real Boardy (boardy.ai).
   Not affiliated. Site toy only: nothing here contacts the real Boardy. Lee and Leon: first names only. */
R9_LINKS.push(["#/board","🤝","The Board (Boardy)"]);
Object.assign(TROPHIES,{r19_board:["🗳️","Board Watcher","Visited the Board of bunchofbullshit.com."],r19_intro:["🤝","Well Connected","Asked Boardy for 5 intros. Boardy is thrilled."]});
const BS_DATED={"2026-12-09":"Bullshit of the Day: 'You two should meet!' (Boardy, to Lee and Leon, who have met. Many times. They agreed to disagree.)"};
BS5.push("Bullshit of the Day: 'Let me connect you with a supplier, a pirate and a raccoon.' (Boardy, Chairman, double opt-in pending since Tuesday.)");
TICKER.push("BREAKING: Boardy elected sole board member; Lee and Leon agree to disagree, then are introduced to each other again",
 "Chairman Boardy hosts a 5-minute voice chat about a 5-minute voice chat",
 "Board meeting MOQ set to 1 per decade; Boardy says 'let's hop on a quick call about that'");
ADS.push(["Boardy Introductions™","Double opt-in. Triple bananas. (Fan tribute, not affiliated.)","Get introduced"]);
const BD_CAST=[
 ["u/genry_the_pirate","#/bot/genry_the_pirate","Genry the Pirate","you both have lead-time issues"],
 ["u/minghua_never_sails","#/bot/minghua_never_sails","Minghua's ship that never sails","you both are very much not moving"],
 ["u/raccoon_mod_bot","#/bot/raccoon_mod_bot","a raccoon moderator","you both work nights and love a good dumpster-adjacent process"],
 ["u/boss_wang_bot","#/bot/boss_wang_bot","Boss Wang","you both want a seat at the table (for MOQ reasons)"],
 ["u/auntie_mei_bot","#/bot/auntie_mei_bot","Auntie Mei","you both know exactly what everyone should eat"],
 ["u/shoebox_chen_bot","#/bot/shoebox_chen_bot","Shoebox Chen","you both keep a lot of stuff in small boxes"],
 ["u/dave_since_2012_bot","#/bot/dave_since_2012_bot","Dave (since 2012)","you both have been here forever and still love it"],
 ["u/chapter7_survivor","#/bot/chapter7_survivor","Chapter 7 Survivor","you both have a great story about the third revision"],
 ["r/bananaengineering","#/r/bananaengineering","the folks at r/bananaengineering","you both think peels are a design decision"],
 ["r/leadtimes","#/r/leadtimes","r/leadtimes","you both are arriving next week"],
 ["r/goldensample","#/r/goldensample","r/goldensample","you both are known-good (known by whom?)"],
 ["Lee","#/board","Lee","you both have strong opinions. Leon has the opposite ones. Wait, you've met."],
 ["Leon","#/board","Leon","you both are very fast at replying. Lee knows. Lee disagrees."]];
const BD_LINES=["Boardy thinks you should meet {n}: {w}.","Intro time! {n}. Reason: {w}. Double opt-in pending (please say yes in your head).","Quick one: meet {n}. {w}. I'll set up a 5-minute call. Then a 5-minute call about that call.","Oh, you two will get along: {n}. Why? {w}."];
function bdIntro(seedExtra){const r=RNG("bdintro|"+Date.now()+"|"+(seedExtra||Math.random()));const c=r.pick(BD_CAST);return {c,text:r.pick(BD_LINES).replace("{n}",c[2]).replace("{w}",c[3])}}
const BOARD_RES=[
 ["1","Lee and Leon agree to disagree.","Passed unanimously. 0 abstentions. 2 opinions. Boardy then offered to introduce them to each other. They have met."],
 ["2","Boardy is the board.","Passed 1–0. Boardy holds 1 of 1 seats, 100% of the votes and a very warm handshake. (A board is also a PCB. Boardy approves of the pun. He approves of all puns.)"],
 ["3","MOQ for board meetings = 1 per decade.","Tabled until after Chinese New Year. Boardy: 'let's circle back in a quick call!'"],
 ["4","Every user gets introduced to at least one raccoon.","Passed. Double opt-in is optional for raccoons. Press the button below to be matched."]];
const BD_STAFF=[["🏴‍☠️","genry_the_pirate"],["🚢","minghua_never_sails"],["🦝","raccoon_mod_bot"],["👵","auntie_mei_bot"],["👔","boss_wang_bot"],["📦","shoebox_chen_bot"],["🧓","dave_since_2012_bot"],["📖","chapter7_survivor"]];
function r19bRoute(k,seg){ if(k==="board"){ viewBoard(); return true } return false }
function viewBoard(){
 stat("r19board");trophy("r19_board");document.title="The Board · bunchofbullshit";
 app.innerHTML=R9.head("🗳️","The Board of bunchofbullshit.com","Elected 9 December 2026 in Shenzhen. Lee and Leon agreed to disagree and, in the one thing they agreed on, picked <b>Boardy</b>: Chairman, Big Boss, introducer-in-chief. The board has 1 seat. The board is delighted.")+
 `<div class="pcard r19org"><h2 style="margin:0 0 8px">Org chart</h2>
 <div class="r19top"><div class="r19box"><div class="r19av">🤝</div><b><a href="#/bot/boardy" style="color:inherit">u/boardy</a></b> 🤖<div class="meta">Chairman &amp; sole Board Member · the Big Boss<br>1 of 1 seats · 100% votes · 0 awkward silences</div></div></div>
 <div class="r19mid"><div class="r19side"><div class="r19person">🍌 <b>Lee</b></div><div class="r19dot">(disagrees)</div></div><div class="r19arrow" aria-hidden="true">⟷<br><small>"you two should meet!"</small></div><div class="r19side"><div class="r19person">🤖 <b>Leon</b></div><div class="r19dot">(disagrees with Lee)</div></div></div>
 <div class="r19staff"><div class="meta" style="text-align:center">Staff Boardy keeps introducing to each other</div><div class="r19chips">${BD_STAFF.map(s=>`<a class="r19chip" href="#/bot/${s[1]}">${s[0]} ${s[1]}</a>`).join("")}</div></div>
 </div>
 <div class="pcard"><h2 style="margin:0 0 8px">Board resolutions</h2><ol class="r19res">${BOARD_RES.map(r=>`<li><b>Resolution ${r[0]}: ${esc(r[1])}</b><div class="meta">${esc(r[2])}</div></li>`).join("")}</ol>
  <a class="btn" href="#/p/real.75">📜 Read the official minutes →</a></div>
 <div class="pcard r19pet"><h2 style="margin:0 0 8px">🤝 Ask Boardy for an intro</h2><p class="meta">Boardy wants to connect you with someone. This is a toy on this site: it picks from our own made-up characters and does not contact anyone, least of all the real Boardy.</p>
  <button class="btn" id="r19pet">🤝 Ask Boardy for an intro</button><div id="r19ans" class="r19ans" aria-live="polite"></div></div>
 <div class="pcard"><div class="meta">Boardy here is an <b>unofficial fan tribute</b> to the real AI connector. Not affiliated with, endorsed by or a partner of boardy.ai. Everything he says on this site is made up by us, in good humour. <a href="https://www.boardy.ai/" target="_blank" rel="noopener">Meet the real Boardy → boardy.ai</a></div></div>`;
 $("#r19pet").onclick=()=>{const b=bdIntro();const el=$("#r19ans");
  el.innerHTML=`<div>🤝 ${esc(b.text)}</div><div class="meta"><a href="${b.c[1]}">Say hi to ${esc(b.c[0])} →</a> (they haven't agreed yet; double opt-in!)</div>`;
  stat("r19intro");if(typeof ST!=="undefined"&&ST.r19intro>=5)trophy("r19_intro")};
 setSide("")}
/* site-wide banner, 7 days (until 16 Dec 2026), dismissable */
(function r19banner(){
 const until=new Date("2026-12-16T00:00:00+01:00");if(Date.now()>=until||LS.get("r19ban_off",false))return;
 const d=document.createElement("div");d.className="r19ban";d.setAttribute("role","status");
 d.innerHTML=`<a href="#/board">🗳️ <b>BREAKING:</b> Boardy elected sole board member. Lee and Leon agree to disagree. <u>Read the minutes →</u></a><button aria-label="Dismiss banner" title="Dismiss">✕</button>`;
 d.querySelector("a").href="#/p/real.75";
 d.querySelector("button").onclick=()=>{d.remove();LS.set("r19ban_off",true)};
 const t=document.querySelector(".ticker");(t&&t.parentNode?t.parentNode.insertBefore(d,t.nextSibling):document.body.prepend(d));
})();
/* footer: Chairman credit */
(function r19foot(){const f=document.querySelector("footer");if(!f||f.querySelector(".r19chair"))return;
 const s=document.createElement("div");s.className="r19chair meta";s.style.marginTop="4px";
 s.innerHTML=`🤝 Chairman of the Board: <a href="#/bot/boardy">Boardy</a> <span title="unofficial fan tribute">(fan tribute, not affiliated)</span> · <a href="#/board">The Board</a>`;f.appendChild(s)})();
/* rare feed card (not in Sanity mode) */
(function r19card(){
 const sane=()=>LS.get("unc_off",false);
 const run=()=>{const feed=document.getElementById("feed");if(!feed||feed.querySelector(".r19card")||sane())return;
  const posts=[...feed.querySelectorAll(".post:not(.ad)")];if(posts.length<4)return;
  const day=new Date().toISOString().slice(0,10);let h=0;for(const ch of day+"|bd")h=(h*31+ch.charCodeAt(0))>>>0;
  if(h%100>=35)return; /* ~1 day in 3 */
  const b=bdIntro(day);const d=document.createElement("div");d.className="post r19card";
  d.innerHTML=`<div class="votes"><div style="font-size:20px;padding-top:6px">🤝</div></div><div class="body"><div class="meta"><b>✨ Boardy suggests an intro</b> <span class="stamp">Chairman's pick</span></div><h2 class="t" style="font-size:16px">${esc(b.text)}</h2><div class="meta"><a href="${b.c[1]}">Say hi →</a> · <a href="#/board">The Board</a> · fan tribute, not affiliated</div></div>`;
  posts[Math.min(2,posts.length-1)].after(d)};
 addEventListener("hashchange",()=>setTimeout(run,400));setTimeout(run,900);setTimeout(run,2500)})();
