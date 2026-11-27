/* bunchofbullshit — round 12: Point-and-Pray pocket-guide pack. Phrasebook, part names, packaging, market map, marking decoder, haggle quiz.
   Affectionate. Joke is on the laowai. No real people/companies. Hanzi checked. */
Object.assign(TROPHIES,{
 r12_book:["🫵","Point And Pray","Opened the Point-and-Pray Phrasebook."],
 r12_show:["📱","Show To Auntie","Used Show-To-Auntie mode."],
 r12_fav:["⭐","Pocket Favourites","Starred 5 phrase cards."],
 r12_real:["✅","Actually Useful","Found all the ✅ REAL cards."],
 r12_names:["🗣️","Tone Deaf (Affectionately)","Read the part-name wrongness ranking."],
 r12_pack:["🎞️","Just Buy The Reel","Followed the packaging flowchart to the end."],
 r12_map:["🏢","Lost On Floor 6","Opened the Market Survival Map."],
 r12_f8:["❓","Floor 8 Is Real","Clicked floor 8."],
 r12_mark:["🔤","Cry For Help","Decoded a marking code."],
 r12_haggle:["🤝","Nice Person","Finished the Haggle Etiquette Quiz."],
 r12_haggle_top:["👵","Auntie's Favourite","Scored 17+ on the Haggle Etiquette Quiz."]
});
R9_LINKS.push(["#/pointbook","🫵","Point-and-Pray Phrasebook"],["#/partnames","🗣️","Part Names (wrongness)"],["#/markcode","🔤","Marking Code Decoder"]);

const R12={
 toys:[["#/pointbook","🫵","Point-and-Pray Phrasebook"],["#/partnames","🗣️","Part names, ranked by wrongness"],["#/packaging","🎞️","Packaging: reel or bag?"],["#/mktmap","🏢","Market Survival Map"],["#/arcade/rugged","📕","Ruggedness Test (arcade)"],["#/markcode","🔤","Marking Code Decoder"],["#/hagglequiz","🤝","Haggle Etiquette Quiz"]],
 strip(except){return `<div class="pcard"><div class="meta">Pocket-guide toys</div><div class="r11toys">${R12.toys.filter(t=>t[0]!==except).map(t=>`<a class="r11toy" href="${t[0]}">${t[1]} ${t[2]}</a>`).join("")}</div></div>`}
};
function r12Route(k,seg){
 const m={pointbook:viewPointbook,partnames:viewPartNames,packaging:viewPackaging,mktmap:viewMktMap,markcode:viewMarkCode,hagglequiz:viewHaggleQuiz};
 if(m[k]){m[k](seg);return true}return false}

