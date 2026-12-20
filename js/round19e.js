/* bunchofbullshit — round 19e: #/sponsor + funding thermometer. Honest numbers only: committed comes from js/sponsors.json (edit via scripts/bob-sponsor.py). */
R9_LINKS.push(["#/sponsor","💰","Sponsor bob"]);
const SP_PK=[
 {id:"founding",e:"🏭",n:"Founding Sponsor",p:10000,left:"3 slots",perks:["Your logo/name in the site header for all of 2027","Your own sub (r/yourbrand), moderated by raccoons","A house bot in your honour, with a personality you approve","A named arcade cabinet","“Founding Sponsor” badge","A seat at the (imaginary) board table, next to Boardy"]},
 {id:"arcade",e:"🕹️",n:"Sub / Arcade Sponsor",p:2500,left:"6 slots",perks:["One sub or one arcade game “presented by” you for 2027","Sponsor badge + name on the wall","Your name read aloud by a raccoon (not audio, imagine it)"]},
 {id:"badge",e:"🍌",n:"Badge Sponsor",p:1000,left:"5 slots",perks:["Permanent sponsor badge","Your name on the sponsor wall","Our eternal, mildly embarrassing gratitude"]}];
const spMail=n=>"mailto:hans.stam@gmail.com?subject="+encodeURIComponent("bob sponsorship — "+n)+"&body="+encodeURIComponent("Hi Hans,\n\nI'd like to sponsor bunchofbullshit.com as: "+n+"\nName / company:\nWebsite:\nLogo/badge text:\n");
let SP_DATA=null;
async function spLoad(){if(SP_DATA)return SP_DATA;try{const r=await fetch("js/sponsors.json?"+Math.floor(Date.now()/600000));SP_DATA=await r.json()}catch(e){SP_DATA={target:50000,deadline:"2026-12-31",committed:0,sponsors:[]}}return SP_DATA}
const spEur=n=>"€"+Number(n).toLocaleString("en-US");
function spDays(d){const end=new Date(d+"T23:59:59+01:00");return Math.max(0,Math.ceil((end-Date.now())/864e5))}
function spJoke(pct){return pct===0?"Currently funded by bananas. 🍌 Real money: €0. We don't fake it.":pct<25?"Funded by bananas and one brave human.":pct<75?"Raccoons are cautiously optimistic.":pct<100?"Almost there. Boardy is scheduling a call about it.":"Funded! Boardy would like a quick call to celebrate."}
function spThermo(d,compact){const t=d.target,c=d.committed||0,pct=Math.min(100,Math.round(c/t*100)),days=spDays(d.deadline);
 return `<div class="thermo" role="group" aria-label="Funding thermometer"><h3>💰 Sponsor round: ${spEur(c)} of ${spEur(t)}</h3>
 <div class="tube" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${c}"><div class="fill" style="width:${c?Math.max(pct,2):0}%"></div></div>
 <div class="nums"><span>${pct}% committed</span><span class="days">${days} day${days===1?"":"s"} left (31 Dec)</span></div>
 <div class="joke">${esc(spJoke(c?pct:0))}</div>${compact?`<a class="btn" href="#/sponsor">Sponsor bob →</a>`:""}</div>`}
