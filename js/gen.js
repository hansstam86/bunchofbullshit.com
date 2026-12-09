/* generators: deterministic (seeded) so every link shows the same bullshit */
function H(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^h>>>16)>>>0}
function RNG(seed){let a=typeof seed==="string"?H(seed):seed>>>0;const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.pick=arr=>arr[Math.floor(f()*arr.length)];f.int=(x,y)=>x+Math.floor(f()*(y-x+1));f.chance=p=>f()<p;return f}
const RND=RNG(Date.now()%2147483647); // for non-deterministic UI stuff
const ALLSUBS=()=>SUBLIST;
function fill(tpl,r){
 let s=tpl.replace(/\{([a-zA-Z_]+)(?::(-?\d+)-(\d+))?\}/g,(m,k,a,b)=>{
  if(k==="n"&&a!==undefined)return String(r.int(+a,+b));
  if(k==="user")return r.pick(USERS);
  if(k==="sub")return r.pick(SUBLIST);
  if(k==="tid")return "RGE-"+r.int(1000,9999);
  if(T[k])return r.pick(T[k]);
  return m});
 return s.replace(/\b(a|A) (?=[aeiouAEIOU])(?!usb|USB|uni|use|eu|EU|one|ubi|Uni)/g,(m,x)=>x+"n ")
}
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function ageStr(h){
 if(h<0)return "in the future";if(h<1/60*5)return "just now";
 if(h<1)return Math.max(1,Math.round(h*60))+" min";
 if(h<24)return Math.round(h)+" hours";
 if(h<24*60)return Math.round(h/24)+" days";
 if(h<24*365*2)return Math.round(h/(24*30))+" months";
 return Math.round(h/(24*365))+" years"}
function fmt(v){return Math.abs(v)>=1000?(v/1000).toFixed(1).replace(/\.0$/,"")+"k":String(v)}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c])}
function userKey(n){return String(n||"").toLowerCase()}
const CHARKEY={};Object.keys(CHARS).forEach(k=>CHARKEY[k.toLowerCase()]=k);
function charOf(n){return CHARS[CHARKEY[userKey(n)]]||null}
function charName(n){return CHARKEY[userKey(n)]||n}
function pickUser(r,sd){
 const chars=(sd&&sd.chars)||[];
 if(chars.length&&r.chance(.18))return r.pick(chars);
 if(r.chance(.04))return r.pick(["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3","VP_Quality_Whiskers","golden_sample_gary"]);
 return r.pick(USERS)}

