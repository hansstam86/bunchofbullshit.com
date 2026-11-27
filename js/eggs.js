/* state, toasts, trophies, effects, easter eggs */
const $=s=>document.querySelector(s);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ST=LS.get("bstat",{});const TR=LS.get("btroph",{});
function stat(k,inc){inc=inc===undefined?1:inc;ST[k]=(ST[k]||0)+inc;LS.set("bstat",ST);return ST[k]}
function toast(m,ms){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),ms||2400)}
let _tq=[],_tb=false;
function trophy(id,msg){
 if(TR[id]||!TROPHIES[id])return;TR[id]=Date.now();LS.set("btroph",TR);
 _tq.push(msg||("🏆 Trophy unlocked: "+TROPHIES[id][2]+" "+TROPHIES[id][1]));if(!_tb)_tn()}
function _tn(){const m=_tq.shift();if(!m){_tb=false;return}_tb=true;const t=$("#ttoast");t.textContent=m;t.classList.add("show");setTimeout(()=>{t.classList.remove("show");setTimeout(_tn,450)},3200)}
function trophyToastText(id){const t=TROPHIES[id];return t[0]+" Trophy: "+t[1]+" — "+t[2]}
/* override trophy to use nice text */
const _trophy=trophy;trophy=function(id,msg){_trophy(id,msg||trophyToastText(id))};

/* personalisation */
function FOR(){
 try{const p=new URLSearchParams(location.search).get("for");
  if(p){const v=p.toLowerCase();if(v==="none"||v==="reset")localStorage.removeItem("bfor");else if(v==="lee"||v==="leon")localStorage.setItem("bfor",v)}
  return localStorage.getItem("bfor")||""}catch(e){return ""}
}
function qp(k){return new URLSearchParams(location.search).get(k)}
function isBirthday(){if(qp("birthday"))return true;const d=new Date();return d.getMonth()===9&&d.getDate()===30}
function isBananaDay(){if(qp("bananaday"))return true;const d=new Date();return d.getMonth()===11&&d.getDate()===9}

/* effects */
function rain(chars,n){
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){toast(chars[0]+" "+chars[0]+" "+chars[0]);return}
 for(let i=0;i<n;i++){const s=document.createElement("span");s.className="fall";s.textContent=chars[i%chars.length];
  s.style.left=Math.random()*100+"vw";s.style.fontSize=(18+Math.random()*30)+"px";s.style.animationDuration=(2.2+Math.random()*2.8)+"s";s.style.animationDelay=(Math.random()*1.4)+"s";
  document.body.appendChild(s);setTimeout(()=>s.remove(),7000)}}
function bananaRain(n){rain(["🍌"],n||50)}
function confetti(){rain(["🎂","🎉","🎈","✨","🍰","🎊"],60)}
function bigStamp(txt){const d=document.createElement("div");d.className="stampbig";d.textContent=txt;document.body.appendChild(d);setTimeout(()=>d.remove(),2000)}
function ticketPops(){
 const ids=[()=>"RGE-"+(1000+Math.floor(Math.random()*9000))];
 const lines=["created","assigned to Rogue","escalated to Rogue (Tier 2)","escalated to Rogue (Tier 3)","approval requested from Rogue","Erledigt."];
 lines.forEach((l,i)=>setTimeout(()=>{const d=document.createElement("div");d.className="ticketpop";d.style.top=(70+i*44)+"px";d.textContent=(i===0?"📎 "+ids[0]()+" ":"↳ ")+l;document.body.appendChild(d);setTimeout(()=>d.remove(),3600)},i*420));
 trophy("rogue");setTimeout(()=>{toast("agent escalated to agent escalated to agent …")},2600)}

