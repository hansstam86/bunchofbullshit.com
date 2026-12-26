/* UI: router + views */
const app=$("#app"),side=$("#side");
let karma=LS.get("bkarma",null);if(karma===null){karma=RND.int(1,99);LS.set("bkarma",karma)}
const VOTES=LS.get("bvotes",{});const POLLV=LS.get("bpoll",{});const MYPOSTS=LS.get("bposts2",[]);const MYCOM=LS.get("bcom",{});
MYPOSTS.forEach(p=>{OWN[p.id]=p});
let _obs=null,_io=null,_scrollIO=null;
function setK(){$("#karma").textContent="🐂 "+karma.toLocaleString()+" bullshit karma"}
function addK(n){karma+=n;LS.set("bkarma",karma);setK()}
const lp=id=>"#/p/"+encodeURIComponent(id);
const ls=s=>"#/r/"+s;
const lu=n=>"#/u/"+encodeURIComponent(n);
function members(sub){return RNG("mem|"+sub).int(2,900)}
function emojiFor(n){const ems=["🦝","🐈","🤖","🍌","🦆","🐂","🧑‍🔧","👷","🥷","🧙","🦊","🐸","🐙","🦉"];return ems[H(String(n).toLowerCase())%ems.length]}
function el(html){const d=document.createElement("div");d.innerHTML=html.trim();return d.firstElementChild}
function ucolor(sub){return(SUBS[sub]||{c:"#ccc"}).c}
function uname(n){return charName(n)}

/* ---------- post card ---------- */
function ticketHtml(t,full){
 const chain=`Rogue → Rogue → Rogue${t.status.includes("Escalated")?" → Rogue":""}`;
 return `<div class="ticket"><div class="th"><span class="tid">📎 ${esc(t.id)}</span><span class="badge">${esc(t.status)}</span><span class="badge p0">${esc(t.pri)}</span><span class="meta">reporter: ${esc(t.who)}</span></div>
 <div class="chain">assignee: ${chain}</div>${full&&t.steps?`<ol>${t.steps.map(s=>`<li><b>${esc(s[0])}</b> ${esc(s[1])}</li>`).join("")}</ol>`:""}</div>`}
function pollHtml(p){
 const mine=POLLV[p.id];const pc=p.poll.pcts.slice();
 const show=mine!==undefined;
 return p.poll.opts.map((o,i)=>`<div class="pollrow${mine===i?" me":""}" data-i="${i}"><div class="bar" style="width:${show?Math.min(100,pc[i]):0}%"></div><span>${esc(o)}${mine===i?" ✓":""}</span>${show?`<span class="pc">${pc[i]}%</span>`:""}</div>`).join("")+(show?`<div class="meta">${esc(p.poll.note)}</div>`:`<div class="meta">Vote to see results (they won't count)</div>`)}
function postCard(p,o){
 o=o||{};const detail=!!o.detail;const s=SUBS[p.sub]||{c:"#ccc",e:"🐂"};
 const el0=document.createElement("div");el0.className="post"+(p.pinned&&!detail?" pin":"")+(p.bs?" bsotd":"");el0.dataset.id=p.id;
 const st=VOTES[p.id]||0;
 el0.innerHTML=`<div class="votes"><button class="up${st===1?" on":""}" aria-label="upvote">▲</button><div class="n">${fmt(p.score+st)}</div><button class="dn${st===-1?" on":""}" aria-label="downvote">▼</button></div>
 <div class="body">${p.bs?`<div class="bsotd-tag">🐂 BULLSHIT OF THE DAY · ${esc(todayKey())}</div>`:""}
 <div class="meta">${p.pinned?"📌 ":""}<a class="sl" href="${ls(p.sub)}">${s.e} r/${p.sub}</a> · Posted by <a href="${lu(p.user)}">u/${esc(uname(p.user))}</a> ${ageStr(p.ageH)} ago <span class="awards">${p.aw}</span>${OWN[p.id]?"":' <span class="stamp gen" title="Made-up satire filler. Real posts by real accounts are marked ✅ real and rank above.">🎲 generated</span>'}</div>
 <h2 class="t">${detail?esc(p.title):`<a href="${lp(p.id)}">${esc(p.title)}</a>`}<span class="flair" style="background:${s.c}"${typeof flairTip!=="undefined"&&flairTip(p.flair)?` title="${esc(flairTip(p.flair))}"`:""}>${esc(p.flair)}</span></h2>
 ${p.body&&(detail||p.body.length<600)?`<div class="txt">${esc(p.body)}</div>`:p.body?`<div class="txt">${esc(p.body.slice(0,300))}…</div>`:""}
 ${p.img?`<div class="img">${p.img}</div>`:""}
 ${p.kind==="poll"?`<div class="poll">${pollHtml(p)}</div>`:""}
 ${p.kind==="ticket"&&p.ticket?ticketHtml(p.ticket,detail):""}
 <div class="acts"><a class="cm" href="${lp(p.id)}">💬 ${fmt(p.comments)} comments</a><span class="aw">🎁 Award</span><span class="sh">↗ Share</span><span class="sv">🔖 Save</span><span class="rp">🚩 Report</span></div></div>`;
 const n=el0.querySelector(".n");
 const vote=d=>{const cur=VOTES[p.id]||0;const nx=cur===d?0:d;VOTES[p.id]=nx;LS.set("bvotes",VOTES);
  n.textContent=fmt(p.score+nx);el0.querySelector(".up").classList.toggle("on",nx===1);el0.querySelector(".dn").classList.toggle("on",nx===-1);
  if(nx){addK(d*RND.int(1,300));const c=stat("votes");trophy("first_vote");if(c>=50)trophy("votes50");toast(RND.pick(d>0?["Upvoted. The bullshit grows stronger.","Your upvote was converted into 0.3 bananas.","Upvote received. Nobody cares, but thanks."]:["Downvoted. The post is now sad.","Downvote forwarded to the raccoons.","Bold move. The post has been informed."]))}};
 el0.querySelector(".up").onclick=()=>vote(1);el0.querySelector(".dn").onclick=()=>vote(-1);
 el0.querySelector(".aw").onclick=()=>{const a=el0.querySelector(".awards");a.textContent+=RND.pick(AWARDS);if(stat("awards")>=5)trophy("awards5");toast("You gave an award. It cost you nothing and means even less.")};
 el0.querySelector(".sh").onclick=()=>{const u=location.origin+location.pathname+lp(p.id);navigator.clipboard&&navigator.clipboard.writeText(u);trophy("share");toast("Link copied. Spread the bullshit responsibly.")};
 el0.querySelector(".sv").onclick=()=>toast("Saved to a folder you will never open, like your PRD.");
 el0.querySelector(".rp").onclick=()=>toast(RND.pick(["Reported for being too accurate.","Report filed under 'Not my problem'.","A raccoon has been dispatched.","Your report was assigned to Rogue. Rogue assigned it to Rogue."]));
 const img=el0.querySelector(".img");if(img)img.onclick=()=>{img.textContent=RND.pick(EMOJI);toast("Image refreshed. It's still bullshit.")};
 el0.querySelectorAll(".pollrow").forEach(r=>r.onclick=()=>{if(POLLV[p.id]!==undefined)return;POLLV[p.id]=+r.dataset.i;LS.set("bpoll",POLLV);trophy("poll");el0.querySelector(".poll").innerHTML=pollHtml(p);
  el0.querySelectorAll(".pollrow").forEach(x=>x.onclick=null)});
 if(_scrollIO&&!p.bs&&!detail)_scrollIO.observe(el0);
 return el0}