/* ================= POINT-AND-PRAY PHRASEBOOK ================= */
/* [hanzi, pinyin, english, real?, tip] */
const R12_PB=[
 ["有现货吗？","Yǒu xiànhuò ma?","Do you have stock?",1,"Ask for a photo of the stock if you can't see it."],
 ["最少买多少？","Zuìshǎo mǎi duōshao?","What's the minimum order (MOQ)?",1,"Tell them your real quantity next."],
 ["能便宜一点吗？","Néng piányi yìdiǎn ma?","Can it be a bit cheaper?",1,"Smile. Ask once. Accept the answer."],
 ["有规格书吗？","Yǒu guīgé shū ma?","Do you have a datasheet?",1,"Better: bring your own datasheet and compare the markings."],
 ["能开发票吗？","Néng kāi fāpiào ma?","Can you issue an invoice (fapiao)?",1,"Ask before you pay. The stall that says yes is the stall that stays."],
 ["这个多少钱？","Zhège duōshao qián?","How much is this?",1,"Ask at your real quantity, not 'one'."],
 ["可以测一下吗？","Kěyǐ cè yíxià ma?","Can I test it?",1,"Test on the spot. Bring a meter."],
 ["原装的吗？","Yuánzhuāng de ma?","Is it original / genuine?",1,"Critical parts: authorised channels. Always."],
 ["是新货吗？","Shì xīnhuò ma?","Is it new stock?",1,"Pulled parts (拆机) exist. Ask."],
 ["整盘多少钱？","Zhěng pán duōshao qián?","How much for the full reel?",1,"Often cheaper per piece. See #/packaging."],
 ["可以散卖吗？","Kěyǐ sàn mài ma?","Can you sell a few loose?",1,"Buy a few spares anyway."],
 ["有替代料吗？","Yǒu tìdài liào ma?","Any alternative / substitute part?",1,"Check the pinout against the datasheet before you trust 'same'."],
 ["能加微信吗？","Néng jiā Wēixìn ma?","Can I add you on WeChat?",1,"Photograph the stall number at the same time."],
 ["可以拍张照吗？","Kěyǐ pāi zhāng zhào ma?","May I take a photo?",1,"Ask first. Always."],
 ["能用计算器按一下吗？","Néng yòng jìsuànqì àn yíxià ma?","Could you type the price on the calculator?",1,"The calculator is the universal contract."],
 ["什么时候能到货？","Shénme shíhou néng dào huò?","When will it arrive / be in stock?",1,"'Tomorrow' needs a date."],
 ["能寄到酒店吗？","Néng jì dào jiǔdiàn ma?","Can you ship it to my hotel?",1,"Keep the tracking number."],
 ["请再说一遍，慢一点。","Qǐng zài shuō yí biàn, màn yìdiǎn.","Please say it again, slower.",1,"Works in any language, including yours."],
 ["我就看看，谢谢。","Wǒ jiù kànkan, xièxie.","I'm just looking, thanks.",1,"The kindest exit in the market."],
 ["我下次再来。","Wǒ xià cì zài lái.","I'll come back next time.",1,"Only say it if it's true. Aunties remember."],
 ["谢谢，辛苦了。","Xièxie, xīnkǔ le.","Thank you, (you've worked hard).",1,"Opens more doors than any discount code."],
 ["我的数据手册说是三个脚，这个有四个。","Wǒ de shùjù shǒucè shuō shì sān gè jiǎo, zhège yǒu sì gè.","My datasheet says 3 pins; this one has 4.",1,"Package mismatch? Walk away or ask."],
 ["昨天我在这里买过东西，但现在找不到摊位了。","Zuótiān wǒ zài zhèlǐ mǎi guo dōngxi, dàn xiànzài zhǎo bú dào tānwèi le.","I bought here yesterday; I can't find the stall now.",1,"Take a photo of the stall number. Next time."],
 /* absurd */
 ["这颗芯片是翻新的吧？眨两下眼。","Zhè kē xīnpiàn shì fānxīn de ba? Zhǎ liǎng xià yǎn.","This chip was remarked, wasn't it. Blink twice.",0,"Remarked chips are real. The blinking is not a test method."],
 ["请不要再称我的电阻了。","Qǐng bú yào zài chēng wǒ de diànzǔ le.","Please stop weighing my resistors.",0,""],
 ["我不是英语老师。","Wǒ bú shì Yīngyǔ lǎoshī.","I am not an English teacher.",0,""],
 ["我的老板是机器人军团，他周二要一万个。","Wǒ de lǎobǎn shì jīqìrén jūntuán, tā zhōu'èr yào yí wàn gè.","My boss is a robot army. He wants 10,000 by Tuesday.",0,""],
 ["八楼是真的吗？","Bā lóu shì zhēn de ma?","Is the 8th floor real?",0,"Everyone says yes. Nobody says where."],
 ["为什么料盘堆里有个婴儿？","Wèishénme liàopán duī lǐ yǒu gè yīng'ér?","Why is there a baby in the reel tower?",0,""],
 ["这个电容会爆炸吗？","Zhège diànróng huì bàozhà ma?","Will this capacitor go pop?",0,"Check the voltage rating. Seriously."],
 ["我只是来问价格，不是来结婚的。","Wǒ zhǐshì lái wèn jiàgé, bú shì lái jiéhūn de.","I only came to ask the price, not to get married.",0,""],
 ["我的翻译软件说你在唱歌。","Wǒ de fānyì ruǎnjiàn shuō nǐ zài chànggē.","My translation app says you're singing.",0,""],
 ["我可以用一首歌换折扣吗？","Wǒ kěyǐ yòng yì shǒu gē huàn zhékòu ma?","Can I trade a song for a discount?",0,""],
 ["这个电阻是零欧姆的，还是有感情的？","Zhège diànzǔ shì líng ōumǔ de, háishi yǒu gǎnqíng de?","Is this resistor 0 ohm, or does it have feelings?",0,""],
 ["这个『同款』和那个『同款』是同一款吗？","Zhège “tóngkuǎn” hé nàge “tóngkuǎn” shì tóng yì kuǎn ma?","Is this 'same same' the same as that 'same same'?",0,""],
 ["请给我一个不会炸的。","Qǐng gěi wǒ yí gè bú huì zhà de.","Please give me one that doesn't explode.",0,""],
 ["我在找一个『那个东西』。","Wǒ zài zhǎo yí gè “nàge dōngxi”.","I'm looking for 'that thing'.",0,"Show a photo. Or the old part."],
 ["我买一个，您送我一卷。","Wǒ mǎi yí gè, nín sòng wǒ yì juǎn.","I buy one, you give me a reel.",0,""],
 ["这个东西能吃吗？","Zhège dōngxi néng chī ma?","Is this edible?",0,"Not LEDs. Never LEDs."],
 ["请问洗手间在第几个宇宙？","Qǐngwèn xǐshǒujiān zài dì jǐ gè yǔzhòu?","Which universe is the toilet in?",0,""],
 ["我的朋友说你的名字叫『最低价』。","Wǒ de péngyou shuō nǐ de míngzi jiào “zuìdījià”.","My friend says your name is 'Lowest Price'.",0,""]
];
const R12_AUNTIE_R=[
 ["没有。","Méiyǒu.","None / we don't have it.","Move on. Politely."],
 ["明天。","Míngtiān.","Tomorrow. (Which one?)","Ask for a date and a photo."],
 ["你要多少？","Nǐ yào duōshao?","How many do you want?","Now you can ask for a price at that quantity."],
 ["最低价了。","Zuìdījià le.","That's my lowest price.","Believe her. Or buy the reel."],
 ["喝茶吗？","Hē chá ma?","Tea?","Say yes. It's rude not to. −20 min."],
 ["先付款。","Xiān fùkuǎn.","Pay first.","Test first if it's your first order. Ask for the invoice."],
 ["差不多。","Chàbuduō.","About the same.","Not a spec. Ask for the number."],
 ["（竖起大拇指）","(Shù qǐ dà mǔzhǐ)","(A thumb goes up.)","Either deal done, or she's showing the product. Check."]
];
function viewPointbook(){
 trophy("r12_book");stat("r12book");document.title="Point-and-Pray Phrasebook · bunchofbullshit";
 let flt=LS.get("pb_flt","all"),q="",favs=LS.get("pb_fav",[]);
 app.innerHTML=R9.head("🫵","The Point-and-Pray Phrasebook",`Big hanzi, pinyin, English. <b>Tap SHOW</b> and hand your phone to the auntie: tap again to flip to <b>huge hanzi</b>. About one in three cards is <span class="pb-real">✅ REAL</span>: learn those first. The rest is what you wish you could say. Affectionate. Inspired by a legendary pocket guide every HQB veteran owns.`)+
 `<div class="pcard dip-ui"><div class="r11chips" id="pbf"></div><input id="pbq" class="r9in" placeholder="Search: stock, 发票, baby…" style="width:100%;box-sizing:border-box;padding:10px;margin-top:8px;background:var(--soft);color:var(--ink);border:1px solid var(--line);border-radius:6px"><div class="facbtns"><button class="btn" id="pbaunt">👵 Auntie reaction</button><button class="btn ghost" id="pbrand">🎲 Random card</button></div></div><div id="pbauntie"></div><div id="pbl" class="pb-grid"></div>${R12.strip("#/pointbook")}<div class="pcard"><a href="#/r/pointandpray">🫵 r/pointandpray</a> · <a href="#/hqb">🏬 HQB Simulator</a> · <a href="#/glossary-sz">📖 SZ Glossary</a></div>`;
 setSide("pointandpray");
 const FL=[["all","All"],["real","✅ REAL"],["abs","😬 Absurd"],["fav","⭐ Favourites"]];
 const list=()=>R12_PB.map((c,i)=>({c,i})).filter(({c,i})=>(flt==="all"||(flt==="real"&&c[3])||(flt==="abs"&&!c[3])||(flt==="fav"&&favs.includes(i)))&&(!q||c.join(" ").toLowerCase().includes(q)));
 const render=()=>{
  $("#pbf").innerHTML=FL.map(f=>`<button class="r11chip${flt===f[0]?" on":""}" data-f="${f[0]}">${f[1]}</button>`).join("");
  $("#pbf").querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{flt=b.dataset.f;LS.set("pb_flt",flt);render()});
  const L=list();$("#pbl").innerHTML=L.length?L.map(({c,i})=>`<div class="pcard pb-card${c[3]?" real":""}"><div class="pb-zh">${esc(c[0])}</div><div class="pb-py">${esc(c[1])}</div><div class="pb-en">${esc(c[2])}${c[3]?` <span class="pb-real">✅ REAL</span>`:""}</div>${c[4]?`<div class="meta">💡 ${esc(c[4])}</div>`:""}<div class="facbtns"><button class="btn" data-s="${i}">📱 SHOW</button><button class="btn ghost" data-v="${i}" aria-label="favourite">${favs.includes(i)?"⭐":"☆"}</button></div></div>`).join(""):`<div class="pcard">Nothing here. Even the auntie shrugs.</div>`;
  $("#pbl").querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>show(+b.dataset.s,L.map(x=>x.i)));
  $("#pbl").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const i=+b.dataset.v;favs=favs.includes(i)?favs.filter(x=>x!==i):favs.concat(i);LS.set("pb_fav",favs);if(favs.length>=5)trophy("r12_fav");render()})};
 $("#pbq").oninput=e=>{q=e.target.value.toLowerCase();render()};
 $("#pbrand").onclick=()=>{const i=Math.floor(Math.random()*R12_PB.length);show(i,[i])};
 $("#pbaunt").onclick=()=>{const a=R12_AUNTIE_R[Math.floor(Math.random()*R12_AUNTIE_R.length)];JUICE.beep(520,.08,"triangle",.05);$("#pbauntie").innerHTML=`<div class="pcard pb-aunt"><div class="meta">👵 The auntie says…</div><div class="pb-zh">${esc(a[0])}</div><div class="pb-py">${esc(a[1])}</div><div class="pb-en">${esc(a[2])} <span class="pb-real">✅ REAL</span></div><div class="meta">💡 ${esc(a[3])}</div></div>`};
 function show(i,order){
  trophy("r12_show");stat("r12show");let k=Math.max(0,order.indexOf(i)),big=true;
  const ov=document.createElement("div");ov.className="pb-ov";document.body.appendChild(ov);
  const draw=()=>{const c=R12_PB[order[k]];const fs=Math.max(34,Math.min(120,Math.floor(Math.min(innerWidth*.9/(Math.min(c[0].length,6)*1.05),innerHeight*.5))));
   ov.innerHTML=`<div class="pb-ovx"><button class="btn ghost" id="pbo-x">✕</button><span class="meta">${k+1} / ${order.length} · tap the card to flip</span></div><div class="pb-ovc" id="pbo-c">${big?`<div class="pb-ovzh" style="font-size:${fs}px">${esc(c[0])}</div>`:`<div class="pb-ovzh" style="font-size:${Math.round(fs*.55)}px">${esc(c[0])}</div><div class="pb-ovpy">${esc(c[1])}</div><div class="pb-ouen">${esc(c[2])}</div>${c[3]?`<div class="pb-real">✅ REAL</div>`:""}${c[4]?`<div class="meta" style="margin-top:8px">💡 ${esc(c[4])}</div>`:""}`}</div><div class="pb-ovn"><button class="btn ghost" id="pbo-p">◀</button><button class="btn ghost" id="pbo-n">▶</button></div>`;
   $("#pbo-x").onclick=close;$("#pbo-c").onclick=()=>{big=!big;draw()};$("#pbo-p").onclick=()=>{k=(k-1+order.length)%order.length;big=true;draw()};$("#pbo-n").onclick=()=>{k=(k+1)%order.length;big=true;draw()}};
  const close=()=>{ov.remove();document.removeEventListener("keydown",kd)};
  const kd=e=>{if(e.key==="Escape")close();else if(e.key==="ArrowRight")$("#pbo-n").click();else if(e.key==="ArrowLeft")$("#pbo-p").click();else if(e.key===" "){e.preventDefault();$("#pbo-c").click()}};
  document.addEventListener("keydown",kd);draw()}
 render()}

