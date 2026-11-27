/* bunchofbullshit — round 11 (A): Shenzhen districts. District map, Coco Park story, Hangover Index, CHZ/PCBA cheese index, Expo Hall Walk, Exit Roulette.
   Client-side only. Affectionate; the joke is on laowai and hardware people. No politics, no real people/businesses. */
Object.assign(TROPHIES,{
 r11_map:["🗺️","District Hopper","Opened the Shenzhen District Map."],
 r11_hqbdot:["✨","The Glowing Dot","Found the HQB dot hidden in Futian."],
 r11_cp:["🍻","Just One Drink","Finished a Coco Park night. It was never just one."],
 r11_cpall:["🌙","14 Ways To 04:00","Found every ending of the Coco Park story."],
 r11_home22:["🏠","Went Home At 22:00","Found the secret ending. Nobody will believe you."],
 r11_hangover:["🤕","Index Checked","Checked the Coco Park Hangover Index."],
 r11_cheese:["🧀","CHZ/PCBA","Opened the Imported Cheese Index."],
 r11_expo:["👟","32k Steps, Bought Nothing","Walked hall 1 to hall 18 at the expo centre without buying anything."],
 r11_exit:["🚪","Wrong Exit","Spun Exit Roulette. It was not your exit."],
 r11_exit10:["🧭","Lives In Exit F","Spun Exit Roulette 10 times."]
});
R9_LINKS.push(["#/szmap","🗺️","Shenzhen District Map"],["#/cocopark","🍻","Just One Drink (Coco Park)"]);

const R11={
 toys:[["#/szmap","🗺️","District Map"],["#/cocopark","🍻","Coco Park: Just One Drink"],["#/hangover","🤕","Coco Park Hangover Index"],["#/cheese","🧀","CHZ/PCBA Cheese Index"],["#/expowalk","👟","Expo Hall Walk Simulator"],["#/exit47","🚪","Exit Roulette (47 exits)"],["#/dafen","🎨","Dafen Your Logo"],["#/tailor","🤵","Luohu Tailor Lead-Time Chart"],["#/urbanvillage","🤝","Mall Countdown + Window Pass"],["#/windowoftheworld","🗼","Window of the World Gallery"],["#/scanner","🔍","Metro Scanner Toy"],["#/arcade/northsprint","🚄","Shenzhen North Sprint (arcade)"],["#/hqb","🏬","HQB Simulator"],["#/laowaiquiz","🧭","Laowai Quiz"]],
 toyStrip(){return `<div class="pcard"><div class="meta">Shenzhen toys</div><div class="r11toys">${R11.toys.map(t=>`<a class="r11toy" href="${t[0]}">${t[1]} ${t[2]}</a>`).join("")}</div></div>`}
};
function r11Route(k,seg){
 const m={szmap:viewSzMap,cocopark:viewCoco,hangover:viewHangover,cheese:viewCheese,expowalk:viewExpoWalk,exit47:viewExit47,dafen:viewDafen,tailor:viewTailor,urbanvillage:viewUrbanVillage,windowoftheworld:viewWotw,scanner:viewScanner};
 if(m[k]){m[k](seg);return true}return false}