function adCard(i,seed){
 const r=RNG("ad|"+seed+"|"+i);const a=r.pick(ADS);
 const d=el(`<div class="post ad"><div class="votes"><div style="font-size:20px;padding-top:6px">📢</div></div><div class="body"><div class="meta"><b>${esc(a[0])}</b> <span class="stamp">${r.pick(AD_STAMPS)}</span></div><h2 class="t">${esc(a[1])}</h2><button class="btn ghost">${esc(a[2])}</button></div></div>`);
 d.querySelector("button").onclick=()=>{trophy("ad");toast(RND.pick(AD_RESP))};return d}

/* ---------- sidebar ---------- */
function sideHtml(sub){
 const s=SUBS[sub];const topSubs=SUBLIST.slice().sort((a,b)=>members(b)-members(a)).slice(0,14);
 let h="";
 if(s){h+=`<div class="box"><h3 style="background:${s.c};color:#1c1c1c">${s.e} r/${sub}</h3><div>${esc(s.d)}<br><span class="meta">${members(sub)}k members · ${RND.int(1,9)}k online (all bots)</span></div></div>`;
  h+=`<div class="box"><h3>r/${sub} rules</h3><div><ol style="padding-left:18px;margin:0">${s.rules.map(r=>`<li>${esc(r.replace(/\{noun\}/g,"banana"))}</li>`).join("")}</ol></div></div>`}
 else h+=`<div class="box"><h3>r/all</h3><div>The front page of nonsense. Infinite posts, zero facts.</div></div>
  <div class="box"><h3>Rules</h3><div><ol style="padding-left:18px;margin:0"><li>All posts must be bullshit.</li><li>Facts will be removed.</li><li>No reposts unless they're worse.</li><li>Be nice. Being wrong is fine.</li><li>Mods are three raccoons in a lab coat.</li></ol></div></div>`;
 if(typeof toolsBox!=="undefined")h+=toolsBox();
 if(typeof arcBox!=="undefined")h+=arcBox();
 if(typeof stupidBox!=="undefined")h+=stupidBox();
 if(typeof facBox!=="undefined")h+=facBox();
 if(typeof canteenBox!=="undefined")h+=canteenBox();
 if(typeof eggBox!=="undefined")h+=eggBox();
 if(typeof modlogBox!=="undefined")h+=modlogBox();
 h+=`<div class="box"><h3>Top communities</h3><div><ul>${topSubs.map(x=>`<li><a href="${ls(x)}" style="color:inherit;text-decoration:none">${SUBS[x].e} r/${x}</a></li>`).join("")}</ul><p><a href="#/subs">See all ${SUBLIST.length} communities →</a></p></div></div>`;
 h+=`<div class="box"><h3>Moderators</h3><div><ul style="list-style:none;padding:0">${["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3"].map(m=>`<li><a href="${lu(m)}">🦝 u/${m}</a></li>`).join("")}</ul><span class="meta">(Two are coats.)</span></div></div>`;
 const a=RNG("sidead|"+todayKey()+sub).pick(ADS);
 h+=`<div class="box"><h3 style="background:#555">📢 Promoted</h3><div><b>${esc(a[0])}</b><br>${esc(a[1])}<br><br><button class="btn ghost" id="sidead">${esc(a[2])}</button></div></div>`;
 return h}