/* ================= PART NAMES RANKED BY WRONGNESS ================= */
/* [hanzi, pinyin, english, wrongness 1-5, what the auntie heard, tip] */
const R12_PN=[
 ["场效应管","chǎng xiàoyìng guǎn","MOSFET / FET",5,"'Chǎng' became 'chàng' (sing). She pointed at a karaoke bar. 'Four syllables, three tones, one disappointed auntie.'","Show the part number instead."],
 ["单片机","dānpiànjī","microcontroller (MCU)",5,"'Dān' became 'dàn' (egg). She brought an egg sandwich. 'Single-chip machine' became 'egg-slice chicken'.","Say 'MCU' and the part number. They know it."],
 ["二极管","èrjíguǎn","diode",4,"You said 'ER-JI-GOON'. She heard a rumour about a pipe. She was not wrong about the pipe.","Package + marking beat pronunciation."],
 ["三极管","sānjíguǎn","transistor (BJT)",4,"'Sān' became 'shān'. She heard 'mountain-pole pipe'. She offered a map of Guangdong.","Say the part number: S8050, SS8550… they know."],
 ["晶振","jīngzhèn","crystal oscillator",4,"'Zhèn' became 'zhěn' (pillow): 'crystal pillow'. She offered you a nap. You were tempted.","Say the frequency in MHz. Digits are universal."],
 ["保险丝","bǎoxiǎnsī","fuse",3,"'Bǎoxiǎn' is also 'insurance'. A very nice man sold you life cover. It was very reasonable.","Real tip: always match the voltage and current rating."],
 ["连接器","liánjiēqì","connector",3,"Heard 'lián' (lotus). She offered lotus-root soup. It was great. You still need a connector.","Show the pitch and pin count. A photo helps."],
 ["电感","diàngǎn","inductor",3,"'Gǎn' became 'gǎn' (dare). 'Electric dare'. She dared you to buy more.","Value + current rating + package."],
 ["电阻","diànzǔ","resistor",2,"'Diànzǔ' became 'diànzhù': electric pole. She pointed at a lamppost. It was helpful.","Say the value: '一千欧' (1 kΩ). Still, point."],
 ["电容","diànróng","capacitor",2,"'Róng' got a flat tone. She heard 'electric face'. She sold you a face cream. Surprisingly good.","Say value (µF), voltage and package."],
 ["发光二极管","fāguāng èrjíguǎn","LED",2,"Six syllables. She said '灯珠' (dēngzhū) back. You nodded. It was fine.","'灯珠' is what they call SMD LEDs on the shelf."],
 ["继电器","jìdiànqì","relay",2,"'Jì' heard as 'jī' (chicken). A chicken-electric-thing was offered.","Show the coil voltage and contact rating."],
 ["磁珠","cízhū","ferrite bead",2,"'Cí' → 'cí' (magnet) vs 'cì' (thorn). Thorn bead. She was concerned.","Impedance at 100 MHz + package."],
 ["贴片","tiēpiàn","SMD",1,"Easy. She understood 'sticker'. It's literally 'stick piece'. A win.","The most useful word on floor 3."],
 ["开关","kāiguān","switch",1,"The easiest. 'Open-close'. She smiled for the first time today.","Say the type: 拨动 / 按键 / 船型."],
 ["万用表","wànyòngbiǎo","multimeter",1,"'Ten-thousand-use watch'. Accurate. She offered a watch. It was also a multimeter.","Bring one. Test on the spot."]
];
function viewPartNames(){
 trophy("r12_names");stat("r12names");document.title="Part names, ranked by how wrong your pronunciation is · bunchofbullshit";
 const L=R12_PN.slice().sort((a,b)=>b[3]-a[3]);
 app.innerHTML=R9.head("🗣️","Component Names, Ranked By How Wrong You'll Say Them","Chinese part names, pinyin with tones, and <b>what the auntie actually heard</b>. 5 = a karaoke bar appears. The joke is on <b>your</b> tones, never on her. Affectionate and slightly rude to ourselves.")+
 `<div class="pn-list">${L.map(c=>`<div class="pcard pn-card"><div class="pn-top"><div class="pn-zh">${esc(c[0])}</div><div><div class="pn-py">${esc(c[1])}</div><div class="meta">${esc(c[2])}</div></div><div class="pn-w" title="wrongness ${c[3]}/5"><span class="meta">wrongness</span><b>${"🔥".repeat(c[3])}${"▫️".repeat(5-c[3])}</b></div></div><div class="pn-heard">👵 <b>What she heard:</b> ${esc(c[4])}</div><div class="meta">💡 ${esc(c[5])}</div></div>`).join("")}</div>
 <div class="pcard"><b>The tone cheat:</b> ma¹ (妈 mother), ma² (麻 hemp), ma³ (马 horse), ma⁴ (骂 scold). Four words, one syllable. Real tip: write the part number and package on paper. Digits don't have tones.</div>${R12.strip("#/partnames")}<div class="pcard"><a href="#/r/auntieheardwhat">🗣️ r/auntieheardwhat</a> · <a href="#/pointbook">🫵 Phrasebook</a></div>`;
 setSide("auntieheardwhat")}