/* ================= SHENZHEN DISTRICT MAP ================= */
const SZD=[
 {id:"nanshan",n:"Nanshan · Shekou",zh:"南山 · 蛇口",c:"#f4a261",p:"M90,250 L170,240 L215,190 L228,262 L195,305 L120,325 L65,300 Z",lx:130,ly:285,
  about:"Sea World, the Minghua ship, brunch, the bubble. Science Park on Line 1. The bay, the park, the selfie sticks, the world's wonders (at 1/3 scale).",
  jokes:["The Shekou bubble: nobody has crossed Nanhai Avenue since a long time ago.","1979 sign says 'time is money'. Boss Wang quotes it. His lead time does not.","Cheese costs more than your PCBA. CHZ/PCBA says so, in the header.","Science Park, 09:00: you exit with someone else's badge.","Shenzhen Bay Park: 10,000 joggers, 10,000 selfie sticks, one Hong Kong."],
  chars:["Sven_of_Shekou","Minghua_Never_Sails","Cheese_Clara","Ferry_Fiona","Badge_Swap_Bo","Selfie_Stick_Sam","Eiffel_Ed"],subs:["shekoububble","minghuaship","timeismoney","cheeseindex","line1crush","szbaypark","windowoftheworld"],
  toys:[["#/cheese","🧀 Cheese Index"],["#/windowoftheworld","🗼 Window of the World gallery"],["#/szmap?badge=1","🪪 Take Line 1 at 09:00 (badge swap)"]],
  dave:"This was a fishing village. (It was a ferry pier. I was here in 2012. The brunch came after the pier. The pier is a menu now.)"},
 {id:"futian",n:"Futian",zh:"福田",c:"#e63946",p:"M215,190 L285,240 L305,292 L255,318 L195,305 L228,262 Z",lx:250,ly:292,
  about:"Huaqiangbei, Coco Park, a metro station with 47 exits, the big towers and the other half of the city that Shekou calls 'the mainland'.",
  jokes:["'Just one drink at Coco Park.' It's 04:00. The Didi is 3.1x. The meeting is at 09:00.","The metro station has 47 exits. None of them is yours. Exit F is a mall.","Huaqiangbei is right there. Which floor? The one with the curtain.","Everyone who lives in Shekou says Futian has too many people."],
  chars:["Barstool_Coco","Exit_F_of_47","Shoebox_Chen","Solution_Guy_5F","RedPen_QC_Zhang"],subs:["cocopark","exit47","huaqiangbei","seg8thfloor"],
  toys:[["#/cocopark","🍻 Coco Park: Just One Drink"],["#/hangover","🤕 Hangover Index"],["#/exit47","🚪 Exit Roulette"],["#/hqb","🏬 HQB Simulator"]],
  dave:"Coco Park wasn't there. Neither was I, to be honest. I got here 'for six months'. The bar I loved has since become a different bar."},
 {id:"luohu",n:"Luohu",zh:"罗湖",c:"#6a4c93",p:"M285,240 L340,205 L380,245 L375,300 L305,292 Z",lx:335,ly:262,
  about:"The old border crossing, the commercial city, the tailors. A suit in two days, with better lead time than any supplier you've ever met.",
  jokes:["Luohu tailor: suit in 2 days. Your PCBA: 6 weeks. The tailor is, honestly, a better supplier.","Border Bernd knows lane 7. Lane 7 knows Bernd.","The tailor measures in 90 seconds. Your supplier measures in quarters."],
  chars:["Tailor_Tam","Border_Bernd","Tomorrow_Tao"],subs:["luohutailors","hongkongborder","visarun"],
  toys:[["#/tailor","🤵 Tailor lead-time chart"]],
  dave:"The border crossing used to be the only way in. Now there are 5. I still use lane 7. Lane 7 remembers me."},
 {id:"baoan",n:"Bao'an",zh:"宝安",c:"#6c757d",p:"M20,110 L120,70 L200,100 L215,190 L170,240 L90,250 L40,200 Z",lx:120,ly:170,
  about:"Where your product actually gets made. Shajing, Fuyong, Songgang. The expo centre with 18 halls. 'Near the airport'.",
  jokes:["Every factory is 'near the airport'. The airport is two hours away.","Fong on line 3 has not seen the sun since 2019. He is very happy.","The expo centre: 18 halls, 32,000 steps, 0 purchases, 61 lanyards.","From hall 9 to hall 10 you need a visa. (Imaginary. Mostly.)"],
  chars:["Airport_Adam","Factory_Ghost_Fong","Expo_Edwin","Boss_Wang"],subs:["baoanfactory","expohall","onlyonehourdrive"],
  toys:[["#/expowalk","👟 Expo Hall Walk Simulator"]],
  dave:"This was all rice paddies. (It was an SMT park in 2012. The only paddies were the ones that came with the canteen.)"},
 {id:"longhua",n:"Longhua",zh:"龙华",c:"#ef476f",p:"M200,100 L265,105 L335,125 L340,205 L285,240 L215,190 Z",lx:270,ly:170,
  about:"Shenzhen North station, where you arrive 40 minutes early and still miss your train. The walk is 3 km. The gate is on a different level of reality.",
  jokes:["Shenzhen North: 40 minutes early, still missed it. The escalator was a rumour.","Gate 7 is in the same city as gate 8. Barely.","Security, ticket gate, escalator, a 'wrong side' trap. And a train that waits for nobody."],
  chars:["North_Nora","Scanner_Sue"],subs:["sznorth","metroscanner","samplesarrivedbroken"],
  toys:[["#/arcade/northsprint","🚄 Shenzhen North Sprint"],["#/scanner","🔍 Metro Scanner Toy"]],
  dave:"They built this station in what used to be a field. It's still a field, but with 3 km of marble in it."},
 {id:"guangming",n:"Guangming",zh:"光明",c:"#2a9d8f",p:"M120,70 L190,25 L270,45 L265,105 L200,100 Z",lx:195,ly:72,
  about:"The green north-west. Farms, parks, science-city dreams. The cows have better lead times than your supplier.",
  jokes:["A district where 'next month' means 'next month' and the cows are on time.","Guangming is the place you go to when you say 'let's get some fresh air'. The air is fine. The Didi is 3x."],
  chars:["Tomorrow_Tao","Auntie_Mei"],subs:["onlyonehourdrive","canteen1130"],toys:[["#/laowaiquiz","🧭 Laowai Quiz"]],
  dave:"I came here once, in 2013. There was a cow. I think it was the same cow."},
 {id:"longgang",n:"Longgang",zh:"龙岗",c:"#e9c46a",p:"M340,205 L335,125 L400,110 L470,130 L500,190 L470,255 L420,285 L375,300 L380,245 Z",lx:425,ly:195,
  about:"Dafen oil-painting village (1,000 Van Goghs a day), handshake buildings, and the moulding factories you call 'only 1 hour away'.",
  jokes:["Dafen: 100% accurate copy, slightly different ear.","The urban village will be a mall next month. It has been next month since 2018.","Hand your neighbour a soldering iron through the window. Mind the gap."],
  chars:["Dafen_Dai","Handshake_Hui","Mould_Mia","Boss_Wang"],subs:["dafenvillage","urbanvillage","mouldtalk","onlyonehourdrive"],
  toys:[["#/dafen","🎨 Dafen Your Logo"],["#/urbanvillage","🤝 Mall Countdown + Window Pass"]],
  dave:"This was all villages! (It still is. They are just taller. Also a mall is coming next month.)"},
 {id:"yantian",n:"Yantian · Dameisha",zh:"盐田 · 大梅沙",c:"#4a90a4",p:"M470,255 L500,190 L560,215 L575,280 L520,330 L440,320 L420,285 Z",lx:505,ly:278,
  about:"The container port, the beaches, the holiday-weekend traffic that turns the coast road into a parking lot with a sea view.",
  jokes:["Dameisha on a holiday is a parking lot with a sea.","The port moves {x} containers a day. Your sample is in a different one.","Typhoon signal 8: the beach is closed, the factory still calls to check on the order."],
  chars:["Mould_Mia","Dave_Since_2012"],subs:["containerstuck","huinantian","shippingcontainers"],toys:[["#/glossary-sz","📖 SZ Glossary"]],
  dave:"Dameisha was empty! (It was empty in 2012 on a Tuesday, in February. Please don't check.)"}
];
function szMapHtml(sel){
 const dots=`<circle cx="255" cy="265" r="4" fill="#ffd60a" id="hqbdot" class="hqdot"><title>?</title></circle><circle cx="255" cy="265" r="9" fill="none" stroke="#ffd60a" class="hqpulse"/>`;
 return `<svg viewBox="0 0 600 380" class="szmap" role="img" aria-label="Stylised hand-drawn map of the districts of Shenzhen (not to scale, not a real map)">
 <rect x="0" y="0" width="600" height="380" rx="12" fill="var(--soft)"/>
 <path d="M0,340 Q80,320 140,350 T300,350 T460,360 T600,340 L600,380 L0,380 Z" fill="#8ecae6" opacity=".6"/>
 <text x="300" y="368" text-anchor="middle" font-size="11" fill="#023e8a" opacity=".7">~~ the bay · Hong Kong is across there · you can see it, don't wave ~~</text>
 ${SZD.map(d=>`<g class="szd${d.id===sel?" on":""}" data-id="${d.id}" tabindex="0" role="button" aria-label="${esc(d.n)}"><path d="${d.p}" fill="${d.c}" fill-opacity=".72" stroke="#1c1c1c" stroke-width="2" stroke-linejoin="round"/><text x="${d.lx}" y="${d.ly}" text-anchor="middle" font-size="13" font-weight="800" fill="#111">${esc(d.n.split(" ·")[0])}</text><text x="${d.lx}" y="${d.ly+15}" text-anchor="middle" font-size="12" fill="#111">${d.zh.split(" ·")[0]}</text></g>`).join("")}
 ${dots}
 <text x="14" y="22" font-size="12" fill="var(--mute)">NORTH ↑ · hand-drawn, not to scale, not a map, do not navigate</text></svg>`}