/* ---- posts ---- */
function postId(sub,key){return sub+"."+key}
function parseId(id){const i=id.indexOf(".");return{sub:id.slice(0,i),key:id.slice(i+1)}}
function genPost(id){
 const own=OWN[id];if(own)return own;
 const sp=SPECIAL[id];
 let {sub,key}=parseId(id);const r=RNG("p|"+id);
 if(sub==="all")sub=r.pick(SUBLIST);
 const sd=SUBS[sub]||SUBS.raccoonmods;
 if(sp){return {id,sub:sp.sub,kind:sp.ticket?"ticket":"text",title:sp.title,body:sp.body,user:sp.user,score:sp.score,comments:sp.comments,ageH:24*r.int(2,40),aw:sp.aw||"",flair:sp.flair,pinned:sp.pinned,ratio:.97,img:null,sp,ticket:sp.ticket?Object.assign({},sp.ticket,{steps:ticketSteps(r)}):null}}
 let kind="text";const roll=r();
 if(sd.ticket)kind="ticket";
 else if(roll<.07)kind="poll";else if(roll<.12)kind="ama";else if(roll<.40)kind="img";
 let title,body="";
 const bn=key.startsWith("bn"),rc=key.startsWith("rc"),bs=key.startsWith("bsotd");
 const qm=key.match(/^q~([^~]*)~/);
 if(qm){title=r.pick(SEARCHT).replace(/\{q\}/g,decodeURIComponent(qm[1]));kind="text"}
 else if(bn){title=r.pick(BANANA_TITLES);kind=r.chance(.5)?"img":"text"}
 else if(rc){title=r.pick(RACCOON_TITLES)}
 else if(kind==="poll"){const q=r.pick(POLLQ);title="Poll: "+q[0];}
 else if(kind==="ama"){title=r.pick([`I am a {noun}. AMA`,`I'm a {adj} {noun}. Ask me anything`,`IAmA {pers}. AMA (answers are lies)`,`I've worked at a {noun} factory for {n:2-40} years. AMA`,`I'm the raccoon who runs this sub. AMA`])}
 else if(kind==="ticket"){title=r.pick(sd.titles.concat(TICKET_TITLES))}
 else title=r.chance(.58)?r.pick(sd.titles):r.pick(TITLES);
 title=qm?title:fill(title,r);
 if(kind!=="poll"&&kind!=="ama"){body=fill(r.chance(.75)?r.pick(sd.bodies):r.pick(BODIES),r)}
 else if(kind==="ama")body="Ask me anything. I'll answer some. Probably.";
 else if(kind==="poll")body="";
 let user;const by=key.match(/^by~([^~]+)~/);
 if(by)user=decodeURIComponent(by[1]);else if(rc)user=r.pick(["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3"]);else if(sd.modOnly)user=r.pick(sd.chars);else user=pickUser(r,sd);
 if(bs){kind="text"}
 if(bs){const pool=(typeof TM_BS!=="undefined"?TM_BS:[]).concat(typeof BS5!=="undefined"?BS5:[]);if(pool.length&&r.chance(.4))title=r.pick(pool).replace(/^Bullshit of the Day: /,"")}
 if(bs&&typeof BS_DATED!=="undefined"){const dm=key.match(/bsotd~(\d{4}-\d\d-\d\d)/);if(dm&&BS_DATED[dm[1]])title=BS_DATED[dm[1]]}
 let score=Math.floor(Math.pow(r(),3)*48000)-(r.chance(.06)?r.int(1,60):0);
 if(bs||rc)score=r.int(20000,99000);
 const ratio=.3+r()*.7;
 const comments=Math.floor(Math.pow(r(),2.5)*4200);
 let ageH=Math.pow(r(),2.2)*24*30*14;if(r.chance(.02))ageH=-r.int(1,5000);if(bs)ageH=r.int(2,20);
 const aw=r.chance(.4)?Array.from({length:r.int(1,4)},()=>r.pick(AWARDS)).join(""):"";
 const img=(kind==="img"||bn&&kind==="img"||bs)?r.pick(EMOJI):null;
 const flair=rc?"Mod Pick":bs?"Bullshit of the Day":r.pick(sd.flairs.concat(FLAIRS));
 const P={id,sub,kind,title,body,user,score,ratio,comments,ageH,aw,img,flair,pinned:rc,bs};
 if(kind==="poll"){const q=POLLQ.find(x=>"Poll: "+x[0]===title)||POLLQ[0];P.poll={opts:q[1],pcts:pollPcts(r,q[1].length),note:fill(r.pick(POLL_NOTES),r)}}
 if(kind==="ticket"){P.ticket={id:"RGE-"+r.int(1000,9999),status:fill(r.pick(T.status),r),pri:r.pick(["P0 (it's always P0)","P0","P0 (urgent)","P0 (urgenter)"]),who:r.pick(["Leon","visitor","u/"+r.pick(USERS)]),steps:ticketSteps(r)}}
 return P}
function pollPcts(r,n){let a=Array.from({length:n},()=>r.int(5,60));if(r.chance(.2)){return a} // occasionally >100%
 const s=a.reduce((x,y)=>x+y,0);return a.map(v=>Math.round(v*100/s))}
function ticketSteps(r){const n=r.int(5,9);const out=[];let t=r.int(1,23)*60;
 for(let i=0;i<n;i++){const s=fill(i===0?TICKET_STEPS[0]:i===n-1?TICKET_STEPS[11]:r.pick(TICKET_STEPS.slice(1,11)),r);out.push([`${String(8+Math.floor(t/60)%16).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`,s]);t+=r.int(1,40)}
 return out}