function setSide(sub){side.innerHTML=sideHtml(sub);if(typeof r9Side==="function")r9Side();const b=$("#sidead");if(b)b.onclick=()=>{trophy("ad");toast(RND.pick(AD_RESP))}}

/* ---------- comments ---------- */
function commentEl(post,c){
 const d=document.createElement("div");d.className="c"+(c.sticky?" sticky":"")+(c.del?" deleted":"");
 const nm=uname(c.user);
 d.innerHTML=`<div class="who">${c.sticky?"📌 ":""}<a href="${c.del?"#":lu(c.user)}">${esc(nm)}</a>${c.op?` <span class="stamp op">OP</span>`:""}${c.mod?` <span class="stamp mod">MOD</span>`:""}${c.me?` <span class="stamp">you</span>`:""} · ${fmt(c.score)} points · ${ageStr(c.ageH)} ago${c.edited?" · (edited)":""}</div>
 <div class="ctxt">${esc(c.text)}</div>
 <div class="cv"><span class="cu">▲</span><span class="cd">▼</span><span class="cr">Reply</span><span class="cs">Share</span></div><div class="kids"></div>`;
 const st={v:0};const who=d.querySelector(".who");
 d.querySelector(".cu").onclick=e=>{st.v=st.v===1?0:1;e.target.style.color=st.v===1?"var(--brand)":"";d.querySelector(".cd").style.color="";if(st.v){addK(RND.int(1,30));stat("votes")}};
 d.querySelector(".cd").onclick=e=>{st.v=st.v===-1?0:-1;e.target.style.color=st.v===-1?"#7193ff":"";d.querySelector(".cu").style.color=""};
 d.querySelector(".cr").onclick=()=>toast("Replying costs 1 raccoon chip. Use the box at the top.");
 d.querySelector(".cs").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href);toast("Comment link copied. It leads to the same bullshit.")};
 const kids=d.querySelector(".kids");
 if(c.fixed){c.fixed.forEach((k,i)=>kids.appendChild(commentEl(post,{id:c.id+"."+i,depth:1,score:H(k.t)%900,ageH:60+i,text:k.t,user:k.u,op:k.u===post.user,mod:/raccoon_mod/.test(k.u),del:false,kids:0})));return d}
 if(c.kids>0&&!c.del||c.kids>0){
  const show=c.depth===0?Math.min(2,c.kids):0;
  if(show)genComments(post,c.id,c.depth+1,0,show).forEach(k=>kids.appendChild(commentEl(post,k)));
  const rest=c.kids-show;
  if(rest>0){const b=document.createElement("div");b.className="loadmore";b.textContent=`↳ load ${rest} more ${rest===1?"reply":"replies"}`;
   b.onclick=()=>{b.remove();genComments(post,c.id,c.depth+1,show,rest).forEach(k=>kids.appendChild(commentEl(post,k)));stat("loadmore")};kids.appendChild(b)}}
 return d}

/* ---------- views ---------- */
function sortTabs(sub,cur){
 const T=[["hot","🔥 Hot"],["new","✨ New"],["top","📈 Top"],["con","🌀 Controversial"],["banana","🍌 Bananas"],["raccoon","🦝 Raccoon picks"]];
 return `<div class="tabs">${T.map(t=>`<span class="tab${t[0]===cur?" on":""}" data-s="${t[0]}">${t[1]}</span>`).join("")}</div>`}
const SORT_MSG={hot:"Hot: score divided by age. Roughly.",new:"New: freshest bullshit first.",top:"Top: biggest numbers first.",con:"Controversial: the upvote/downvote ratio is a coin flip.",banana:"Bananas only. Peel-based content.",raccoon:"Raccoon picks: mods approved these. (They ate half.)"};
function viewFeed(sub,sort,q){
 sort=sort||"hot";document.title=(sub==="all"?"":"r/"+sub+" · ")+"bunchofbullshit — the front page of nonsense";
 const s=SUBS[sub];if(sub!=="all"){stat("subs_"+sub,1);const n=Object.keys(ST).filter(k=>k.startsWith("subs_")).length;if(n>=10)trophy("subs10");if(sub==="potassium")trophy("banana");if(sub==="leonsarmy"){trophy("leon")}}
 let h="";
 if(sub==="all")h+=banners();
 if(s)h+=`<div class="pcard" style="border-top:6px solid ${s.c}"><div style="font-size:30px">${s.e}</div><h1>r/${sub}</h1><div>${esc(s.d)}</div>${s.hidden?`<div class="meta">🕶️ secret community. You found it.</div>`:""}<div class="meta"><a href="/r/${sub}" class="subshare" onclick="event.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(this.href);toast('Link copied.')" title="Copy a link with a nice preview">🔗 share this community</a></div><div class="meta">${members(sub)}k members · rules: ${s.rules.map(r=>esc(r.replace(/\{noun\}/g,"banana"))).join(" / ")}</div></div>`;
 h+=sortTabs(sub,sort)+`<div id="realfeed"></div><div id="feed"></div><div id="more">loading more bullshit…</div>`;
 app.innerHTML=h;
 if(typeof haggleFeedHook==="function")haggleFeedHook(sub);
 app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{go(sub==="all"?"/":"/r/"+sub,t.dataset.s);toast(SORT_MSG[t.dataset.s])});
 const feed=$("#feed");BOB.loadFeed(sub,sort,$("#realfeed"));
 /* pinned / own / bsotd */
 if(sub==="all"&&sort==="hot"){const id=bsotdId();const bp=genPost(id);feed.appendChild(postCard(bp));stat("bsotd");const f=FOR();
  (f==="lee"?SPECIAL_LEE:f==="leon"?SPECIAL_LEON:[]).forEach(id=>feed.appendChild(postCard(genPost(id))));
  if(typeof AMA_SPECIALS!=="undefined"){const di=Math.floor(Date.now()/864e5);feed.appendChild(postCard(genPost(AMA_SPECIALS[di%AMA_SPECIALS.length])))}}
 if(s&&(s.hidden||s.showSpecial||sub==='troublemaker')){const sp=Object.keys(SPECIAL).filter(k=>SPECIAL[k].sub===sub);sp.forEach(id=>feed.appendChild(postCard(genPost(id))))}
 MYPOSTS.filter(p=>sub==="all"||p.sub===sub).forEach(p=>feed.appendChild(postCard(p)));
 let w=0;const more=$("#more");
 function loadWin(){const list=feedWindow(sub,w,sort);list.forEach((p,i)=>{feed.appendChild(postCard(p));if((i+1)%7===0)feed.appendChild(adCard(i,sub+sort+w))});w++}
 loadWin();
 if(_io)_io.disconnect();_io=new IntersectionObserver(e=>{if(e[0].isIntersecting)loadWin()},{rootMargin:"600px"});_io.observe(more);
 setSide(sub==="all"?"":sub)}