function viewSzMap(){
 trophy("r11_map");stat("r11map");document.title="Shenzhen District Map · bunchofbullshit";
 const q=new URLSearchParams((location.hash.split("?")[1]||""));
 app.innerHTML=R9.head("🗺️","Shenzhen District Map","Eight districts, 18 insider jokes, one metro card. Click a district. (There is a glowing dot somewhere in Futian. It is probably nothing. It is Huaqiangbei.)")+
 `<div class="pcard"><div id="szm">${szMapHtml("")}</div></div><div id="szp" class="pcard"><div class="meta">Pick a district. Any district. Shekou, you may have to cross a road.</div></div>`+R11.toyStrip();
 setSide("");
 const sel=id=>{
  const d=SZD.find(x=>x.id===id);if(!d)return;const r=RNG("szd|"+id+"|"+R9.dkey(0));
  $("#szm").innerHTML=szMapHtml(id);bind();
  const j=d.jokes.map(x=>x.replace("{x}",r.int(90,140)+"k"));
  $("#szp").innerHTML=`<h2 style="margin:0">${esc(d.n)} <span class="meta">${d.zh}</span></h2><p>${esc(d.about)}</p>
  <h3 class="r11h">😂 Insider jokes</h3><ul>${j.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  <h3 class="r11h">🧑‍🤝‍🧑 Characters</h3><div class="r11chips">${d.chars.map(c=>`<a class="r11chip" href="#/u/${c}">u/${esc(c)}</a>`).join("")}</div>
  <h3 class="r11h">🏘️ Communities</h3><div class="r11chips">${d.subs.map(s=>SUBS[s]?`<a class="r11chip" href="#/r/${s}">${SUBS[s].e} r/${s}</a>`:"").join("")}</div>
  <h3 class="r11h">🕹️ Toys</h3><div class="r11chips">${d.toys.map(t=>`<a class="r11chip" href="${t[0]}">${t[1]}</a>`).join("")}</div>
  <div class="tool-nudge">🕰️ <b>Dave-2012's memory:</b> <i>"${esc(d.dave)}"</i> <span class="meta">— Dave_Since_2012 (came for six months)</span></div>`;
  JUICE.beep(300+SZD.indexOf(d)*60,.06,"triangle",.04)};
 function bind(){
  $("#szm").querySelectorAll(".szd").forEach(g=>{g.onclick=()=>sel(g.dataset.id);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sel(g.dataset.id)}}});
  const dot=$("#hqbdot");if(dot)dot.onclick=e=>{e.stopPropagation();trophy("r11_hqbdot");toast("✨ You found the dot. It's Huaqiangbei. It's always been Huaqiangbei.");setTimeout(()=>{location.hash="#/hqb"},700)}}
 bind();
 if(q.get("badge")){sel("nanshan");setTimeout(()=>r11BadgeSwap(true),400)}}