/* ---- feed windows ---- */
function feedWindow(sub,w,mode){
 const r=RNG(`f|${sub}|${w}|${mode}`);const out=[];
 const FORK=FOR();
 for(let i=0;i<24;i++){
  let s=sub;
  if(sub==="all"){
   s=r.pick(SUBLIST);
   if(FORK==="lee"&&r.chance(.18))s="potassium";
   if(FORK==="leon"&&r.chance(.18))s="leonsarmy";
   if(r.chance(.04))s="raccoonmods";
  }
  const pre=mode==="banana"?"bn":mode==="raccoon"?"rc":"";
  const id=postId(s,`${pre}${w}x${i}`);
  out.push(genPost(id));
 }
 if(mode==="banana"&&sub==="all"){/* all banana */}
 const now=1;
 const sc=p=>{
  switch(mode){
   case"new":return -(p.ageH+w*40);
   case"top":case"raccoon":return p.score;
   case"con":return -Math.abs(p.ratio-.5)*100000+p.comments;
   default:return p.score/Math.pow(2+Math.max(0,p.ageH)/6,1.5)};
 };
 out.sort((a,b)=>sc(b)-sc(a));
 if(mode==="new"){out.forEach((p,i)=>{p.ageH=Math.max(.02,i*.4+w*30*.4+Math.abs(p.ageH%3))})}
 return out}

/* ---- comments ---- */
function genComments(post,pid,depth,offset,count){
 const out=[];const sd=SUBS[post.sub]||SUBS.raccoonmods;
 for(let i=offset;i<offset+count;i++){
  const cid=pid===""?String(i):pid+"."+i;
  const r=RNG(`c|${post.id}|${cid}`);
  let c={id:cid,depth,score:Math.floor((r()-.15)*r()*9999),ageH:Math.abs(r()*24*r.int(1,200)),text:"",user:pickUser(r,sd),kids:0,op:false,mod:false,del:false,edited:false,sticky:false};
  c.kids=depth>=3?0:(r.chance(.45)?r.int(1,depth===0?5:3):0);
  if(post.kind==="ama"&&depth===0){c.text=fill(r.pick(AMA_Q),r);c.kids=1;c.ama=true}
  else if(post.kind==="ama"&&depth===1){c.text=fill(r.pick(AMA_A),r);c.user=post.user;c.op=true;c.kids=r.chance(.5)?1:0}
  else{
   const roll=r();
   if(depth===0&&i===0&&r.chance(.35)){c.text=fill(r.pick(MOD_NOTES),r);c.user=r.pick(["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3"]);c.mod=true;c.sticky=true;c.score=r.int(300,9999)}
   else if(roll<.06){c.text=fill(r.pick(DEL),r);c.user="[deleted]";c.del=true;c.kids=Math.min(c.kids,2)}
   else if(depth>0&&roll<.22){c.text=fill(r.pick(OP_REPLIES),r);c.user=post.user;c.op=true}
   else if(roll<.38){const ch=charOf(c.user);c.text=fill(ch&&ch.lines.length&&r.chance(.7)?r.pick(ch.lines):r.pick(COMMENTS),r)}
   else if(roll<.72){c.text=fill(r.pick(sd.comments),r)}
   else c.text=fill(r.pick(COMMENTS),r);
   if(!c.del&&!c.op&&!c.mod&&r.chance(.1)){c.text+="\n\n"+fill(r.pick(EDITS),r);c.edited=true}
  }
  out.push(c)
 }
 return out}
function specialComments(post){
 const sp=post.sp;if(!sp||!sp.cm)return[];const out=[];
 sp.cm.forEach((c,i)=>{out.push({id:"s"+i,depth:0,score:H(c.t)%9000+500,ageH:50+i*3,text:c.t,user:c.u,fixed:c.k||[],kids:(c.k||[]).length,op:c.u===post.user,del:false,mod:/raccoon_mod/.test(c.u),sticky:false,edited:false})});
 return out}