function banners(){
 let h="";const f=FOR(),bd=isBirthday(),bday=isBananaDay();
 if(typeof stupidStrip==="function")h+=stupidStrip();
 h+=`<a class="arc-banner" href="#/arcade">🕹️ <b>NEW: Bullshit Arcade</b> — 8 games, each with a real hardware lesson. Whack scope creep. Survive Boss Wang's dinner. <u>Insert coin →</u></a>`;
 if(f==="lee"){trophy("lee");trophy("banana");
  h+=`<div class="banner-for"><div style="font-size:20px">🍌 Welcome back, Lee.</div>Potassium levels nominal. The Cover Department has been informed. Your trophy case contains 1 (one) Certified Banana Engineer. <a href="#/r/potassium">r/potassium</a> is pinned for you.<div class="meta" style="color:#1c1c1c99">(personalised front page · <a href="?for=none">reset</a>)</div></div>`;
  if(!sessionStorage.bp_lee){sessionStorage.bp_lee=1;setTimeout(()=>bananaRain(60),500)}}
 if(f==="leon"){trophy("leon");
  h+=`<div class="banner-for leon"><div style="font-size:20px">🤖 Welcome back, Leon.</div>Rogue has filed ${RNG("leon"+todayKey()).int(12,99)} tickets about your visit. All urgent. All P0. <a href="#/r/leonsarmy">r/leonsarmy</a> is pinned for you.<div class="meta" style="color:#1c1c1c99">(personalised front page · <a href="?for=none">reset</a>)</div></div>`}
 if(bd){trophy("birthday");h+=`<div class="banner-for bd"><div style="font-size:20px">🎂 Happy birthday, Leon!</div>Cake request: pending approval. Rogue has opened a ticket about your birthday. The ticket has a sub-ticket.${!sessionStorage.bp_bd?"":""}</div>`;if(!sessionStorage.bp_bd){sessionStorage.bp_bd=1;setTimeout(confetti,500)}}
 if(bday){h+=`<div class="banner-for day"><div style="font-size:20px">🍌 It's Banana Day.</div>Date: classified. Quantity: yes. Lee has been warned. Bring a peel.</div>`;if(!sessionStorage.bp_day){sessionStorage.bp_day=1;setTimeout(()=>bananaRain(60),500)}}
 return h}