/* ================= COCO PARK: JUST ONE DRINK ================= */
const CP={
 start:{time:"19:00",t:`You told your supplier: "Let's meet at 09:00 tomorrow." Then a friend texted: "Just one drink at Coco Park?" It is 19:00. A stool is warm. It has been waiting for you.`,c:[["🍺 Just one. One beer. Sit down.","bar1",1],["💧 Just water. Sit and watch the crowd.","water",0],["🕐 Look at the time. 19:02. You have a meeting at 09:00.","clock0",0]]},
 clock0:{time:"19:02",t:`You look at the time. You think about 09:00. You think about your inbox. You think about the stool. The stool is thinking about you.`,c:[["😌 Fine. Water, then ramen.","water",0],["🍺 One beer, to think about it.","bar1",1]]},
 bar1:{time:"20:15",t:`One beer. A man in a Hawaiian shirt taps your shoulder: "Remember me? Dave! 2012!" You don't. He doesn't mind. He's already ordering for both of you.`,c:[["👂 Listen to Dave about the old days","dave",1],["🍺 Order a second 'just one'","bar2",1],["🕗 Check the time. Think about going home.","clock1",0]]},
 water:{time:"20:30",t:`You order water. The bartender nods like a dentist. At the next table, a group is arguing about a MOQ. At the corner a ramen cart steams up the evening. The stool whispers: "Just one."`,c:[["🤝 Join the group at the next table (suppliers!)","suppliers",0],["🍜 Eat first. Always eat first. (Ramen cart)","ramen",0],["📸 Take a photo of the stool","stoolphoto",0]]},
 dave:{time:"21:40",t:`Dave explains the old days: "It was a fishing village. (It wasn't, I came in 2012.) The noodle place was better. It was torn down in a weekend." He buys the next round. He's leaving in March.`,c:[["👂 Keep listening (there are 14 closed restaurants to cover)","end_dave",2],["💃 Escape to the dance floor","dance",1],["🎤 Karaoke! KTV is upstairs!","ktv",1]]},
 bar2:{time:"21:30",t:`Two drinks. A man in a hat appears with a small bottle: "Baijiu. Friend price. Ganbei?" Everyone cheers. Your inner QC inspector writes "Ganbei" in a very small font.`,c:[["🥃 Ganbei!","baijiu",2],["🙅 Politely decline","decline",0],["🍺 Pretend to drink","end_pretend",0]]},
 clock1:{time:"20:20",t:`You decide to go home. You stand up. Three people pull you into a group photo. The photo is excellent. You are in it. You are not going home.`,c:[["📸 Okay. One photo.","end_pulled",1],["🍺 Fine. Second drink.","bar2",1]]},
 suppliers:{time:"21:00",t:`The group are suppliers! They are drinking. They love your idea. "Same same but different!" They have a quote in their pocket. It's on a napkin. The napkin is slightly wet.`,c:[["✍️ Sign an LOI on the napkin","end_napkin",1],["🥇 Insist on a golden sample (right now, at the bar)","end_golden",1],["🥃 Seal it with baijiu","baijiu",2]]},
 ramen:{time:"21:35",t:`Midnight ramen at 21:35. Two bowls on a cart. A cat. The cat judges you gently. The ramen is the best thing that has happened to you this month. The clock on the wall reads 21:50.`,c:[["💸 Pay now and leave. It's 21:55. Go home.","HOME22",0],["🍜 Order the second bowl. Chat with the cat.","end_ramen",0]]},
 stoolphoto:{time:"20:45",t:`You take a photo of the stool. The stool is, you realise, listening. It says: "I've heard 'just one drink' twenty-three thousand times. Want to hear the 'notes' I took?"`,c:[["🪑 Yes. Tell me about the notes.","end_stool",0],["🍜 No. Ramen.","ramen",0]]},
 baijiu:{time:"22:50",t:`52% alcohol. The room goes into slow motion. The man in the hat is your friend. The bartender is your brother. The stool is your confessor.`,c:[["🥃 Another!","end_baijiu",2],["🛑 Quietly pour the next one into a plant","end_plant",0]]},
 decline:{time:"22:00",t:`You decline politely. Offence is taken, gently. They give you a mocktail with 3 umbrellas. It is red. It tastes like an apology and a strawberry.`,c:[["💃 Dance it off","dance",0],["🤝 Talk shop with the suppliers","suppliers",0],["🚶 Take a walk. Home is far. The night is nice.","end_walk",0]]},
 dance:{time:"23:30",t:`The dance floor. You discover you can dance. (You cannot.) The DJ plays a song you've never heard. Everyone knows it. The floor has opinions.`,c:[["💃 Dance until they close","end_dance",2],["🚬 Slip out for a break (you don't smoke)","end_smoke",1]]},
 ktv:{time:"00:30",t:`KTV room 8. The screen picks a song for you: "Seven-minute love ballad (live version)". The tambourine has rings. Someone has ordered a fruit platter.`,c:[["🎤 Sing the ballad","end_ktv",2],["🍌 Choose the banana song instead","end_banana",1]]}
};
const CP_END={
 end_dave:["👂","The Fishing Village Lecture",`You heard about 14 closed restaurants and 3 women who 'got away'. Dave leaves in March. It's 04:00. The Didi is surge-priced. Dave's last words: "It was a fishing village."`,62],
 end_napkin:["🧻","The Napkin LOI",`You signed a letter of intent on a napkin. At 09:00 the supplier arrives, hands you the napkin, and says "Same same." You have no idea what you agreed. It has a ring from a glass.`,58],
 end_golden:["🥇","The Golden Sample (Bar Edition)",`You insisted on a golden sample. At 03:40 they produced one: a bottle opener with a PCB. It works. It is signed. Nobody remembers who signed it.`,55],
 end_baijiu:["🥃","Ganbei All The Way",`The last thing you remember is a toast. The next thing you remember is a Didi with a phone mount with your own face on the screen (a video, you were singing).`,95],
 end_plant:["🪴","The Plant Had A Wonderful Night",`You quietly poured a drink into a plant. The plant is thriving. It is the best plant in Coco Park. You went home at 04:00 anyway, because the plant asked you to stay.`,40],
 end_pretend:["🎭","The Pretender",`You pretended to drink all night. The bartender saw. The stool saw. Nobody said a word. You still got home at 04:00 because the conversation was too good.`,20],
 end_ramen:["🍜","Two Bowls, One Cat",`You ate two bowls and befriended the cat. The cat now knows your name. At 04:00 the Didi arrives. It is surge-priced. The cat is not.`,35],
 end_dance:["💃","The Dancer",`You danced until they turned the lights on. Your phone has a video of you doing a move you can't repeat. Your Didi is very patient (and very surge-priced).`,70],
 end_smoke:["🚬","The Non-Smoker's Smoke Break",`You went outside for a break you didn't need. Driver Li was parked there. He said "你中文说得很好" after your "hello". You talked until 04:00. He's now your best friend. He's also your Didi.`,45],
 end_ktv:["🎤","The Seven-Minute Ballad",`You sang a seven-minute love ballad. Everyone cried. Nobody knew why. At 04:00 you were hoarse, and someone had taken a video. The video is on a WeChat group. The group has 400 people.`,80],
 end_banana:["🍌","The Banana Song",`You chose the banana song. It's 4 minutes and mostly the word 'potassium'. A man you've never met wept. Lee would approve. (You have no idea who Lee is. Lee knows.)`,50],
 end_stool:["🪑","The Stool's Confession",`The stool read you its notes: "23,114 'just one drink's. 22,940 times it was more." You got home at 04:00 feeling profoundly understood by furniture.`,45],
 end_pulled:["📸","Pulled Into The Photo",`The photo took 40 minutes. Everyone had to be in the photo. The photo has {n} people. It was 04:00 when the last person decided they looked good enough.`,60],
 end_walk:["🚶","The 14 km Walk",`You decided to walk. It's a beautiful night. Your phone said '14 km'. At 04:00 you found a very nice 24-hour porridge shop and cried softly into a bowl. Didi came anyway.`,48],
 HOME22:["🏠","Went Home At 22:00",`You paid and left at 22:00. You went home. You slept 7 hours. At 09:00 you arrived at the meeting fresh. The supplier was hungover. The first-article inspection passed. The deal was signed. Nobody will believe you.`,0]};
