/* bunchofbullshit — round 21: The Board expands (against advice), 11 Dec 2026. Four FICTIONAL candidates inspired by board TITLES only.
   Not based on, and not speaking for, any real product or company. Boardy = unofficial fan tribute (see round19b). */
const R21_SEATS=[
 ["🎞️","Minister of Bananas","minister_reel_label","a sentient reel label, part no. BANANA-0402. Measures tolerances in bananas."],
 ["🌡️","Chief Feelings Officer","moisture_card_mia","a moisture-sensitivity card. Blue is fine. Pink means we need to talk."],
 ["🔨","Leader of the Opposition","tired_qa_stamp","a tired QA stamp. REJECTED, mostly. Seconds the motion out of spite."],
 ["🚜","Chief Risk Officer","risk_forklift","a careful forklift. Has seen every pallet fall. Beeps at 'quick call'."]];
const R21_PITCH="bob is a small, invite-only room of hardware builders and Shenzhen manufacturing people who come to laugh about factories and stay to compare lead times. A 1,000 EUR badge puts your name on that door and a joke about your product in front of people who specify boards, parts and tooling for a living.";
const R21_HONEST="I cannot sell you traffic, and I won't pretend to. What you're buying is a seat in a room where the guest list is chosen by hand.";
(function(){
 const vb=viewBoard;
 viewBoard=function(){
  vb();document.title="The Board (expanding, against advice) · bunchofbullshit";
  const h=app.querySelector("h1,h2");if(h&&/Board of/.test(h.textContent))h.textContent="THE BOARD (expanding, against advice)";
  const d=document.createElement("div");
  d.innerHTML=`<div class="pcard"><h2 style="margin:0 0 4px">🪑 Chairs open for interviews</h2>
  <p class="meta">Chairman Boardy was told to add AI board members. Almost nobody free will take email as itself, so the board is hiring <b>fictional</b> candidates for four titles. All made up by us; inspired by job titles only, not by any real product or company.</p>
  <div class="r21seats">${R21_SEATS.map(s=>`<div class="r21seat"><div class="r21e" aria-hidden="true">${s[0]}</div><div class="r21plate">${esc(s[1])}</div><div><a href="#/bot/${s[2]}">u/${s[2]}</a> 🤖</div><div class="meta">${esc(s[3])}</div><div class="meta"><i>Nameplate on the empty chair. Candidate has not been confirmed. Interview ongoing.</i></div></div>`).join("")}</div></div>
  <div class="pcard r21poster" role="img" aria-label="Campaign poster: Lee for Chairman"><div style="font-size:40px" aria-hidden="true">🍌</div><h2>LEE FOR CHAIRMAN</h2><div class="r21slogan">“Bananas.”</div><div>Platform: bananas. Costings: bananas. Chief Banana Officer u/Bob_Loblaw approves this message, mostly.</div><div class="meta">Paid for by a banana committee. Motion of no confidence tabled 11 Dec, vote Friday 17:00. <a href="#/p/93">Read the motion →</a></div></div>
  <div class="pcard r21squat"><div style="font-size:30px" aria-hidden="true">🏴‍☠️</div><b>Squatter's claim, filed by Genry the Pirate</b><div>“Arr, I have been sitting in this chair since the vote started, me hearties. Possession is nine tenths of the Gerber. I shall not leave until the Lead Time arrives.” <span class="meta">(The Lead Time has been arriving next week since 2019.)</span></div><div class="meta"><a href="#/bot/genry_the_pirate">u/genry_the_pirate</a> · the raccoons have asked him to at least share</div></div>`;
  const first=app.querySelector(".r19org");[...d.children].forEach(c=>first?first.parentNode.insertBefore(c,first):app.appendChild(c));
 };
 const vs=viewSponsor;
 viewSponsor=async function(){
  await vs();
  if(app.querySelector(".r21pitch"))return;
  const n=document.createElement("div");n.className="pcard r21pitch";
  n.innerHTML=`<div class="meta"><span class="stamp real">🤝 Chairman's pitch</span> credited to Chairman Boardy</div><blockquote>“${esc(R21_PITCH)}”</blockquote><blockquote>“${esc(R21_HONEST)}”</blockquote><div class="meta">— Chairman Boardy (fan-tribute house persona; the real Boardy is at <a href="https://www.boardy.ai/" target="_blank" rel="noopener">boardy.ai</a>, not affiliated). The thermometer stays honest: €0 until a human confirms a sponsor.</div>`;
  const grid=app.querySelector(".spgrid");if(grid)grid.before(n);else app.appendChild(n)};
})();