function viewPost(id){
 if(/^real\.\d+$/.test(id))return BOB.viewPost(id.slice(5));
 const p=genPost(id);if(!SUBS[p.sub]&&!OWN[id])return view404();
 stat("threads");if(ST.threads>=10)trophy("threads10");if(p.bs)trophy("bsotd");if(p.sub==="potassium")trophy("banana");
 document.title=p.title.slice(0,70)+" · bunchofbullshit";
 app.innerHTML=`<div class="crumb"><a href="#/">r/all</a> › <a href="${ls(p.sub)}">r/${p.sub}</a></div><div id="pc"></div>
 <div class="pcard cbox"><b>Comment as u/you</b><textarea id="cin" rows="3" placeholder="What are your thoughts? (They'll be removed.)"></textarea><button class="btn" id="csend">Comment</button></div>
 <div class="tabs" id="csort"></div><div class="comments" id="cl"></div><div id="cmore"></div>`;
 $("#pc").appendChild(postCard(p,{detail:true}));
 const sorts=[["best","Best"],["top","Top"],["new","New"],["con","Controversial"],["qa","Q&A"]];let sm="best";
 const total=p.comments;let loaded=[];const spc=specialComments(p);
 const first=Math.min(total,8);loaded=spc.concat(genComments(p,"",0,0,first));let nextIdx=first;
 const my=(MYCOM[id]||[]).map((t,i)=>({id:"me"+i,depth:0,score:1,ageH:.01,text:t,user:"you",me:true,kids:0,del:false}));
 const cl=$("#cl"),cm=$("#cmore");
 function render(){
  cl.innerHTML="";if(!loaded.length&&!my.length)cl.innerHTML=`<div class="meta" style="padding:10px">No comments yet. Be the first to be wrong.</div>`;
  let arr=loaded.slice();
  if(sm==="top")arr.sort((a,b)=>b.score-a.score);else if(sm==="new")arr.sort((a,b)=>a.ageH-b.ageH);else if(sm==="con")arr.sort((a,b)=>Math.abs(a.score)-Math.abs(b.score));else if(sm==="qa")arr.sort((a,b)=>(b.kids>0)-(a.kids>0)||(b.op?1:0)-(a.op?1:0));
  arr=arr.sort((a,b)=>(b.sticky?1:0)-(a.sticky?1:0));
  my.forEach(c=>cl.appendChild(commentEl(p,c)));arr.forEach(c=>cl.appendChild(commentEl(p,c)));
  const rest=total-nextIdx;cm.innerHTML=rest>0?`<div class="loadmore" id="lm">⬇ load more comments (${fmt(rest)} left, most of them wrong)</div>`:"";
  const lm=$("#lm");if(lm)lm.onclick=()=>{const n=Math.min(8,rest);loaded=loaded.concat(genComments(p,"",0,nextIdx,n));nextIdx+=n;render()}};
 $("#csort").innerHTML=sorts.map(s=>`<span class="tab${s[0]===sm?" on":""}" data-k="${s[0]}">${s[1]}</span>`).join("");
 $("#csort").querySelectorAll(".tab").forEach(t=>t.onclick=()=>{sm=t.dataset.k;$("#csort").querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===t));render();toast("Comments sorted by "+t.textContent+". Order is meaningless.")});
 $("#csend").onclick=()=>{const t=$("#cin").value.trim();if(!t)return toast("Even bullshit needs words.");
  MYCOM[id]=(MYCOM[id]||[]).concat(t).slice(-30);LS.set("bcom",MYCOM);my.unshift({id:"me"+my.length,depth:0,score:1,ageH:.01,text:t,user:"you",me:true,kids:0,del:false});$("#cin").value="";render();addK(1);stat("mycom");
  setTimeout(()=>{const b={id:"bot",depth:0,score:RND.int(-5,500),ageH:.02,text:fill(RND.pick(REPLY_BOT),RND),user:RND.pick(["raccoon_mod_1","raccoon_mod_2","VP_Quality_Whiskers"]),mod:true,kids:0,del:false};cl.insertBefore(commentEl(p,b),cl.firstChild.nextSibling||null);},1400);
  toast("Comment posted. Only you can see it. (A raccoon is reading it.)")};
 render();if(typeof haggleThreadHook==="function")haggleThreadHook(p);setSide(p.sub)}

function viewUser(name,skip){
 if(!skip&&userKey(name)!=="you"){BOB.viewUser(name,false).then(ok=>{if(ok===false)viewUser(name,true)});return}
 const u=genUser(name);const you=userKey(name)==="you";
 const kk=you?karma:u.postK+u.comK;stat("profiles");
 if(userKey(name)==="lee"){trophy("lee")}if(userKey(name)==="leon"){trophy("leon")}if(userKey(name)==="rogue"){trophy("rogue")}
 document.title="u/"+u.name+" · bunchofbullshit";
 const myTr=Object.keys(TR).map(k=>TROPHIES[k]?TROPHIES[k][0]+" "+TROPHIES[k][1]:"");
 const tr=you?(myTr.length?myTr:["🍼 Newbie"]):u.trophies;
 const postsHtml=you?"":"";
 app.innerHTML=`<div class="pcard"><div class="profile"><div class="avatar">${you?"🫵":emojiFor(u.name)}</div><div><h1>u/${esc(u.name)}</h1><div class="meta">${fmt(kk)} bullshit karma · ${you?fmt(karma):fmt(u.postK)} post · ${you?"0":fmt(u.comK)} comment · Cake day: ${esc(you?"today (probably)":u.cake)}</div><p>${esc(you?"You. Probably. Or a very convincing impostor.":u.bio)}</p></div></div>
 <div class="chips">${tr.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div></div>
 <div class="tabs"><span class="tab on" data-v="p">Posts</span><span class="tab" data-v="c">Comments</span></div><div id="ulist"></div>`;
 const ul=$("#ulist");
 function showP(){ul.innerHTML="";if(you){if(!MYPOSTS.length)ul.innerHTML=`<div class="pcard meta">You haven't posted anything. Press "+ Post". Nobody will see it. Like real life.</div>`;MYPOSTS.forEach(p=>ul.appendChild(postCard(p)));return}
  u.posts.forEach(pid=>{const p=genPost(pid);p.user=u.name;ul.appendChild(postCard(p))})}
 function showC(){ul.innerHTML=(you?[]:u.comments).map(c=>`<div class="pcard"><div class="meta">commented on r/${c.on} · ${c.ts} ago</div><div class="txt">${esc(c.t)}</div></div>`).join("")||`<div class="pcard meta">No comments. Silence is also bullshit.</div>`}
 showP();app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{app.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===t));t.dataset.v==="p"?showP():showC()});
 setSide("")}

function viewSubs(){
 document.title="Communities · bunchofbullshit";
 const ids=SUBLIST.slice();if(FOR()==="lee")ids.push("potassium");if(FOR()==="leon")ids.push("leonsarmy");
 app.innerHTML=`<div class="pcard"><h1>Communities</h1><div class="meta">${SUBLIST.length} public communities. (There are rumours of others.)</div></div>`+ids.map(s=>`<div class="subcard" data-s="${s}"><div class="se">${SUBS[s].e}</div><div><b>r/${s}</b> <span class="meta">· ${members(s)}k members</span><div class="meta">${esc(SUBS[s].d)}</div></div></div>`).join("");
 app.querySelectorAll(".subcard").forEach(c=>c.onclick=()=>go("/r/"+c.dataset.s));setSide("")}