/* ================= PACKAGING TAXONOMY + FLOWCHART ================= */
const R12_PKG=[
 ["🎞️","Reel 盘装","pánzhuāng","Machine-ready. Looks like a heavy CD. 'MOQ: you'll need it in 2029.'","Pick-and-place, production."],
 ["✂️","Cut tape 剪带","jiǎn dài","A slice of a reel with leaders. The great compromise.","Small production, prototypes."],
 ["🧱","Tray 托盘","tuōpán","ICs lying down in a waffle. Dignified.","BGAs, QFPs, big ICs."],
 ["🥖","Tube 管装","guǎnzhuāng","ICs in a stick. Always 25. Nobody knows why.","DIP, SOIC, old-school."],
 ["👜","Bag 袋装","dàizhuāng","Everything else. Moisture-sensitive parts: keep sealed.","Bench, bulk, THT."],
 ["🥤","Loose in a plastic cup","散装","Hope. The cup is also a stall.","Prototyping. Count them."],
 ["🧵","Auntie's apron pocket","—","A packaging format. Tested ±5 pieces.","Emergencies."],
 ["⚖️","By the gram 称重","chēngzhòng","Faith. Count a sample, weigh the rest, do the maths.","Small passives, screws."]
];
/* decision tree: [question, [[label,next],…]] or {end} */
const R12_PKT={
 start:["How many do you need?",[["A few (<20)","few"],["Hundreds","mid"],["Thousands","big"],["I don't know","idk"]]],
 few:["Will you ever build a second board?",[["Never, prototype only","cut"],["Probably","reelmaybe"]]],
 mid:["Do you have a pick-and-place machine?",[["Yes","reel"],["No, I solder by hand","cut"],["I have 'a guy'","guy"]]],
 big:["Is your factory going to assemble it?",[["Yes","reel"],["Not sure","reel"]]],
 idk:["How is your confidence?",[["Low","reelmaybe"],["Very low","reel"],["I'd like a cup","cup"]]],
 reelmaybe:["Is the reel cheaper than buying 50 loose?",[["Yes","reel"],["No","cut2"],["Same price, more fun","reel"]]],
 guy:["Does 'the guy' accept returns?",[["Yes","cut"],["He doesn't answer","reel"]]],
 cut2:["Do you trust yourself to remember what you bought?",[["Yes","reel"],["No","reel"]]],
 cut:["End: cut tape. Buy 20% spares.",null,"Cut tape. Add spares. In 2029 you'll buy the reel anyway."],
 cup:["End: a plastic cup. Label it. The cup is your datasheet.",null,"Label the cup. Real tip: don't mix MSL-sensitive parts in an open cup for weeks."],
 reel:["End: JUST BUY THE REEL.",null,"You'll need it in 2029."]
};
function viewPackaging(){
 trophy("r12_pack");stat("r12pack");document.title="Reel or bag? · bunchofbullshit";
 app.innerHTML=R9.head("🎞️","Packaging Taxonomy + 'When To Buy Which'","Reel, cut tape, tray, tube, bag, loose in a cup, the apron pocket, by the gram. Plus a flowchart that always ends the same way.")+
 `<div class="pk-grid">${R12_PKG.map(p=>`<div class="pcard"><div style="font-size:30px">${p[0]}</div><b>${esc(p[1])}</b> <span class="meta">${esc(p[2])}</span><div style="margin:6px 0">${esc(p[3])}</div><div class="meta">Use it for: ${esc(p[4])}</div></div>`).join("")}</div>
 <div class="pcard"><h2 style="margin:0 0 8px">🧭 Flowchart: when to buy which</h2><div id="pkt"></div></div>
 <div class="pcard"><b>Real tips:</b> moisture-sensitive ICs ship in sealed bags with a humidity card, so keep them sealed and bake per the datasheet if they've been out. Buy a few spares of every part. Cut tape needs leader/trailer for a machine. Check the packaging label against the part number.</div>${R12.strip("#/packaging")}<div class="pcard"><a href="#/r/reelorbag">🎞️ r/reelorbag</a> · <a href="#/hqb">🏬 HQB Simulator</a></div>`;
 setSide("reelorbag");
 const go=(id,path)=>{const n=R12_PKT[id];
  if(n[1]===null){$("#pkt").innerHTML=`<div class="pk-end"><div class="pk-endt">${esc(n[0])}</div><p>${esc(n[2])}</p><div class="meta">Path: ${path.join(" → ")}</div><button class="btn" id="pkr">🔁 Again</button></div>`;$("#pkr").onclick=()=>go("start",[]);if(id==="reel")JUICE.beep(660,.1,"square",.05);return}
  $("#pkt").innerHTML=`<div class="pk-q">${esc(n[0])}</div><div class="pk-opts">${n[1].map((o,i)=>`<button class="btn ghost" data-i="${i}">${esc(o[0])}</button>`).join("")}</div>${path.length?`<div class="meta" style="margin-top:8px">${path.join(" → ")}</div>`:""}`;
  $("#pkt").querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const o=n[1][+b.dataset.i];go(o[1],path.concat(o[0]))})};
 go("start",[])}