/* ---- users ---- */
function genUser(name){
 const nm=charName(name);const ch=charOf(nm);const r=RNG("u|"+userKey(nm));
 const u={name:nm,char:!!ch};
 u.postK=ch?ch.karma[0]:r.int(1,90000);u.comK=ch?ch.karma[1]:r.int(1,60000);
 u.cake=ch?ch.cake:`${r.int(2018,2026)}-${String(r.int(1,12)).padStart(2,"0")}-${String(r.int(1,28)).padStart(2,"0")}`;
 u.bio=ch&&ch.bio?ch.bio:r.pick([`Mostly harmless. Mostly.`,`I like {noun}s and I don't care who knows.`,`Professional {noun} watcher.`,`My {noun} is better than yours.`,`Ask me about {noun}s. Don't.`,`Here for the bullshit. Staying for the bullshit.`,`Not a bot. (Beep.)`,`I came for the {noun}, I stayed for the {noun}.`].map(x=>fill(x,r)));
 const tp=["🐂 Bullshit Member","🍼 Newbie","🍌 Banana Fan","🔥 Hot Take","🪤 Fell For It","🦝 Raccoon Fan","📦 MOQ Enjoyer","🥇 Golden","🧯 Fire Marshal","🛠️ Maker"];
 u.trophies=(ch?ch.trophies:[]).concat(Array.from({length:r.int(2,4)},()=>r.pick(tp))).filter((v,i,a)=>a.indexOf(v)===i);
 u.posts=Array.from({length:8},(_,i)=>{const s=r.pick(SUBLIST);return postId(s,`by~${encodeURIComponent(nm)}~${i}`)});
 if(ch&&ch.lines)u.comments=ch.lines.map((l,i)=>({t:fill(l,r),on:r.pick(SUBLIST),ts:ageStr(r.int(2,6000))}));
 else u.comments=Array.from({length:5},()=>({t:fill(r.pick(COMMENTS),r),on:r.pick(SUBLIST),ts:ageStr(r.int(2,6000))}));
 return u}
const OWN={};

/* bullshit of the day: same for everyone, by date */
function todayKey(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function bsotdId(d){return postId("all","bsotd~"+todayKey(d))}
function modLog(page){
 const r=RNG("modlog|"+todayKey()+"|"+page);const out=[];
 const A=[
  ()=>["removed post",`"${fill(r.pick(TITLES),r)}"`,r.pick(["Too factual","Insufficiently bullshit","Is a banana","Was fine","Spelling correct (suspicious)","Cat's decision","Too accurate","Contained a source"])],
  ()=>["banned",`u/${r.pick(USERS)} for ${r.int(1,999)} days`,r.pick(["Being right","Not bringing chips","Mentioned a fact","Rule 7 (see rule 7)"])],
  ()=>["approved comment",`"${fill(r.pick(COMMENTS),r)}"`,r.pick(["Funny enough","Also fine","We forgot why"])],
  ()=>["locked thread",`"${fill(r.pick(TITLES),r)}"`,r.pick(["Too much love","Too many facts","Cat sat on it"])],
  ()=>["changed sidebar",`Rule ${r.int(1,9)}: "${r.pick(["Facts removed","Facts optional","Still no facts","Facts: ask the cat"])}"`,"Raccoon vote 2–1"],
  ()=>["fed raccoon",`u/raccoon_mod_${r.int(1,3)}`,"Treat (chip)"],
  ()=>["added flair",`"${r.pick(FLAIRS)}" on "${fill(r.pick(TITLES),r)}"`,"Because"],
  ()=>["escalated",`ticket RGE-${r.int(1000,9999)} to Rogue`,"Rogue is Rogue"]
 ];
 for(let i=0;i<30;i++){const a=r.pick(A)();out.push({mod:r.pick(["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3","VP_Quality_Whiskers"]),act:a[0],tgt:a[1],why:a[2],ago:ageStr(i*r.int(1,40)/6+.05)})}
 return out}