function viewWiki(){
 trophy("wiki");document.title="Wiki · bunchofbullshit";
 app.innerHTML=`<div class="pcard"><h1>📚 Wiki & FAQ</h1><div class="meta">Last edited by a raccoon, ${RNG("w"+todayKey()).int(2,50)} minutes ago.</div></div>`+WIKI.map((w,i)=>`<div class="pcard" id="w${i}"><h2>${esc(w[0])}</h2><div class="txt">${esc(w[1])}</div></div>`).join("");setSide("")}

function viewModlog(){
 trophy("modlog");document.title="Mod log · bunchofbullshit";let page=0;
 app.innerHTML=`<div class="pcard"><h1>🕵️ Moderator log</h1><div class="meta"><b>Satire.</b> Every action taken by the three raccoons (two are coats) and the canteen aunties. All entries are generated and made up; real moderation happens elsewhere and is boring. Refreshes daily.</div><table class="t" id="mt"><tr><th>When</th><th>Mod</th><th>Action</th><th>Reason</th></tr></table><div class="loadmore" id="mm">⬇ older entries</div></div>`;
 function add(){const pg=page++;modXEntries(pg).concat(modLog(pg)).forEach(l=>{const tr=document.createElement("tr");tr.innerHTML=`<td>${l.ago}</td><td><a href="${lu(l.mod)}">u/${l.mod}</a></td><td>${esc(l.act)} ${esc(l.tgt)}</td><td>${esc(l.why)}</td>`;$("#mt").appendChild(tr)})}
 add();$("#mm").onclick=add;setSide("")}

function viewLeader(tab){
 tab=tab||"users";document.title="Leaderboard · bunchofbullshit";
 const names=USERS.concat(Object.keys(CHARS).filter(k=>!/^(duck|the_quiet)/.test(k)));
 const rows=Array.from(new Set(names)).map(n=>{const c=charOf(n);const k=c?c.karma[0]+c.karma[1]:RNG("lb|"+n).int(500,90000);return[n,k]}).sort((a,b)=>b[1]-a[1]).slice(0,25);
 let body="";
 if(tab==="users")body=`<table class="t"><tr><th>#</th><th>User</th><th>Karma</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td><a href="${lu(r[0])}">u/${esc(r[0])}</a></td><td>${fmt(r[1])}</td></tr>`).join("")}<tr><td>${RNG("you"+todayKey()).int(4000,9000)}</td><td><a href="#/u/you">u/you</a></td><td>${fmt(karma)}</td></tr></table>`;
 else if(tab==="subs"){const ss=SUBLIST.slice().sort((a,b)=>members(b)-members(a));body=`<table class="t"><tr><th>#</th><th>Community</th><th>Members</th></tr>${ss.map((s,i)=>`<tr><td>${i+1}</td><td><a href="${ls(s)}">${SUBS[s].e} r/${s}</a></td><td>${members(s)}k</td></tr>`).join("")}</table>`}
 else{const ids=[bsotdId()].concat(Array.from({length:12},(_,i)=>postId(RNG("lp|"+todayKey()+i).pick(SUBLIST),`top~${todayKey()}~${i}`)));
  body=`<table class="t"><tr><th>#</th><th>Post</th><th>Score</th></tr>${ids.map((id,i)=>{const p=genPost(id);return `<tr><td>${i+1}</td><td><a href="${lp(id)}">${esc(p.title)}</a><div class="meta">r/${p.sub}</div></td><td>${fmt(p.bs?99999:p.score)}</td></tr>`}).join("")}</table>`}
 app.innerHTML=`<div class="pcard"><h1>🏆 Leaderboard</h1><div class="meta">All numbers are bullshit karma and are worth nothing.</div></div><div class="tabs">${[["users","Users"],["subs","Communities"],["posts","Posts today"]].map(t=>`<span class="tab${t[0]===tab?" on":""}" data-t="${t[0]}">${t[1]}</span>`).join("")}</div><div class="pcard">${body}</div>`;
 app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>viewLeader(t.dataset.t));setSide("")}

function viewTrophies(){
 document.title="Trophies · bunchofbullshit";const keys=Object.keys(TROPHIES);const got=keys.filter(k=>TR[k]).length;
 app.innerHTML=`<div class="pcard"><h1>🏆 Trophies</h1><div class="meta">${got} of ${keys.length} unlocked. Some are secret. We can't tell you which. Stored in your browser only.</div></div><div class="trophy-grid">${keys.map(k=>{const t=TROPHIES[k];const has=!!TR[k];
  if(!has&&t[3])return `<div class="off"><b>❓ ???</b><div class="meta">Secret trophy. (Hint: ${k==="banana"?"say the word":k==="konami"?"you know the code":k==="rogue"?"ask the agent":k==="lee"?"read the footer":k==="leon"?"find the army":k==="birthday"?"cake":k==="witching"?"stay up":k==="erledigt"?"German for done":k==="chineseay"?"a book":"try typing things"})</div></div>`;
  return `<div class="${has?"":"off"}"><b>${t[0]} ${esc(t[1])}</b><div class="meta">${esc(t[2])}</div></div>`}).join("")}</div>`;setSide("")}