/* ================= MARKET SURVIVAL MAP ================= */
const R12_MF=[
 {f:"8F",n:"???",c:"#3b1d6e",l:"Rumoured. Every auntie says 'yes, there's a floor 8'. Nobody says where the stairs are. Dave-2012 says he went once, in 2013. He is still on the way back.",sub:"seg8thfloor",id:8},
 {f:"7F",n:"Maybe",c:"#5a2d91",l:"Offices of 'maybe'. Same lift as 6F. The lift stops there 'sometimes'.",sub:"floor6stairs",id:7},
 {f:"6F",n:"The stairs are somewhere",c:"#8338ec",l:"You'll never find the stairs again. A cat knows. The cat has a QR code on its collar. It is a menu.",sub:"floor6stairs",id:6},
 {f:"5F",n:"The guy",c:"#e63946",l:"The Solution Guy. He knows a guy. His tea is excellent. He is not in the building. He is also in the building.",sub:"huaqiangbei",id:5},
 {f:"4F",n:"Modules & 'solutions'",c:"#f4a261",l:"Modules, dev boards, WeChat QR codes. Everything is 'possible'. The word 'possible' is carrying the weight.",sub:"huaqiangbei",id:4},
 {f:"3F",n:"Passives",c:"#2a9d8f",l:"Every resistor, capacitor and inductor ever made. A kitchen scale counts them to ±3. A mysterious fan blows the whole floor.",sub:"reelorbag",id:3},
 {f:"2F",n:"LEDs & displays",c:"#118ab2",l:"LED strips, tiny screens, and a wall of colour. Also the exit for floor 5. Don't ask.",sub:"reelorbag",id:2},
 {f:"1F",n:"Phones & cases",c:"#6c757d",l:"Phones, cases, a tourist photographing a wall of lights. The lobby sells SIM cards and noodles.",sub:"huaqiangbei",id:1},
 {f:"B1",n:"Cables & regret",c:"#343a40",l:"Every cable you needed yesterday. A very good fan. A suspicious number of USB hubs.",sub:"floor6stairs",id:0}
];
function viewMktMap(seg){
 trophy("r12_map");stat("r12map");document.title="Market Survival Map · bunchofbullshit";
 const W=360,H=64;
 const svg=`<svg class="r11svg mk-svg" viewBox="0 0 420 ${R12_MF.length*H+40}" role="img" aria-label="fictional market tower"><rect x="40" y="6" width="340" height="${R12_MF.length*H+14}" rx="10" fill="var(--soft)" stroke="var(--line)" stroke-width="3"/>${R12_MF.map((m,i)=>`<g class="mk-fl" data-i="${i}" tabindex="0" role="button" aria-label="${m.f} ${esc(m.n)}"><rect x="48" y="${14+i*H}" width="324" height="${H-6}" rx="6" fill="${m.c}" fill-opacity=".85"/><text x="64" y="${14+i*H+38}" font-size="26" font-weight="800" fill="#fff" font-family="ui-monospace,Menlo,monospace">${m.f}</text><text x="130" y="${14+i*H+36}" font-size="17" fill="#fff" font-weight="600">${esc(m.n.length>26?m.n.slice(0,25)+"…":m.n)}</text></g>`).join("")}<text x="210" y="${R12_MF.length*H+34}" text-anchor="middle" font-size="11" fill="var(--mut)">Mega Market Tower · fictional · not to scale · stairs not found</text></svg>`;
 app.innerHTML=R9.head("🏢","Market Survival Map","A stylised, fictional mega-market tower. Not a real floor plan. Tap a floor for its lore. 8F is a rumour.")+
 `<div class="mk-wrap"><div class="pcard">${svg}</div><div class="pcard" id="mkinfo"><div class="meta">Tap a floor.</div></div></div>${R12.strip("#/mktmap")}<div class="pcard"><b>Real tips:</b> photograph the floor sign, the aisle number and the stall number. Add the vendor on WeChat. Next week you'll need it. <a href="#/hqb">🏬 Try the HQB Simulator</a> · <a href="#/r/floor6stairs">🏢 r/floor6stairs</a></div>`;
 setSide("floor6stairs");
 const pick=i=>{const m=R12_MF[i];if(m.id===8)trophy("r12_f8");JUICE.beep(300+m.id*50,.07,"triangle",.05);
  document.querySelectorAll(".mk-fl").forEach(g=>g.classList.toggle("on",+g.dataset.i===i));
  $("#mkinfo").innerHTML=`<div class="meta">Floor ${esc(m.f)}</div><h2 style="margin:2px 0 6px">${esc(m.n)}</h2><p>${esc(m.l)}</p><div class="facbtns"><a class="btn" href="#/hqb">🏬 Visit in the HQB Simulator</a><a class="btn ghost" href="#/r/${m.sub}">r/${m.sub}</a></div>`};
 document.querySelectorAll(".mk-fl").forEach(g=>{g.onclick=()=>pick(+g.dataset.i);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")pick(+g.dataset.i)}})}

/* ================= MARKING CODE DECODER ================= */
const R12_MC_V=[
 "a resistor, a capacitor, or a cry for help",
 "a transistor that has seen things",
 "either a Zener diode or a very small onion",
 "a voltage regulator pretending to be a transistor",
 "an LED driver. (An LED driver.) (Probably an LED driver.)",
 "a 0 Ω resistor in a trench coat",
 "a MOSFET. Or the auntie's lunch order",
 "a ferrite bead with trust issues",
 "a diode. A diode. Hold on, a diode.",
 "a chip from batch 'whatever was left'",
 "a comparator that just wants to be understood",
 "something that was a part before you touched it",
 "a load switch. Or a loose switch. Hard to say with this lighting",
 "a thermistor that feels warm about this",
 "an op-amp on a break",
 "the fourth part on the left. (You know the one.)",
 "a sensor that senses you looking at it",
 "a TVS diode. Protects you from lightning. And from this code",
 "a crystal that is not as clear as the other crystals",
 "a MOSFET driver that just wants a gate",
 "an unlisted part. We call it Kevin",
 "a battery protection IC (or a very small mystery)"
];
const R12_MC_PK=["SOT-23","SOT-23-3","SOT-323","0402","0603","SC-70","SOD-123","SOT-89","QFN-8 (tiny)","a mystery shape"];
const R12_MC_T=[
 "Real tip: SMD marking codes are NOT unique. The same 3 characters can mean different parts from different makers. Check the datasheet, package and pin count.",
 "Real tip: a marking-code book or database narrows candidates. It doesn't prove the part. Confirm against the datasheet and the circuit.",
 "Real tip: measure it in circuit or out of circuit. If the multimeter disagrees with the code, trust the meter.",
 "Real tip: for resistors, 3-digit codes are value × power of ten: '103' = 10 × 10³ = 10 kΩ. For ICs, no such luck.",
 "Real tip: look at the maker's logo. A code without a maker is a riddle.",
 "Real tip: unmarked critical parts don't go in a product. Ask the supplier for the part number and a datasheet."
];
function viewMarkCode(){
 trophy("r12_mark");stat("r12mark");document.title="Marking Code Decoder · bunchofbullshit";
 app.innerHTML=R9.head("🔤","SMD Marking Code Decoder","Type the top marking from your tiny part (like <b>A7W</b>). Our decoder gives a 100% confident answer. <b>Fake on purpose</b>: every decode is a joke. Real tips at the bottom of the result.")+
 `<div class="pcard"><div class="r9form"><input id="mci" maxlength="8" placeholder="A7W" value="A7W" style="font:800 36px ui-monospace,Menlo,monospace;text-transform:uppercase;text-align:center;letter-spacing:.2em;width:100%;box-sizing:border-box"></div><div class="facbtns"><button class="btn" id="mcgo">🔍 Decode</button><button class="btn ghost" id="mcr">🎲 Random code</button></div></div><div id="mcres"></div>${R12.strip("#/markcode")}<div class="pcard"><a href="#/r/whatisthismarking">🔤 r/whatisthismarking</a></div>`;
 setSide("whatisthismarking");
 const go=()=>{const raw=($("#mci").value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(!raw){toast("Type a code. Any code. Even a lie.");return}
  const r=RNG("mc|"+raw);const v=r.pick(R12_MC_V),pk=r.pick(R12_MC_PK),cf=r.int(61,99),dir=r.int(0,1)?"upside down":"right-way up";
  const res=/^\d{3}$/.test(raw)?`<div class="pcard"><div class="meta">Hang on, that one is real.</div><h2 style="margin:4px 0">${esc(raw)} on a resistor?</h2><p>If it's a resistor: <b>${raw[0]}${raw[1]}</b> × 10<sup>${raw[2]}</sup> Ω = <b>${(+(raw.slice(0,2))*Math.pow(10,+raw[2])).toLocaleString("en")} Ω</b>. If it's anything else, see the cry for help below.</p></div>`:"";
  $("#mcres").innerHTML=`${res}<div class="pcard mc-res"><div class="meta">Decoder says</div><div class="mc-code">${esc(raw)}</div><h2 style="margin:0 0 6px">It's ${esc(v)}.</h2><div class="mc-meta"><span>Confidence <b>${cf}%</b></span><span>Package <b>${esc(pk)}</b></span><span>Orientation <b>${dir}</b></span></div><div class="tool-nudge">💡 ${esc(r.pick(R12_MC_T))}</div></div>`;
  JUICE.beep(500+raw.length*30,.08,"square",.05)};
 $("#mcgo").onclick=go;$("#mci").onkeydown=e=>{if(e.key==="Enter")go()};
 $("#mcr").onclick=()=>{const al="ABCDEFGHJKLMNPRSTUVWXYZ0123456789";let s="";for(let i=0;i<3;i++)s+=al[Math.floor(Math.random()*al.length)];$("#mci").value=s;go()};
 go()}

/* ================= HAGGLE ETIQUETTE QUIZ ================= */
/* [question, [[option, points 0-2, lesson]…]] */
const R12_HQ=[
 ["You want 3 resistors that cost ¥0.05 each. The auntie says ¥1.5 in total. You…",[["Counter with ¥0.5. Hard.",0,"For tiny parts the price is the price. Haggling costs you more in goodwill than you save."],["Say 谢谢 and pay.",2,"Right. For tiny parts, haggling is minimal. Save your energy and goodwill for volume."],["Ask for a discount on 3 resistors.",1,"Polite, but it's three resistors. Save the question for a quantity that matters."]]],
 ["You need 1,000 pcs of a part. You…",[["Ask 'for 1,000 pcs, what's your best price?'",2,"Yes. Volume is real leverage. Ask at the quantity you will really buy."],["Ask 'how much for one?' then 'cheaper?'",0,"Price at 1 is not price at 1,000. Ask at your quantity."],["Say you'll buy 10,000 (you won't).",0,"You'll lose all trust. Quote the real quantity."]]],
 ["The auntie is eating lunch at 11:50. You…",[["Wait or come back at 13:00.",2,"Lunch is lunch. Respect it. You'll be remembered."],["Start haggling.",0,"Ouch. Wrong moment."],["Wave a 100 RMB note.",0,"Not a good look."]]],
 ["You're back for the 3rd time this week. You…",[["Say hi, mention last visit, ask for her best price.",2,"Repeat business is the real currency. Say it."],["Pretend it's your first time.",0,"She remembers. They always remember."],["Ask for 'friend price' loudly.",1,"Warm, but let her offer it."]]],
 ["She names a price. It's a bit high. You…",[["Ask politely if it can be a bit cheaper, then accept.",2,"Ask once. Smile. Accept the answer."],["Make a face and walk off.",0,"Theatre has a cost. You're also in her phone now (with a note)."],["Counter with half.",0,"Half price is an insult unless you're buying her whole stall."]]],
 ["You want an invoice (发票). You…",[["Ask before paying: 'can you issue an invoice?'",2,"Ask early; there may be a tax added. Better a clean paper trail."],["Ask after paying.",1,"Late, but possible. Next time, ask first."],["Don't ask.",0,"If you need one for your company, you need to ask."]]],
 ["The part is 'same same' as your datasheet part. You…",[["Compare the pinout and test it on the spot.",2,"Test and compare. 'Same' is not a spec."],["Buy 1,000.",0,"Buy 1 or 5, test, then buy the reel."],["Trust the auntie.",0,"She's lovely. She's also a seller. Test."]]],
 ["You buy a few parts. You…",[["Buy a few spares too.",2,"Spares are the cheapest insurance in the market."],["Buy exactly what you need.",1,"Then you'll come back. Spares save the trip."],["Buy 10x 'just in case'.",1,"Hoarding is a lifestyle. Be careful with storage."]]],
 ["At the end you say…",[["谢谢, and take a photo of the stall number (asked first).",2,"Perfect. Thank, photograph, WeChat. Next visit is easier."],["Nothing. Walk off.",0,"Aunties remember rude."],["'Next time' (you won't).",1,"If it's true, say it. If not, don't."]]],
 ["She offers you tea. You…",[["Accept. Drink. Say 谢谢.",2,"Tea is a relationship. It's rude to refuse and it's great tea."],["Refuse loudly.",0,"Not necessary."],["Accept and check your phone.",1,"The tea is for you AND for her. Put the phone down."]]]
];
const R12_HR=[[0,"Tourist Price","You asked for half price on a resistor. The auntie laughed, kindly. She doubled the price on your next order out of respect."],[8,"Polite Customer","You greet, ask, smile, pay. The auntie nods. You are known as 'the polite one'."],[13,"Returning Customer","You know the rhythm. You ask at your real quantity, you test, you come back. She keeps the good ones for you."],[17,"Auntie's Favourite","The auntie gives you tea, the reel at a fair price and a very small second reel. You're now in her WeChat as 'the nice one'."]];
function viewHaggleQuiz(){
 stat("r12haggle");document.title="Haggle Etiquette Quiz · bunchofbullshit";
 let i=0,sc=0;
 app.innerHTML=R9.head("🤝","Haggle Etiquette Quiz","10 questions. For <b>parts</b>, haggling is minimal. Relationships and repeat buys matter. Pass with kindness. Affectionate.")+`<div id="hqh"></div>${R12.strip("#/hagglequiz")}`;setSide("gentlehaggle");
 const host=()=>$("#hqh");
 const ask=()=>{const x=R12_HQ[i];host().innerHTML=`<div class="pcard"><div class="meta">Question ${i+1} / ${R12_HQ.length}</div><div class="hq-bar" style="margin:6px 0 10px"><i style="width:${Math.round(i/R12_HQ.length*100)}%"></i></div><h2 style="margin:0 0 10px;font-size:19px">${esc(x[0])}</h2><div class="lq-opts">${x[1].map((o,k)=>`<button class="btn ghost lq-o" data-k="${k}">${esc(o[0])}</button>`).join("")}</div></div>`;
  host().querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const o=x[1][+b.dataset.k];sc+=o[1];JUICE.beep(300+o[1]*200,.08,"triangle",.05);
   host().innerHTML=`<div class="pcard"><div class="meta">${o[1]===2?"✅ Nice":o[1]===1?"😐 OK":"❌ Auntie raises one eyebrow"}</div><p style="font-size:17px">${esc(o[2])}</p><button class="btn" id="hqn">${i+1<R12_HQ.length?"Next →":"See result"}</button></div>`;
   $("#hqn").onclick=()=>{i++;i<R12_HQ.length?ask():done()}})};
 const done=()=>{trophy("r12_haggle");if(sc>=17)trophy("r12_haggle_top");const rk=R12_HR.slice().reverse().find(r=>sc>=r[0]);LS.set("r12haggle",{sc,rk:rk[1]});
  host().innerHTML=`<div class="pcard" style="text-align:center"><div style="font-size:58px">👵</div><div class="meta">Your score: ${sc} / ${R12_HQ.length*2}</div><h1 style="margin:4px 0">${esc(rk[1])}</h1><p>${esc(rk[2])}</p><div class="tool-nudge">💡 The real lesson: in a parts market the leverage is quantity, repeat business and politeness, not theatre. Ask at the quantity you'll buy, ask for the invoice, test, say thanks.</div><div class="facbtns" style="justify-content:center"><button class="btn" id="hqa">🔁 Again</button><button class="btn ghost" id="hqc">🔗 Copy link</button></div></div>`;
  $("#hqa").onclick=()=>{i=0;sc=0;ask()};$("#hqc").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.origin+"/#/hagglequiz");toast("Link copied. Be nice.")}};
 ask()}