/* keyword eggs — typed anywhere, or in search */
function wordEgg(w){
 w=w.toLowerCase();
 if(w.includes("potassium")){bananaRain(80);trophy("banana");toast("Potassium! 🍌 You unlocked r/potassium (secret). Say hi to Kevin.");stat("pot");return "potassium"}
 if(w.includes("banana")){bananaRain(40);toast("🍌 Banana for scale. (Now try the other word.)");return "banana"}
 if(w.includes("erledigt")){bigStamp("Erledigt");trophy("erledigt");return "erledigt"}
 if(w.includes("rogue")){ticketPops();return "rogue"}
 if(w==="ktv"||/\bktv\b/.test(w)){if(typeof ktvStart==="function")ktvStart();return "ktv"}
 if(w.includes("chineseay")){trophy("chineseay");toast("📕 'Chineseay'. Gifted. Unread. Load-bearing.",3500);return "chineseay"}
 if(/birthday|cake|\b30 oct/.test(w)){confetti();trophy("birthday");toast("🎂 Happy birthday, Leon. (If it isn't your birthday: cake anyway. Approval pending.)",3800);return "birthday"}
 return ""}
(function(){let buf="";const KW=["potassium","banana","erledigt","rogue","chineseay","ktv","chedan","dan"];
 document.addEventListener("keydown",e=>{
  const tg=e.target&&e.target.tagName;if(tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT")return;
  if(e.key&&e.key.length===1){buf=(buf+e.key.toLowerCase()).slice(-12);for(const k of KW)if(buf.endsWith(k)){if(k==="dan"){const nw=Date.now();if(nw-(window._danT||0)<9000){break}window._danT=nw}wordEgg(k);buf="";break}}
  /* konami */
  kbuf.push(e.key);kbuf=kbuf.slice(-10);if(kbuf.join(",").toLowerCase()===KONAMI.join(",").toLowerCase()){kbuf=[];konami()}
 })})();
let kbuf=[];const KONAMI=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
function konami(){trophy("konami");bananaRain(70);ticketPops();toast("🕹️ Up Up Down Down Peel. The raccoons have been notified. The agent too.",4200)}

/* logo clicks */
(function(){let n=0,t=0;document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#logo")){const now=Date.now();if(now-t>3500)n=0;t=now;n++;if(n===7){n=0;ticketPops();toast("You clicked the logo 7 times. A ticket was created.")}}})})();

/* 03:14 */
let _w314=0;
function check314(){const d=new Date();const fake=qp("time")==="0314";
 if((d.getHours()===3&&d.getMinutes()===14)||fake){const k=d.getFullYear()+""+d.getMonth()+d.getDate();if(_w314===k&&!fake)return;_w314=k;
  document.title="🍌 03:14 — bananas rotate 15°";document.body.classList.add("rot15");trophy("witching");toast("03:14. The bananas have rotated 15°. Nobody knows why. Everybody knows why.",5000);bananaRain(25);
  setTimeout(()=>{document.body.classList.remove("rot15")},6000)}
 if(d.getHours()>=0&&d.getHours()<4&&!TR.night&&!fake){trophy("night")}}
setInterval(check314,15000);setTimeout(check314,1500);

/* search eggs return a message line shown on the results page */
function searchEgg(q){
 const l=q.toLowerCase().trim();let msg="";
 const w=wordEgg(l);
 if(w==="potassium")msg="You said the word. <a href='#/r/potassium'>r/potassium</a> is now yours.";
 else if(w==="banana")msg="Banana detected. The raccoons have been notified. Try the other word.";
 else if(w==="rogue")msg="Search 'rogue' filed a ticket. See <a href='#/r/leonsarmy'>r/leonsarmy</a>.";
 else if(w==="birthday")msg="Cake: pending approval. Pending approval: approved.";
 if(/\bleon\b|^army$|agents?$/.test(l)){trophy("leon");toast("🤖 The army has been informed.");msg=msg||"You found the army. <a href='#/r/leonsarmy'>r/leonsarmy</a> — tickets only. Don't tell the army."}
 if(/^lee$|cover design|^cover$|chairman/.test(l)){trophy("lee");bananaRain(30);msg=msg||"The Chairman (acting, indefinitely) has been located. <a href='#/r/potassium'>r/potassium</a>"}
 if(l==="r/potassium"||l==="r/leonsarmy"){location.hash="#/r/"+l.slice(2);return "redirect"}
 if(l==="03:14"){check314();msg="Come back at 03:14. Or add ?time=0314."}
 return msg}

/* achievements — called from ui */
function checkScroll(){const s=ST.scroll||0;if(s>=100)trophy("scroll100");if(s>=500){if(!TR.scroll500){trophy("scroll500","🌱 Scrolled 500 posts: touch grass.")}}}