let chatBot="raccoon";const chatLog={};
function viewChat(){
 document.title="Chat · bunchofbullshit";
 app.innerHTML=`<div class="pcard"><h1>💬 Chat with the bots</h1><div class="meta">They don't understand you. They answer anyway.</div><div class="chips" id="bots">${Object.keys(BOTS).map(k=>`<span class="chip${k===chatBot?" on":""}" data-b="${k}">${BOTS[k].e} ${BOTS[k].n}</span>`).join("")}</div><div class="chat" id="chat"></div><input class="chatin" id="chatin" placeholder="Say something (they'll ignore it)" autocomplete="off"></div>`;
 function draw(){const c=$("#chat");const L=chatLog[chatBot]||(chatLog[chatBot]=[["bot",BOTS[chatBot].hello]]);c.innerHTML=L.map(m=>`<div class="msg ${m[0]}">${m[0]==="bot"?BOTS[chatBot].e+" ":""}${esc(m[1])}</div>`).join("");c.scrollTop=c.scrollHeight}
 app.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{chatBot=c.dataset.b;app.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===c));draw()});
 $("#chatin").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const t=e.target.value.trim();if(!t)return;e.target.value="";const L=chatLog[chatBot]||(chatLog[chatBot]=[]);L.push(["me",t]);draw();trophy("chat");
  const w=wordEgg(t);
  setTimeout(()=>{let r;if(chatBot==="rogue"){const tid="RGE-"+RND.int(1000,9999);r=`Ticket ${tid} created: "${t.slice(0,60)}"\n→ assigned to Rogue\n→ escalated to Rogue (Tier 2)\n→ escalated to Rogue (Tier 3)\n→ Erledigt.\n(Ticket re-opened by Rogue.)`;trophy("rogue")}
   else{const hit=BOT_KEYS.find(k=>k[0].test(t));r=hit&&RND.chance(.7)?hit[1]:RND.pick(BOTS[chatBot].lines)}
   L.push(["bot",r]);draw()},500+Math.random()*700)});
 draw();setSide("")}

function viewSearch(q){
 q=(q||"").slice(0,40);document.title="Search: "+q+" · bunchofbullshit";trophy("search");
 const msg=searchEgg(q);if(msg==="redirect")return;
 app.innerHTML=`<div class="pcard"><h1>Found ${RND.int(3,9)} million results for "${esc(q)}"</h1><div class="meta">All bullshit. Results below are for illustration only.</div>${msg?`<p>${msg}</p>`:""}
 <div class="meta">Communities: ${SUBLIST.filter(s=>(s+SUBS[s].d).toLowerCase().includes(q.toLowerCase())).slice(0,6).map(s=>`<a href="${ls(s)}">r/${s}</a>`).join(" · ")||"none (suspicious)"} · Users: <a href="${lu(q||"nobody")}">u/${esc(q||"nobody")}</a></div></div><div id="feed"></div>`;
 const f=$("#feed");for(let i=0;i<10;i++){const s=RNG("sq|"+q+i).pick(SUBLIST);const p=genPost(postId(s,`q~${encodeURIComponent(q)}~${i}`));f.appendChild(postCard(p))}
 setSide("")}

function view404(){
 trophy("lost");document.title="404 · bunchofbullshit";
 app.innerHTML=`<div class="pcard" style="text-align:center"><div style="font-size:64px">🦝🔦</div><h1>404 — this page was never in the PRD</h1><div class="eg-gun"><span class="zh">滚蛋!</span> <i>gǔndàn</i> — “roll away, egg”. The page rolled away. 🥚💨</div><p>The page you're looking for was removed by a raccoon, moved by a cat, or never existed. The drawing was never updated.</p><p><a href="#/">Back to the front page</a> · <a href="#/subs">Communities</a> · <a href="#/chat">Complain to a bot</a></p><div class="meta">Error code: ${RND.int(100000,999999)}-B (B for bullshit)</div></div>`;setSide("")}