let CPS={node:"start",drinks:0,log:[]};
function viewCoco(){
 stat("r11cp");document.title="Just One Drink · Coco Park · bunchofbullshit";
 CPS={node:"start",drinks:0,log:[]};
 app.innerHTML=R9.head("🍻","Just One Drink","A choose-your-own-adventure at Coco Park. Every path ends at 04:00 in a surge-priced Didi with a 09:00 supplier meeting. (Mostly.) 14 endings. One of them nobody believes.")+`<div id="cp"></div>`+`<div class="pcard meta">Endings found: <b id="cpn"></b>/14 · <a href="#/hangover">🤕 Hangover Index</a> · <a href="#/szmap">🗺️ Map</a> · <a href="#/r/cocopark">r/cocopark</a></div>`;
 setSide("");cpDraw()}
function r11CpFound(){return LS.get("r11cp",[])}
function cpDraw(){
 const host=$("#cp");if(!host)return;const n=CP[CPS.node];
 const f=r11CpFound();const nn=$("#cpn");if(nn)nn.textContent=f.length;
 if(n){host.innerHTML=`<div class="pcard cp-card"><div class="meta">🕰️ ${n.time} · 🍺 ${CPS.drinks} drink${CPS.drinks===1?"":"s"}</div><p class="cp-t">${esc(n.t)}</p><div class="lq-opts">${n.c.map((c,i)=>`<button class="btn ghost lq-o" data-i="${i}">${esc(c[0])}</button>`).join("")}</div></div>`;
  host.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const c=n.c[+b.dataset.i];CPS.drinks+=c[2]||0;CPS.log.push(c[0]);JUICE.beep(260+CPS.drinks*40,.07,"square",.04);CPS.node=c[1];cpDraw()});return}
 const e=CP_END[CPS.node];const r=RNG("cpend|"+CPS.node+"|"+CPS.log.length);const surge=CPS.node==="HOME22"?null:(2+r()*2.9).toFixed(1);
 const first=!f.includes(CPS.node);if(first){f.push(CPS.node);LS.set("r11cp",f)}
 trophy("r11_cp");if(CPS.node==="HOME22")trophy("r11_home22");if(f.length>=14)trophy("r11_cpall");
 {const nn2=$("#cpn");if(nn2)nn2.textContent=f.length}LS.set("r11hi",{h:e[3],d:CPS.drinks,end:e[1],t:Date.now()});
 const txt=e[2].replace("{n}",r.int(31,120));
 host.innerHTML=`<div class="pcard cp-card cp-end"><div class="cp-big">${e[0]}</div><div class="meta">ENDING ${f.indexOf(CPS.node)+1}/14 ${first?"· NEW":"· seen"}</div><h2 style="margin:4px 0">${esc(e[1])}</h2>
 <p class="cp-t">${esc(txt)}</p>
 ${surge?`<div class="cp-didi">🚕 04:00 · Didi surge <b>${surge}x</b> · 09:00 meeting in <b>5 h</b> · 🤕 Hangover Index <b>${e[3]}</b></div>`:`<div class="cp-didi cp-ok">🏠 22:00 · slept 7 h · 09:00 meeting: fresh · 🤕 Hangover Index <b>0</b> ✅<div class="meta">Secret ending unlocked. Nobody will believe you. Don't tell Dave.</div></div>`}
 <div class="tool-nudge">💡 <b>Real lesson:</b> don't do first-article inspection hungover. You will pass the thing you shouldn't and fail the thing you should. Both are the same thing in a different light. <a href="#/hangover">See the numbers →</a></div>
 <div class="facbtns"><button class="btn" id="cpagain">🔁 Another night</button><button class="btn ghost" id="cpcopy">🔗 Copy ending</button><a class="btn ghost" href="#/r/cocopark">r/cocopark</a></div></div>`;
 JUICE.sfx(CPS.node==="HOME22"?"win":"bad");if(CPS.node==="HOME22")if(typeof confetti==="function")confetti();
 $("#cpagain").onclick=()=>{CPS={node:"start",drinks:0,log:[]};cpDraw()};
 $("#cpcopy").onclick=()=>{try{navigator.clipboard.writeText(`I got ending "${e[1]}" in Coco Park — https://bunchofbullshit.com/#/cocopark`)}catch(x){}toast("Copied. Dave says hi.")}}