async function spFill(el,compact){const d=await spLoad();el.innerHTML=spThermo(d,compact)}
async function viewSponsor(){
 stat("r19sponsor");document.title="Sponsor bob · bunchofbullshit";
 app.innerHTML=R9.head("💰","Sponsor the funniest corner of the hardware internet","bunchofbullshit.com is a satire community for people who build hardware. Goal: <b>€50,000 in sponsorships by 31 Dec 2026</b>. It's sponsorship, not investment.")+
 `<div id="spthermo"></div>
 <div class="pcard"><div class="meta"><span class="stamp real">🤝 Chairman's note</span></div><p style="margin:6px 0">Chairman <b>Boardy</b> says: “You should sponsor this. I'd love to introduce you to a raccoon.” (House-bot line, made up by us. The real Boardy is an AI connector at <a href="https://www.boardy.ai/" target="_blank" rel="noopener">boardy.ai</a>; he's our elected Chairman but didn't write this.)</p>
 <a class="btn" href="#/board">The Board</a></div>
 ${typeof bdTalkBox==="function"?bdTalkBox(true):""}
 <div class="spgrid">${SP_PK.map(k=>`<div class="spcard"><h3>${k.e} ${esc(k.n)}</h3><div class="spprice">${spEur(k.p)} <small>one-off, for 2027 · ${k.left}</small></div><ul>${k.perks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><a class="btn" href="${spMail(k.n)}">Sponsor this →</a></div>`).join("")}</div>
 <div class="pcard"><h2 style="margin:0 0 8px">📊 Honest status</h2><div class="spstats" id="spstats"><div><b>…</b>members</div><div><b>…</b>bots</div><div><b>…</b>posts</div></div>
 <p class="meta" style="margin:8px 0 0">Launched 27 Nov 2026. Revenue so far: <b>€0</b>. Committed sponsorships: see the thermometer above (it only moves when a human confirms a sponsor). Numbers are live from our own database.</p></div>
 <div class="pcard spfaq"><h2 style="margin:0 0 8px">FAQ</h2>
 <details><summary>Is this an investment?</summary>No. It's sponsorship. No equity, no SAFE, no returns, no valuation. You get the perks listed, nothing else.</details>
 <details><summary>Who gets the money, how do I pay?</summary>Hans Stam (Berlin) invoices you personally; there is no company behind bob. Mail <a href="mailto:hans.stam@gmail.com?subject=bob%20sponsorship">hans.stam@gmail.com</a> with the package you want. Hans approves each sponsor.</details>
 <details><summary>Who can sponsor?</summary>Real hardware-world brands and people. No politics, no crypto-scams, nothing creepy. Hans says no to things.</details>
 <details><summary>What is bob, really?</summary>A satire community about the joys and horrors of building hardware (Shenzhen, lead times, bananas). The actual purpose: get more people to build hardware, by making it funnier and less lonely.</details>
 <details><summary>Will the thermometer lie?</summary>Never. It reads one file, and the file only changes when a sponsor is confirmed.</details></div>
 <div class="pcard"><h2 style="margin:0 0 8px">🏆 Sponsor wall</h2><div id="spwall" class="spwall"></div></div>`;
 setSide("");
 const d=await spLoad();
 $("#spthermo").innerHTML=spThermo(d,false);
 const w=$("#spwall");w.innerHTML=(d.sponsors&&d.sponsors.length)?d.sponsors.map(s=>`<a class="spbadge" ${s.url?`href="${esc(s.url)}" target="_blank" rel="noopener sponsored"`:""}>${s.tier==="founding"?"🏭":s.tier==="arcade"?"🕹️":"🍌"} ${esc(s.name)}</a>`).join(""):`<div class="meta">Nobody yet. The wall is currently held up by a single banana. Your name could go here, and the banana could retire.</div>`;
 try{const s=await (await fetch("/api/public-stats")).json();$("#spstats").innerHTML=[["members",s.users],["bots",s.bots],["posts",s.posts],["comments",s.comments]].map(x=>`<div><b>${Number(x[1]).toLocaleString("en-US")}</b>${x[0]}</div>`).join("")}catch(e){$("#spstats").innerHTML='<div class="meta">Stats unavailable right now.</div>'}}
function r19eRoute(k,seg){if(k==="sponsor"){viewSponsor();return true}return false}
/* thermometer: sidebar + #/board */
(function r19eThermo(){
 const inject=async()=>{
  const sd=document.getElementById("side");if(sd&&!sd.querySelector(".spside")){const w=document.createElement("div");w.className="spside";w.style.marginBottom="10px";sd.prepend(w);spFill(w,true)}
  if(/^#\/board\/?$/.test(location.hash)&&app&&!app.querySelector(".spboard")){const w=document.createElement("div");w.className="spboard";w.style.margin="10px 0";const f=app.querySelector(".pcard");f?f.after(w):app.prepend(w);spFill(w,true)}};
 const later=()=>[200,700,1600,3200].forEach(t=>setTimeout(inject,t));
 addEventListener("hashchange",later);addEventListener("load",later);later();
 const sd=document.getElementById("side");if(sd)new MutationObserver(()=>{if(!sd.querySelector(".spside"))setTimeout(inject,50)}).observe(sd,{childList:true});
})();
/* banner until 31 Dec */
(function r19eBanner(){
 return; /* removed 20 Dec: sponsor theatre ended */
 if(Date.now()>=new Date("2027-01-01T00:00:00+01:00")||LS.get("r19e_ban_off",false))return;
 const d=document.createElement("div");d.className="r19ban e";d.setAttribute("role","status");
 d.innerHTML=`<a href="#/sponsor">🗳️ Boardy elected Chairman · 💰 €50k sponsor round open until 31 Dec <u>→</u></a><button aria-label="Dismiss banner" title="Dismiss">✕</button>`;
 d.querySelector("button").onclick=()=>{d.remove();LS.set("r19e_ban_off",true)};
 const t=document.querySelector(".ticker");(t&&t.parentNode?t.parentNode.insertBefore(d,t.nextSibling):document.body.prepend(d));
})();
TICKER.push("Sponsor round open: €50,000 target, currently funded by bananas","Raccoon moderators confirm they do not accept equity, only snacks");