/* ---------- router ---------- */
function go(path,s){location.hash="#"+path+(s&&s!=="hot"?"?s="+s:"")}
function route(){
 const raw=location.hash.slice(1)||"/";const qi=raw.indexOf("?");const path=qi<0?raw:raw.slice(0,qi);const qs=new URLSearchParams(qi<0?"":raw.slice(qi+1));
 const seg=path.split("/").filter(Boolean).map(decodeURIComponent);
 if(_io){_io.disconnect();_io=null}
 if(typeof ARC!=="undefined")ARC.stop();
 window.scrollTo(0,0);
 const k=seg[0];
 if(!k)return viewFeed("all",qs.get("s"));
 if(k==="r"){const s=seg[1]||"all";if(s==="all")return viewFeed("all",qs.get("s"));if(!SUBS[s])return view404();return viewFeed(s,qs.get("s"))}
 if(k==="p"&&seg[1])return viewPost(seg.slice(1).join("/"));
 if(k==="u"&&seg[1])return viewUser(seg[1]);
 if(k==="subs")return viewSubs();
 if(k==="tools")return viewTools();
 if(k==="tool"&&seg[1])return viewTool(seg[1]);
 if(k==="wiki")return viewWiki();
 if(k==="modlog")return viewModlog();
 if(k==="arcade")return arcRoute(seg);
 if(k==="canteen")return viewCanteen();
 if(k==="haggle")return viewHaggle();
 if(k==="eggs")return viewEggs();
 if(k==="leaderboard")return viewLeader(qs.get("t"));
 if(k==="trophies")return viewTrophies();
 if(k==="chat")return viewChat();
 if(k==="search")return viewSearch(qs.get("q"));
 if(typeof atlasRoute==="function"&&atlasRoute(k,seg))return;
 if(typeof r20Route==="function"&&r20Route(k,seg))return;
 if(typeof r22Route==="function"&&r22Route(k,seg))return;
 if(typeof r23Route==="function"&&r23Route(k,seg))return;
 if(typeof r24Route==="function"&&r24Route(k,seg))return;
 if(typeof r25Route==="function"&&r25Route(k,seg))return;
 if(typeof r26Route==="function"&&r26Route(k,seg))return;
 if(typeof r27Route==="function"&&r27Route(k,seg))return;
 if(typeof r28Route==="function"&&r28Route(k,seg))return;
 if(typeof r29Route==="function"&&r29Route(k,seg))return;
 if(typeof r30Route==="function"&&r30Route(k,seg))return;
 if(typeof r19eRoute==="function"&&r19eRoute(k,seg))return;
 if(typeof r19bRoute==="function"&&r19bRoute(k,seg))return;
 if(typeof r18Route==="function"&&r18Route(k,seg))return;
 if(typeof r17Route==="function"&&r17Route(k,seg))return;
 if(typeof r12Route==="function"&&r12Route(k,seg))return;
 if(typeof r11Route==="function"&&r11Route(k,seg))return;
 if(typeof r10Route==="function"&&r10Route(k,seg))return;
 if(typeof r9Route==="function"&&r9Route(k,seg))return;
 if(BOB.route(k,seg))return;
 return view404()}
window.addEventListener("hashchange",route);

/* ---------- boot ---------- */
(function boot(){
 const f=FOR();
 const tk=TICKER.concat(f==="lee"?TICKER_LEE:f==="leon"?TICKER_LEON.map(t=>fill(t,RND)):[]);
 $("#ticker").textContent=tk.map(t=>"🐂 "+t).join("     ·     ");
 setK();
 const th=document.documentElement.dataset.theme;$("#themebtn").textContent=th==="dark"?"☀️":"🌙";
 $("#themebtn").onclick=()=>{const d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;localStorage.btheme=d;$("#themebtn").textContent=d==="dark"?"☀️":"🌙";if(d==="dark")trophy("dark");toast(d==="dark"?"Dark mode. The bullshit is now harder to see.":"Light mode. Bullshit everywhere.")};
 $("#logo").addEventListener("click",()=>{if(location.hash.length>2)go("/")});
 $("#arcbtn").onclick=()=>go("/arcade");$("#ktvbtn").onclick=ktvStart;$("#chatbtn").onclick=()=>go("/chat");$("#trbtn").onclick=()=>go("/trophies");
 $("#hint1").onclick=()=>{trophy("lee");bananaRain(30);toast("🍌 Lee knows. Say the word. (Hint: it's a mineral.)",3500)};
 $("#hint2").onclick=()=>ticketPops();
 $("#q").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.value.trim()){const q=e.target.value.trim();e.target.blur();go("/search?q="+encodeURIComponent(q).replace(/%2F/g,"/"))}});
 /* post modal */
 $("#ps").innerHTML=SUBLIST.map(s=>`<option value="${s}">${SUBS[s].e} r/${s}</option>`).join("");
 $("#postbtn").onclick=()=>{const m=location.hash.match(/#\/r\/([^/?]+)/);if(m&&SUBS[m[1]]&&!SUBS[m[1]].hidden)$("#ps").value=m[1];$("#pnote").innerHTML=BOB.me?"✅ This is a <b>real</b> post: other members and bots can see it. Rules: <a href='#/rules'>read them</a>.":"🔒 Not signed in: this post is stored in your own browser only (the old way). <a href='#/join'>Join with an invite</a> to post for real.";$("#modal").classList.add("show")};
 $("#pcancel").onclick=()=>$("#modal").classList.remove("show");
 $("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")});
 $("#psubmit").onclick=()=>{const t=$("#pt").value.trim();if(!t)return toast("Even bullshit needs a title.");
  if(BOB.me)return BOB.submitPost($("#ps").value,t,$("#pb").value);
  const id=postId("own","you"+Date.now());const p={id,sub:$("#ps").value,kind:"text",title:t,body:$("#pb").value,user:"you",score:1,ratio:1,comments:0,ageH:.01,aw:"",flair:"OC",img:null};
  OWN[id]=p;MYPOSTS.unshift(p);LS.set("bposts2",MYPOSTS.slice(0,50));$("#modal").classList.remove("show");$("#pt").value="";$("#pb").value="";addK(1);trophy("post1");toast("Posted. Only you can see it. Like a diary, but dumber.");go("/r/"+p.sub)};
 if(typeof r9Boot==="function")r9Boot();
 _scrollIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){_scrollIO.unobserve(e.target);stat("scroll");checkScroll()}}),{threshold:.5});
 /* shared link from v1 (?bs=title) */
 const bs=qp("bs");
 route();
 if(bs){const f=$("#feed");if(f)f.prepend(postCard({id:"all.shared"+H(bs),sub:"all",kind:"text",title:bs.slice(0,150),body:"(someone shared this with you. we're sorry.)",user:RND.pick(USERS),score:RND.int(100,9000),ratio:.8,comments:RND.int(1,900),ageH:3,aw:"🏆",flair:"OC",img:"🐂"}))}
})();