/* ================= HANGOVER INDEX ================= */
function hangYield(drinks,sleep,eat,water){const pen=.115*drinks*(1-.35*eat-.2*water);const sl=.82+.18*Math.min(sleep,7.5)/7.5;return Math.max(18,Math.round(99.2*Math.exp(-pen)*sl*10)/10)}
function viewHangover(){
 trophy("r11_hangover");stat("r11hang");document.title="Coco Park Hangover Index · bunchofbullshit";
 const last=LS.get("r11hi",null);const r=RNG("hi|"+R9.dkey(0));const hiToday=r.int(5,88);
 app.innerHTML=R9.head("🤕","Coco Park Hangover Index","QC yield vs. the night before. Real lesson: <b>don't do first-article inspection hungover.</b> The parts pass for the wrong reason.")+
 `<div class="pcard"><div class="r11hi"><div><div class="meta">Today's forecast (seeded, scientifically made up)</div><div class="r11big ${hiToday>60?"bad":hiToday>30?"mid":"ok"}">${hiToday}</div><div class="meta">Hangover Index · Coco Park, last night</div></div>
 <div><div class="meta">Predicted first-article yield</div><div class="r11big ${hiToday>60?"bad":hiToday>30?"mid":"ok"}">${hangYield(hiToday/10,5,0,0)}%</div><div class="meta">${hiToday>60?"Postpone the inspection. Eat. Water. A nap.":hiToday>30?"Inspect, but have a second person check.":"Safe to inspect. Be a hero."}</div></div>
 ${last?`<div><div class="meta">Your last Coco Park night</div><div class="r11big mid">${last.h}</div><div class="meta">${esc(last.end)} · ${last.d} drinks</div></div>`:""}</div></div>
 <div class="pcard"><h3 style="margin:0 0 6px">🧪 Your night, your yield</h3><div class="r9form"><label class="meta">Drinks: <b id="hdv">3</b></label><input type="range" id="hd" min="0" max="10" value="3"><label class="meta">Sleep (hours): <b id="hsv">5</b></label><input type="range" id="hs" min="0" max="8" step=".5" value="5">
 <label class="meta r11ck"><input type="checkbox" id="he"> Ate first (ramen)</label><label class="meta r11ck"><input type="checkbox" id="hw"> Drank water between rounds</label></div><div id="hres"></div><div id="hchart"></div></div>
 <div class="pcard"><h3 style="margin:0 0 6px">📊 QC yield, last 14 mornings (seeded)</h3><div id="h14"></div></div>`+R11.toyStrip();
 setSide("");
 const upd=()=>{const d=+$("#hd").value,s=+$("#hs").value,e=$("#he").checked?1:0,w=$("#hw").checked?1:0;$("#hdv").textContent=d;$("#hsv").textContent=s;
  const y=hangYield(d,s,e,w);$("#hres").innerHTML=`<div class="r11big ${y<70?"bad":y<88?"mid":"ok"}">${y}%</div><div class="meta">${y<70?"Inspection verdict: you'd pass a 0.6 mm gap and fail a perfect cable. Do not inspect.":y<88?"Inspection verdict: mostly fine. Your pen has opinions.":"Inspection verdict: sharp. Congratulations, you are a boring professional."}</div>`;
  const W=520,H=150,pts=(e2,w2)=>Array.from({length:11},(_,i)=>{const yy=hangYield(i,s,e2,w2);return[40+i*(W-60)/10,H-20-(yy-20)/80*(H-40)]});
  const line=(p,c)=>`<polyline fill="none" stroke="${c}" stroke-width="3" points="${p.map(x=>x.join(",")).join(" ")}"/>`;
  $("#hchart").innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="r11svg">${[0,25,50,75,100].map(v=>{const yy=H-20-(Math.max(20,v)-20)/80*(H-40);return `<line x1="40" x2="${W-20}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="4" y="${yy+4}" font-size="10" fill="var(--mute)">${v}%</text>`}).join("")}
  ${line(pts(0,0),"#e63946")}${line(pts(1,0),"#2a9d8f")}${line(pts(1,1),"#118ab2")}
  ${Array.from({length:11},(_,i)=>`<text x="${40+i*(W-60)/10}" y="${H-4}" font-size="10" text-anchor="middle" fill="var(--mute)">${i}</text>`).join("")}
  <text x="${W-20}" y="14" font-size="10" text-anchor="end" fill="#e63946">— nothing</text><text x="${W-20}" y="26" font-size="10" text-anchor="end" fill="#2a9d8f">— ate first</text><text x="${W-20}" y="38" font-size="10" text-anchor="end" fill="#118ab2">— ate + water</text></svg><div class="meta">x axis: drinks the night before · y axis: first-article inspection yield</div>`};
 ["hd","hs","he","hw"].forEach(i=>$("#"+i).oninput=upd);upd();
 const days=Array.from({length:14},(_,i)=>{const rr=RNG("h14|"+R9.dkey(13-i));const dr=rr.chance(.35)?rr.int(3,9):rr.int(0,2);return[dr,hangYield(dr,rr.int(4,8),rr.chance(.4)?1:0,rr.chance(.4)?1:0)]});
 $("#h14").innerHTML=`<div class="r11bars">${days.map((d,i)=>`<div class="r11bar" title="${d[0]} drinks → ${d[1]}%"><i style="height:${d[1]}%;background:${d[1]<70?"#e63946":d[1]<88?"#f4a261":"#2a9d8f"}"></i><span>${d[0]}🍺</span></div>`).join("")}</div><div class="meta">Each bar = one morning's first-article yield. Red = Coco Park. Don't inspect on red mornings.</div>`}

/* ================= CHZ / PCBA CHEESE INDEX ================= */
function chzSeries(n){const out=[];let v=1.55;for(let i=n-1;i>=0;i--){const r=RNG("chz|"+R9.dkey(i));v=Math.max(.6,Math.min(3.6,v+(r()-.47)*.22));out.push(+v.toFixed(2))}return out}
function chzNow(){const s=chzSeries(30);const p=s[s.length-1],q=s[s.length-8];return{p,chg:+((p/q-1)*100).toFixed(1),series:s}}
function chzChip(){const e=$("#chz");if(!e)return;const c=chzNow();e.className="bullchip "+(c.chg>=0?"up":"dn");e.innerHTML=`🧀 CHZ/PCBA <b>${c.p.toFixed(2)}</b> ${c.chg>=0?"▲":"▼"}${Math.abs(c.chg).toFixed(1)}%`;e.title="Imported Gouda wedge vs one finished 4-layer sensor PCBA, Shekou. Above 1.0 = the cheese costs more than the board."}
const CHZ_ITEMS=[["Imported Gouda wedge (300 g)",1],["Brie, a small round",1.2],["Parmesan, a piece the size of a phone",1.6],["Blue cheese that smells like a deadline",1.5],["Sliced cheddar, 8 slices of optimism",.7],["Fancy goat cheese with a story",2],["Wine, a bottle to go with the above",1.8],["The baguette (do not mention the baguette)",.4]];
function viewCheese(){
 trophy("r11_cheese");stat("r11cheese");document.title="CHZ/PCBA · Imported Cheese Index · bunchofbullshit";
 const c=chzNow(),s=c.series,W=520,H=130,mn=Math.min(...s),mx=Math.max(...s),sc=v=>H-12-(v-mn)/Math.max(.01,mx-mn)*(H-24);
 const pcba=68,pts=s.map((v,i)=>[10+i*(W-20)/(s.length-1),sc(v)]);
 app.innerHTML=R9.head("🧀","Imported Cheese Index","1 wedge of Shekou-import Gouda ÷ 1 finished 4-layer sensor board. When the cheese costs more than your board, we write about it. (Shown live in the header: <b>CHZ/PCBA</b>.)")+
 `<div class="pcard"><div class="r11hi"><div><div class="meta">CHZ/PCBA today</div><div class="r11big ${c.p>=1?"bad":"ok"}">${c.p.toFixed(2)}</div><div class="meta">${c.p>=1?"The cheese is more expensive than your board.":"The board is, for once, the luxury item."}</div></div><div><div class="meta">Reference PCBA</div><div class="r11big mid">¥${pcba}</div><div class="meta">4 layers, 40×30 mm, 100 pcs</div></div><div><div class="meta">Reference wedge</div><div class="r11big mid">¥${Math.round(pcba*c.p)}</div><div class="meta">imported, Sea World shelf</div></div></div>
 <svg viewBox="0 0 ${W} ${H}" class="r11svg"><line x1="10" x2="${W-10}" y1="${sc(1)}" y2="${sc(1)}" stroke="#e63946" stroke-dasharray="4 4"/><text x="12" y="${sc(1)-3}" font-size="10" fill="#e63946">1.0 = cheese costs the same as the board</text><polyline fill="none" stroke="#f4a261" stroke-width="3" points="${pts.map(p=>p.join(",")).join(" ")}"/></svg><div class="meta">Last 30 days. Analysts blame ferry fuel, Gouda cravings and general feelings.</div></div>
 <div class="pcard"><h3 style="margin:0 0 6px">🍽️ Shekou cheese platter, at PCBA prices</h3><table class="r11tbl"><tr><th>Item</th><th>¥</th><th>= PCBAs</th></tr>${CHZ_ITEMS.map(i=>{const v=Math.round(pcba*c.p*i[1]);return `<tr><td>${esc(i[0])}</td><td>¥${v}</td><td>${(v/pcba).toFixed(2)} 🟩</td></tr>`}).join("")}</table><div class="meta">Also on the <a href="#/canteen">canteen menu</a>. Real lesson: price things against what your customer actually buys. Not against what you sell.</div></div>
 <div class="pcard"><a href="#/r/cheeseindex">🧀 r/cheeseindex</a> · <a href="#/r/shekoububble">🫧 r/shekoububble</a> · <a href="#/szmap">🗺️ map</a></div>`;
 setSide("")}

/* ================= EXPO HALL WALK ================= */
const EXPO_SPH=1800;
function expoNew(){return{hall:1,inHall:0,steps:0,stam:100,lan:0,bag:0,bought:false,sits:6,water:{4:1,8:1,12:1,16:1},visa:false,done:false,col:false,log:["09:30. You enter Hall 1. The map says 18 halls. It does not mention the corridor."]}}
let EXPO=null;
function expoLog(S,m){S.log.unshift(m);S.log=S.log.slice(0,8)}
function viewExpoWalk(){
 stat("r11expo");document.title="Expo Hall Walk Simulator · bunchofbullshit";if(!EXPO||EXPO.done)EXPO=expoNew();
 app.innerHTML=R9.head("👟","Expo Hall Walk Simulator","Walk from hall 1 to hall 18 at the big expo centre. Mind your stamina, find water, collect lanyards. Achievement: <b>32k steps, bought nothing.</b>")+`<div id="ex"></div>`+R11.toyStrip();setSide("");
 let auto=null;const S=EXPO;
 const draw=()=>{const host=$("#ex");if(!host)return;
  const pct=Math.round(((S.hall-1)*EXPO_SPH+S.inHall)/(18*EXPO_SPH)*100);const visaStop=S.hall===9&&S.inHall>=EXPO_SPH-1&&!S.visa;
  host.innerHTML=`<div class="pcard"><div class="hq-top"><div class="hq-clock">🏟️ Hall ${S.hall}/18</div><div class="hq-bar"><i style="width:${pct}%"></i></div><div class="hq-money">👟 ${S.steps.toLocaleString()}</div></div>
  <div class="r11expo"><div>⚡ Stamina<div class="hq-bar"><i style="width:${Math.max(0,S.stam)}%;background:linear-gradient(90deg,#e63946,#2a9d8f)"></i></div></div><div>🪪 Lanyards <b>${S.lan}</b></div><div>🛍️ Tote bags <b>${S.bag}</b></div><div>${S.bought?"💸 You bought something":"🚫 Bought nothing so far"}</div></div></div>
  <div class="pcard">${S.done?`<h2 style="margin:0">🏁 Hall 18. You made it.</h2><p>${S.steps.toLocaleString()} steps, ${S.lan} lanyards, ${S.bag} tote bags. ${S.bought?"You bought something. The expo wins.":"You bought nothing. Achievement: <b>32k steps, bought nothing.</b>"}</p><div class="tool-nudge">💡 <b>Real tip:</b> map the 6 halls you need the day before, wear two pairs of shoes and send your own bag with a courier. Don't carry every brochure.</div><button class="btn" id="exre">🔁 Walk again</button>`
  :visaStop?`<h3 style="margin:0">🛂 Border between Hall 9 and Hall 10</h3><p>A friendly officer asks for your passport. (Imaginary. Mostly.) Purpose of visit: "to find hall 10".</p><button class="btn" id="exvisa">Show passport and smile</button>`
  :`<div class="facbtns"><button class="btn" id="exwalk">👟 Walk (tap!)</button><button class="btn ghost" id="exauto">${auto?"⏸ Stop auto-walk":"▶ Auto-walk"}</button>${S.water[S.hall]?`<button class="btn ghost" id="exdrink">💧 Water station</button>`:""}<button class="btn ghost" id="exsit" ${S.sits<1?"disabled":""}>🪑 Sit on a bench (${S.sits})</button><button class="btn ghost" id="exbuy">🛍️ Buy something (don't)</button></div>`}
  </div><div class="pcard"><h3 style="margin:0 0 6px">📜 Log</h3><div class="moq-log">${S.log.map(l=>`<div class="mb">${esc(l)}</div>`).join("")}</div></div>`;
  const on=(id,f)=>{const e=$("#"+id);if(e)e.onclick=f};
  on("exwalk",()=>walk(90));on("exauto",()=>{auto?(clearInterval(auto),auto=null):(auto=setInterval(()=>walk(40),120),ARC&&ARC._clean&&ARC._clean.push(()=>clearInterval(auto)));draw()});
  on("exdrink",()=>{S.water[S.hall]=0;S.stam=Math.min(100,S.stam+45);expoLog(S,"💧 Water station at hall "+S.hall+". It's a spiritual experience. +45 stamina.");JUICE.beep(660,.08,"sine",.05);draw()});
  on("exsit",()=>{S.sits--;S.stam=Math.min(100,S.stam+15);expoLog(S,"🪑 You sit on a bench between halls. A friendly man shares his sunflower seeds. +15 stamina.");draw()});
  on("exbuy",()=>{S.bought=true;S.bag++;expoLog(S,"💸 You bought a thing. It was 'a premiere'. It was a rerun. The achievement flickers.");draw()});
  on("exvisa",()=>{S.visa=true;expoLog(S,"🛂 Stamped. Twice. 'Welcome to hall 10.' (Hall 10 is a corridor with a view.)");draw()});
  on("exre",()=>{EXPO=expoNew();viewExpoWalk()})};
 function walk(n){if(S.done)return;if(S.hall===9&&!S.visa&&S.inHall>=EXPO_SPH-1){draw();return}
  if(S.stam<=0){if(auto){clearInterval(auto);auto=null}expoLog(S,"😵 You collapse onto a bench. A kind auntie hands you hot water. (+30 stamina.)");S.stam=30;draw();return}
  const room=S.hall===9&&!S.visa?EXPO_SPH-1-S.inHall:EXPO_SPH-S.inHall;n=Math.min(n,Math.max(0,room));
  S.inHall+=n;S.steps+=n;S.stam-=n*.0072;
  if(Math.random()<n/260){S.lan++;if(S.lan%5===0)expoLog(S,"🪪 Lanyard #"+S.lan+". You now have more lanyards than business cards.")}
  if(Math.random()<n/900){S.bag++;expoLog(S,"🛍️ Someone gave you a tote bag. It contains 11 brochures and a fan.")}
  if(S.inHall>=EXPO_SPH&&S.hall<18){S.hall++;S.inHall=0;expoLog(S,"🚪 Hall "+S.hall+". It looks the same as the last. The ceiling is higher. The stall is not.");if(S.water[S.hall])expoLog(S,"💧 You see a water station. Angels sing.")}
  if(S.hall===18&&S.inHall>=EXPO_SPH){S.done=true;if(auto){clearInterval(auto);auto=null}if(!S.bought)trophy("r11_expo");JUICE.sfx("win")}
  if(n>0&&S.steps%5===0)JUICE.beep(180+Math.random()*60,.02,"triangle",.02);draw()}
 draw()}

/* ================= EXIT ROULETTE ================= */
const EXIT_WHERE=[["a mall's third basement, which has its own mall",9],["a different mall, with a very good hand-pulled noodle stall",14],["a bus station that has not seen a bus since 2019",22],["a building site with a fine view of another building site",18],["the back door of a department store, between two bin lorries",11],["a ramp that goes up to a park that goes up to a café that you cannot enter",17],["a covered footbridge over a road that is also a mall",12],["an office tower lobby. The guard says 'Floor? Name?' You say 'exit'.",8],["a lovely square with 400 e-bikes and no suppliers",15],["a street that looks like the street you want, one block over. And one block back.",21],["a very quiet park with one man doing tai chi",13],["a hall of 40 escalators, 39 of which you rode",26],["the market from yesterday, which has moved",10],["a food court that is also a bank",7],["a tunnel to a different tunnel",19],["a hotel lobby with a very serious fountain",16],["a car park. It's a nice car park.",12],["a footbridge to a mall you've been to. It's not that mall.",20],["your supplier's building (closed for a 3-hour lunch)",5],["a quiet street, a smiling dog, and the sea. Which sea? Yes.",31]];
function viewExit47(){
 trophy("r11_exit");stat("r11exit");document.title="Exit Roulette · bunchofbullshit";
 const st=LS.get("r11ex",{n:0,sum:0});
 app.innerHTML=R9.head("🚪","Exit Roulette","Your supplier is '5 minutes from the metro'. The metro station has <b>47 exits</b>. Spin to get your exit and see where you actually end up.")+
 `<div class="pcard" style="text-align:center"><div class="r11reels"><div class="r11reel" id="rl1">A</div><div class="r11reel" id="rl2">7</div></div><div class="meta" id="rnote">Press SPIN. Pray. Take the escalator.</div><button class="btn" id="rspin" style="margin-top:8px">🎰 SPIN</button></div><div class="pcard" id="rres"></div><div class="pcard meta">Spins: <b id="rn">${st.n}</b> · average wasted walk: <b id="rw">${st.n?Math.round(st.sum/st.n):0}</b> min · <a href="#/r/exit47">r/exit47</a></div>`+R11.toyStrip();
 setSide("");let busy=false;
 $("#rspin").onclick=()=>{if(busy)return;busy=true;const L="ABCD";let t=0;const fin=()=>{const r=RNG("ex|"+Date.now()+"|"+Math.random());const lt=L[r.int(0,3)],nm=lt==="D"?r.int(1,11):r.int(1,12);const w=r.pick(EXIT_WHERE);const walk=w[1]+r.int(0,8);
   $("#rl1").textContent=lt;$("#rl2").textContent=nm;const stt=LS.get("r11ex",{n:0,sum:0});stt.n++;stt.sum+=walk;LS.set("r11ex",stt);if(stt.n>=10)trophy("r11_exit10");$("#rn").textContent=stt.n;$("#rw").textContent=Math.round(stt.sum/stt.n);
   $("#rres").innerHTML=`<div class="meta">YOU WANTED</div><div>"Supplier, 5 minutes from the metro."</div><div class="meta" style="margin-top:6px">YOU GOT · EXIT ${lt}${nm} of 47</div><h3 style="margin:2px 0">${esc(w[0][0].toUpperCase()+w[0].slice(1))}</h3><div>Walk to the meeting from here: <b>${walk} min</b> (they said 5).</div><div class="meta" style="margin-top:6px">Tip from Exit_F_of_47: <i>"${esc(r.pick(["I'm not the exit you wanted. I'm the exit you got.","Don't look for the sign. The sign is also looking.","Exit G is next to me. Walk 14 min to reach it.","You came for the office. I give you a mall. Enjoy."]))}"</i></div>`;
   $("#rnote").textContent=lt==="D"&&nm===7?"Exit D7! (It is also not your exit.)":"Not your exit.";JUICE.sfx("bad");busy=false};
  const iv=setInterval(()=>{$("#rl1").textContent=L[Math.floor(Math.random()*4)];$("#rl2").textContent=1+Math.floor(Math.random()*12);JUICE.beep(300+Math.random()*300,.02,"square",.02);if(++t>14){clearInterval(iv);fin()}},70)}}
