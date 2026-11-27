/* bunchofbullshit — 🧰 Tools, round 5: Uncles & Aunties. Four toys + the Auntie popup. Client-side, nothing leaves your browser. Affectionate: universal uncle/auntie behaviour, never accents. */
TROPHIES.fed=["🥟","Fed Against Your Will","Accepted a dish from an auntie. You did not have a choice."];
TROPHIES.auntie=["🧓","Auntie Approved","Got an auntie's verdict. Grudging pride included."];
TOOLS.push(
 {id:"auntie",e:"🧓",n:"Auntie Feedback Simulator",d:"Paste your startup idea. Auntie will compare you to a cousin, ask your salary, feed you and, eventually, be proud."},
 {id:"forward",e:"📲",n:"Uncle WeChat Forward Generator",d:"One click: a forwarded health-and-tech warning with 47 roses and 'please share'."},
 {id:"cny",e:"🧧",n:"CNY Relatives Survival Game",d:"Dodge the questions: married? house? salary? Series A? Score in red envelopes."},
 {id:"eaten",e:"🥟",n:"Have You Eaten?",d:"Tally of every dish an auntie has forced on you. Refuse twice, accept on the third."}
);
const AU_LS_KEY="baunt";
const AU_DISH=["dumplings","a nine-dish lunch","half a watermelon","a whole steamed fish","kimchi (homemade)","lumpia","samosas","pho","onigiri","a tupperware of something","bak kwa","jackfruit","soup (it is always soup)","a pan of fried rice","tea eggs","pandan cake","a bag of oranges","dried mango","a pot of porridge","pancit","a mooncake (it's March)","roti (just one more)"];
function auLoad(){const d=LS.get(AU_LS_KEY,null);return d&&d.by?d:{n:0,by:{},refused:0}}
function auFeed(dish){const d=auLoad();d.n++;d.by[dish]=(d.by[dish]||0)+1;LS.set(AU_LS_KEY,d);trophy("fed");return d}
function auNum(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function auHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function auRng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- 1. Auntie Feedback Simulator ---------- */
const AU_FLAV={
 cn:{n:"Auntie (Chinese)",ch:"Auntie Mei",food:["Have you eaten? Sit, sit. Take a tangerine.","Aiyo, so thin! Eat first, then show me.","You come at lunch time? Good. Lunch is the meeting.","Take tea. Take dumplings. Take the other dumplings."],cousin:["Cousin Jason is a doctor. He also does this on weekends. I'm only saying.","Your cousin Wei's son has a stable job at a bank. A bank! I'm only saying.","The neighbour's daughter is a surgeon. She still calls her mother every day. Only informing you."],q:["How much do you earn? I'm asking because I care.","Is it stable? Stable means: does the money arrive every month?","And your marriage plans? This is a normal question."],end:["Hm. Not bad. I tell everyone at mahjong. Don't tell anyone I said.","Okay. I'm proud. I'm not saying it again. Take the oranges.","Good. Very good. Tell your mother. No, I'll tell your mother."]},
 sg:{n:"Auntie (Singapore)",ch:"Auntie Choo",food:["Eh, makan already? Come come, I cook too much lah.","Aiyah, why you so thin? Sit, sit, kopi first.","You eat first lah. Idea after. Idea no run away."],cousin:["My nephew also do this one, but he has CPF and condo. Just saying lah.","Mrs Tan's son is a doctor. Also very filial. I'm just saying lah.","Cannot compare, but my friend's daughter is already a director. Director! Just saying."],q:["So how much you earn? Don't be shy lah, I won't tell anybody. Only Mrs Lim.","Got bonus or not?","Got girlfriend or boyfriend or not? I'm not asking, I'm just asking."],end:["Eh, can lah. Not bad. Better than my nephew. Don't tell him.","Okay lah. I'm proud. Take the curry puffs.","Not bad hor. I will tell my mahjong friends. And my WhatsApp group. And the lift."]},
 kr:{n:"Ajumma (Korean)",ch:"Ajumma Park",food:["Have you eaten? No? Come. I made too much banchan. (I always make too much.)","Aigoo, so thin! Eat this. And this. And take this home.","Sit. Eat. Then talk. This is the rule."],cousin:["My friend's son is at a big company. Also a doctor's licence. Just telling you.","Your cousin got into a very good university and still calls his mother. I'm only saying.","The girl next door, she's a pharmacist. Pharmacist! Anyway."],q:["How much is your salary? I only ask because I worry.","Is your boss feeding you? Is the company stable?","Are you seeing someone? It's a natural question. (It's every question.)"],end:["Hmph. Not bad. I'll tell Mrs Choi. She will be jealous.","Fine. I'm a little proud. A little. Take the kimchi.","Good. Now you eat. And I'll nag you later about your health."]},
 ph:{n:"Tita (Filipino)",ch:"Tita Baby",food:["Anak, have you eaten? Come, there's pancit. There's always pancit.","Ay, so thin! Sit. Eat. Take lumpia for the road.","Eat first, then pitch. I'll pack some for you."],cousin:["Your cousin is a nurse abroad. She sends a balikbayan box every month. I'm only mentioning.","My friend's son is an engineer in Dubai. Engineer! Just saying, anak.","Boy's daughter is a lawyer already. I'm just saying."],q:["How much do you earn, anak? I'm not asking for me. For prayer.","Is it stable? Is there a pension?","So, when is the wedding? It's only a question."],end:["Okay anak. Not bad. I'll share it in the group chat. All four.","Ay, I'm proud. Don't tell Boy. Take pancit.","Good job anak. Now eat. And call your mother."]},
 in:{n:"Masi (Desi)",ch:"Masi Sunita",food:["Beta, have you eaten? One more roti. Just one. Just two.","So thin! Come, chai. And samosa. And that one too.","Sit, sit. First chai, then idea."],cousin:["Sharmaji's son just got promoted. I'm only informing you.","My friend's daughter is a doctor and also cooks. I'm saying nothing.","Your cousin Rohan is in the US. Also in a stable company. Just telling."],q:["How much salary? It's okay, you can tell Masi.","Is it a government job? No? Okay. Is it stable at least?","And marriage? I know a girl. Also a boy. Also a plumber."],end:["Hmm, okay. Good. I'll tell Sharmaji's wife. She will be jealous.","Not bad, beta. I'm proud. I'm not saying it again. Take the laddoo.","Good. Very good. Now eat the samosa. It's getting cold."]},
 vn:{n:"Bà (Vietnamese)",ch:"Bà ngoại Lan",food:["Ăn cơm chưa con? (Have you eaten yet?)","Con gầy quá! (So thin!) Sit. Soup first.","Eat. Eat. Then you tell me about your work."],cousin:["Your cousin is a doctor. Doctor! I'm only saying.","The neighbour's grandson is an engineer. A real engineer. I'm not saying anything.","Cousin Linh bought an apartment already. I'm only informing."],q:["How much money you make? Don't tell your mother I asked.","Is the job stable? Do they give you lunch?","When are you giving me a great-grandchild? It's only a question."],end:["Hm. Okay. Not bad. I'll tell my friends at the temple.","Fine. I'm a little proud. Take the soup. Take two.","Good. You work hard. Now eat. Eat more."]},
 jp:{n:"Obaachan (Japanese)",ch:"Obaachan Hana",food:["Please have tea. Have a mikan. Take three.","You look thin. Please eat. Please, please.","Please sit. First tea, then the idea."],cousin:["My friend's grandson works at a very big company. I'm only mentioning.","The neighbour's son became a doctor. It's good. I'm just saying.","Your cousin visits every month. I'm only saying."],q:["How much is your salary? It's okay. I won't tell the neighbours (a bit).","Is your company stable? Do they have a pension?","When will you marry? ...Only asking."],end:["Hm. A very good idea. (The face says: I'll pretend I didn't hear it. The eyes say: proud.)","Yes. Good. Take some rice crackers. Take all of them.","Mm. I'm a little happy. Please don't tell anyone."]}
};
const AU_RULES=[
 [/\bapp\b|\bapps\b/i,`An app? Why an app? Can I hold it? Does it cook?`,`Real tip: if the device only works with the app, the app is the product. Make the device work for the basics (setup, offline, reset) without it.`],
 [/\bai\b|artificial|gpt|llm/i,`AI? What does the AI eat? Who feeds it? Who is responsible when it is wrong?`,`Real tip: write down what the AI decides, and what happens when it's wrong. Investors, regulators and aunties will all ask.`],
 [/battery|lipo|li-ion|lithium|charger|charging/i,`A battery? It gets warm, no? Warm is dangerous. Please put a fuse. I'm only saying.`,`Real tip: battery means UN 38.3 testing, protection circuit, shipping rules and regional safety standards. Start the paperwork early; it's slower than the design.`],
 [/subscription|saas|monthly/i,`Every month? Why every month? I already bought the thing.`,`Real tip: if you charge monthly, say clearly what the customer gets every month. 'Updates' is not an answer.`],
 [/pet|dog|cat\b|puppy|kitten/i,`For the dog? The dog is happy with a stick. But OK. Will he chew it?`,`Real tip: test pet products with a real chewing animal and check for small parts and swallowing risks. Cute isn't a test.`],
 [/baby|kid|child|toddler|toy/i,`For children? Children put everything in their mouth. Small parts? Sharp parts? Please be careful.`,`Real tip: anything for kids needs toy safety and chemical rules (in the EU: EN 71, REACH). Do not skip them.`],
 [/smart|wifi|wi-fi|connected|iot|bluetooth|ble\b/i,`Why does it need Wi-Fi? My kettle is 30 years old and has no Wi-Fi. It's very reliable.`,`Real tip: use a pre-certified radio module. It saves months and money at the lab.`],
 [/crypto|blockchain|nft|web3|token/i,`Block what? Chain what? Please eat something. Then explain, slowly.`,`Real tip: if you can explain your product without the word 'chain', do that. Customers have no use for the chain.`],
 [/robot|drone|automation/i,`A robot? Can it wash the dishes? If it can wash dishes, I can believe in it.`,`Real tip: automation products live or die on reliability, safety zones and service. Plan the service model on day one.`],
 [/solar|energy|power bank/i,`Energy? Is it expensive? How long to earn the money back? I will calculate. I have a calculator.`,`Real tip: show the payback time, and be honest about the assumptions. People trust ranges more than single numbers.`],
 [/wearable|watch|ring|band|glasses/i,`You wear it? On the body? Does it itch? Is it comfortable for old people too?`,`Real tip: skin contact means material testing and a long wear trial. Test with 20 real people for 2 weeks before tooling.`],
 [/mirror|lamp|light|led/i,`A light? Is it bright? Is it too bright? My eyes are not what they were.`,`Real tip: for lights, check flicker and glare. They're the first things users notice and the last things engineers test.`],
 [/kettle|toaster|cook|kitchen|rice/i,`A kitchen thing? Oh. Now I'm interested. Can it make rice for 8 people? No? Then no.`,`Real tip: for heating appliances, safety certification and thermal fuses are non-negotiable. Don't cost-down the fuse.`]
];
const AU_GEN=[`Hm. And who is going to buy it? I mean really buy it, not 'like' it.`,`It sounds good. But sounds are free. Do you have one? Can I hold one?`,`Your plan has a lot of words and no price. What is the price?`,`How many have you sold? Not 'pre-ordered'. Sold.`,`It's a good idea. It's also what my neighbour's son tried in 2018. He's fine now.`,`Don't make it too complicated. A good product is simple, like a good soup.`];
const AU_GEN_TIP=[`Real tip: before you design more, sell 10 to real strangers at a real price. It's the cheapest test there is.`,`Real tip: write down the price and the unit cost on the first page. Everything else can be fuzzy.`,`Real tip: do a 5-minute demo with a real unit for someone who has never seen it. Watch their hands, not their face.`];
function viewAuntie(){
 const t=TOOLS.find(x=>x.id==="auntie");document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="meta">Paste your startup idea or product. Choose an auntie. She will have opinions. <b>Nothing is sent anywhere.</b></div>
  <div class="tool-form" style="grid-template-columns:1fr"><label>Your idea / product <textarea id="afi" rows="4" placeholder="A smart mug that tells you when your tea is cold, with an app and AI" style="width:100%;padding:8px;font:inherit;border:1px solid var(--bd);border-radius:6px;background:var(--soft);color:var(--ink)"></textarea></label>
  <label>Which auntie? <select id="afs">${Object.keys(AU_FLAV).map(k=>`<option value="${k}">${AU_FLAV[k].n}</option>`).join("")}<option value="rand">Surprise me</option></select></label></div>
  <div class="tool-row"><button class="btn" id="afgo">🧓 Ask Auntie</button><button class="btn ghost" id="afre">↻ Ask a different auntie</button><button class="btn ghost" id="afcp">📋 Copy verdict</button></div>
  <div class="tool-out af-out" id="afout" style="display:none"></div>`);
 let cur="",cnt=0;
 function run(){
  const idea=$("#afi").value.trim();if(!idea){toast("Auntie says: say something first. She is waiting.");return}
  let k=$("#afs").value;const keys=Object.keys(AU_FLAV);
  const r=auRng(auHash(idea+"|"+k)+cnt*977);if(k==="rand")k=keys[Math.floor(r()*keys.length)];
  const A=AU_FLAV[k],P=a=>a[Math.floor(r()*a.length)];
  const hits=AU_RULES.filter(x=>x[0].test(idea));const rule=hits.length?hits[Math.floor(r()*hits.length)]:null;
  const parts=[["🍲",P(A.food)],["💬",P(A.q)],["👩‍⚕️",P(A.cousin)]];
  if(idea.length<18)parts.push(["🤨","That's all? One short line? Sit. Tell me properly. I have time. I have also made soup."]);
  parts.push(["🔍",rule?rule[1]:P(AU_GEN)]);
  const tip=rule?rule[2]:P(AU_GEN_TIP);
  parts.push(["💡",tip]);
  parts.push(["🥹",P(A.end)]);
  cur=A.n+" says:\n"+parts.map(p=>p[0]+" "+p[1]).join("\n");
  $("#afout").style.display="block";
  $("#afout").innerHTML=`<div class="af-who">${esc(A.n)} <span class="meta">· is looking at your idea over her glasses</span></div>`+parts.map(p=>`<div class="af-line${p[0]==="💡"?" tip":""}"><span>${p[0]}</span><div>${esc(p[1])}</div></div>`).join("");
  trophy("tool");trophy("auntie")}
 $("#afgo").onclick=()=>{cnt=0;run()};$("#afre").onclick=()=>{cnt++;run()};$("#afcp").onclick=()=>copyTxt(cur||"Ask Auntie first.");toolWire()}

/* ---------- 2. Uncle WeChat Forward Generator ---------- */
const FW_HEAD=["🚨🚨 URGENT 🚨🚨 PLEASE READ 🚨🚨","❗❗ VERY IMPORTANT ❗❗ FOR YOUR FAMILY ❗❗","⚠️ DOCTORS DON'T WANT YOU TO KNOW ⚠️","🙏🙏 PLEASE SHARE 🙏🙏 IT MAY SAVE A LIFE 🙏🙏","📢 JUST IN 📢 FROM A VERY RELIABLE FRIEND 📢","🌹🌹 GOOD MORNING 🌹🌹 HEALTH TIP 🌹🌹"];
const FW_SRC=["A famous professor from a famous university (name forgotten) says:","A doctor friend of my friend's cousin says:","Experts at a big hospital say:","My neighbour, who knows a man in the army, says:","A study (I did not read it) shows:","Someone very wise has told me:"];
const FW_CLAIM=[
 `Never charge your {fw} at night. The {fw} will remember. It remembers everything.`,
 `Do NOT put your {fw} near the rice cooker. The rice cooker can hear it. The rice will know.`,
 `Drinking cold water after {n} p.m. is the cause of {ail}. Drink hot water. Always hot water.`,
 `If you look at the {fw} for more than {n} minutes, the {fw} will look back. Look away first.`,
 `Wi-Fi from the neighbour's {fw} is entering your {ail} through the wall. Wear a scarf.`,
 `A new law says all {fw}s must be registered by Friday. It's true. My friend's nephew saw the PDF of a PDF of a screenshot.`,
 `Keeping your {fw} in the left pocket is 'ok'. In the right pocket it's 'less ok'. In a back pocket, 'ask a doctor'.`,
 `Eating {food} before sleep cures {ail}. Eating {food} after sleep also cures {ail}. Eat {food}.`,
 `The {fw} battery can explode if you think about it too much. Think about something else. Think about {food}.`,
 `A scientist has proved that houseplants charge the {fw} if you sing to them in the morning.`,
 `Never microwave {food} in a sealed container. Also never microwave a {fw}. Also: microwaves know.`,
 `Your {ail} is caused by cold air from the fan. Switch the fan off. Also switch off the {fw}. Also the window.`
];
const FW_FOOD=["ginger","walnuts","tea","porridge","oranges","garlic","wolfberries","a banana (potassium!)","soup"];
const FW_AIL=["bad knees","tired eyes","a cold","wind in the stomach","low energy","a stiff neck","brain fog"];
const FW_THREAT=[`Share this to 10 groups in 10 minutes or your {fw} will stop working.`,`If you do not forward this, nothing will happen. But maybe something will.`,`Please forward to everyone you love, and to {n} people you don't know well.`,`Last time someone didn't share this, their {fw} stayed on 3% for a week. True story.`,`I forwarded this to {n} groups and my {ail} is better. I'm not saying it's connected.`];
const FW_TIP=[`💡 (Real tip hidden in this forward: do not charge a damaged or swollen battery, and do not leave it unattended on a bed or sofa. Everything else here: please don't.)`,`💡 (Real tip: if a forward claims a 'new law' or a 'study', look up the original source before you share. 30 seconds.)`,`💡 (Real tip: unplug cheap chargers during thunderstorms. The rest of this message: no.)`];
function fwGen(mode){
 const f=a=>a[Math.floor(Math.random()*a.length)];
 const fill=s=>s.replace(/\{fw\}/g,()=>f(["lithium battery","phone","charger","router","earphones","microwave","Wi-Fi","LED lamp"])).replace(/\{n\}/g,()=>auNum(3,18)).replace(/\{ail\}/g,()=>f(FW_AIL)).replace(/\{food\}/g,()=>f(FW_FOOD));
 const claims=[fill(f(FW_CLAIM)),fill(f(FW_CLAIM))];
 const roses=auNum(11,47),sun=["🌅","🌄","☀️","🌞"][auNum(0,3)];
 const body=[f(FW_HEAD),"",fill(f(FW_SRC)),"1️⃣ "+claims[0],"2️⃣ "+claims[1],"",fill(f(FW_THREAT)),"","🌹".repeat(roses)+sun,"Forwarded "+(mode==="wa"?"many times":"99+ times")+(Math.random()<.5?"\n转发 (zhuǎnfā) · please share 🙏":"\nPlease share 🙏🙏🙏")];
 if(Math.random()<.14)body.splice(7,0,f(FW_TIP));
 return body.join("\n")}
function viewForward(){
 const t=TOOLS.find(x=>x.id==="forward");document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-row"><label>Chat <select id="fwm"><option value="wc">WeChat (family group)</option><option value="wa">WhatsApp (family group)</option></select></label><button class="btn" id="fwgo">📲 Forward!</button><button class="btn ghost" id="fwcp">📋 Copy</button></div>
  <div class="fw-wrap"><div class="fw-top" id="fwtop">Family Group (47) 👨‍👩‍👧‍👦</div><div class="fw-bubble" id="fwb"></div><div class="fw-meta" id="fwc"></div></div>
  <div class="meta" style="margin-top:6px">Everything here is made up. If you receive one for real: say thanks, check the source, reply with a hot-water emoji.</div>`);
 let cur="";const tally=()=>{const n=(LS.get("bfwd",0)||0);$("#fwc").textContent=`🙏 You have forwarded ${n} ${n===1?"thing":"things"} to 10 groups each (that's ${n*10} groups, and still no luck).`};
 function go1(){cur=fwGen($("#fwm").value);$("#fwb").textContent=cur;const n=(LS.get("bfwd",0)||0)+1;LS.set("bfwd",n);tally();trophy("tool");const b=$("#fwb");b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}
 $("#fwm").onchange=()=>{$("#fwtop").textContent=$("#fwm").value==="wa"?"Family Group (53) 🏠":"Family Group (47) 👨‍👩‍👧‍👦";go1()};
 $("#fwgo").onclick=go1;$("#fwcp").onclick=()=>copyTxt(cur);go1();toolWire()}

/* ---------- 3. CNY Relatives Survival Game ---------- */
const CNY_Q=[
 {w:"Auntie Mei",q:"So. When are you getting married?",o:[["'When the BOM is final.'",-5,-1,"'So never.' She pats your hand.",""],["'Eat first, Auntie. Is that the fish?'",10,1,"She is so busy feeding you she forgets the question. For eleven minutes.",""],["'I'm focusing on my career.'",5,0,"'Career? Fine. Marriage is also a career.'",""]]},
 {w:"Uncle Raj",q:"When are you buying a house? Land is going up.",o:[["'Uncle, I'm renting a factory line first.'",8,1,"Uncle approves of the word 'factory'. And 'line'. It's a start.","Real tip: don't buy equipment on day one. Rent capacity first, buy when volume is proven."],["'After Series A.'",-5,-2,"'What is Series A? Is it a floor?'",""],["'Uncle, what do you think?'",12,2,"Uncle talks for 40 minutes. You nod. He leaves thinking you're a genius.",""]]},
 {w:"Tita Baby",q:"Anak, how much do you earn? Is it stable?",o:[["'Stable-ish.'",0,-1,"'Ay. 'Ish' is not a unit.'",""],["'Honestly, it goes up and down.'",5,2,"She puts a lumpia on your plate in sympathy. A big one.",""],["'Tita, did you make the pancit?'",10,0,"She did. There's a story. There's a second story. You're safe.",""]]},
 {w:"Masi Sunita",q:"Sharmaji's son just got a big promotion. What about you?",o:[["'Good for him!'",5,1,"Masi nods. She expected a fight. She's slightly disappointed.",""],["'I'm shipping a product.'",8,1,"'A product? Of what? Is it a stable one?'",""],["'Masi, one more samosa please.'",12,0,"Three samosas arrive. And the next question is delayed.",""]]},
 {w:"Ba Ngoai Lan",q:"Con, ăn cơm chưa? You are too thin.",o:[["'I'm full, Ba.'",-8,-2,"Wrong answer. A mountain of rice appears.",""],["'Not yet, Ba.'",10,1,"The soup is already coming. It was always coming.",""],["'I ate. But I could eat.'",12,2,"Perfect answer. You are the favourite for 4 minutes.",""]]},
 {w:"Uncle Wang",q:"My friend can make your product cheaper. He's in the next building.",o:[["'Uncle, can I see a sample first?'",10,1,"He nods. He's impressed. 'Smart. Like me.'","Real tip: always see a sample and a similar past job before you switch supplier."],["'Send me his number!'",-2,-1,"He sends 14 numbers. All of them are him.",""],["'My supplier is already family.'",5,0,"'Family? What's his name?' You can't answer.",""]]},
 {w:"Auntie Choo",q:"Your cousin Jason is a doctor, a pilot and has a house. What do you do again?",o:[["'I make hardware.'",2,0,"'Hardware? Like a hammer?' 'Like a hammer.'",""],["'I'm a bit like a doctor, but for factories.'",8,2,"She stops chewing. You may have invented something.",""],["'Is Jason here? I'd love to meet him.'",10,1,"Jason doesn't exist. This is a trap. You survive.",""]]},
 {w:"Ajusshi Kim",q:"Come to hoesik tonight. One drink. Only one.",o:[["'Sure, only one.'",-12,-2,"It is never one. It is nine. You will sing.",""],["'I have an early flight.'",4,0,"'Flight? Take the next one.'",""],["'I'll bring the soup. For the morning.'",10,2,"The ajusshi weeps with joy. You are family.",""]]},
 {w:"Obaachan Hana",q:"Why do you throw away things that still work?",o:[["'It had an app, Obaachan.'",3,1,"'An app is not a reason.' She repairs your headphones with tape.",""],["'I didn't, I donated it.'",6,0,"'Good. Good boy.'",""],["'Can you fix this one too?'",12,2,"She does it in 20 minutes. With tape. It's better than new.","Real tip: design for repair: standard screws, no glue, a parts list online. Obaachan would approve."]]},
 {w:"Uncle Ah Seng",q:"Your startup got moat or not? I'll draw you on the napkin.",o:[["'Please draw, Uncle.'",12,2,"He draws a castle with a river and writes 'GOOD PRODUCT'. It's the best pitch advice you've had.",""],["'Our moat is the community.'",-3,-1,"'Which community? The WhatsApp one? Aiyo.'",""],["'Kopi, Uncle?'",8,0,"He nods. He loves you now.",""]]},
 {w:"Uncle Thermos Chen",q:"Why do you look tired? Are you drinking hot water?",o:[["'I'm drinking coffee.'",-8,-2,"Silence. Then the thermos comes out. You will drink.",""],["'Yes, Uncle. Hot.'",10,1,"He nods slowly and pours more. Both of you feel great.",""],["'I'm tired because of a deadline.'",3,0,"'Deadline? Hot water. And scarf.'",""]]},
 {w:"Everyone",q:"What exactly is your job? Explain in one sentence.",o:[["'I help companies build things in factories.'",12,2,"Silence. Then: 'oh! like a manager!' Close enough.","Real tip: a good one-sentence pitch works on investors, relatives and children."],["'It's complicated. Three layers of PCB and a DFM review...'",-6,-2,"Everyone's eyes slowly glaze over. Someone starts eating.",""],["'I'm a big deal. Ask my mother.'",0,0,"Your mother is in the kitchen. She says 'yes, yes, he's very busy.'",""]]}
];
function viewCny(){
 const t=TOOLS.find(x=>x.id==="cny");document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="meta">The whole family at one table. {n} questions. Survive with your face, stamina and red envelopes. <i>(Works for Diwali, Eid, Christmas and every family dinner anywhere.)</i></div>
  <div class="moq-top"><span>🧧 Red envelopes <b id="cnyh">0</b></span><span>😊 Face <b id="cnyf"></b></span><span>🥟 Round <b id="cnyr"></b></span></div>
  <div class="moq-log" id="cnyl" style="max-height:340px"></div><div class="tool-row" id="cnyo" style="flex-direction:column;align-items:stretch"></div>`.replace("{n}","7"));
 let S;
 const say=(w,t,c)=>{S.log.push([w,t,c||""])};
 function reset(){const idx=CNY_Q.map((q,i)=>i).sort(()=>Math.random()-.5).slice(0,7);S={q:idx,i:0,hb:0,face:3,log:[],over:false};say("Narrator","You arrive at the family dinner. Someone hands you tea, then a bowl, then a second bowl. The first relative turns towards you.");draw()}
 function draw(){
  $("#cnyh").textContent="¥"+Math.max(0,S.hb*10);$("#cnyf").textContent="❤️".repeat(Math.max(0,S.face))+"🖤".repeat(Math.max(0,3-S.face));$("#cnyr").textContent=Math.min(S.i+1,7)+"/7";
  $("#cnyl").innerHTML=S.log.map(l=>`<div class="mb ${l[2]}"><b>${esc(l[0])}</b> ${esc(l[1])}</div>`).join("");$("#cnyl").scrollTop=1e6;
  if(S.over){$("#cnyo").innerHTML=`<button class="btn" id="cnyre">🔁 Another dinner</button>`;$("#cnyre").onclick=reset;return}
  const q=CNY_Q[S.q[S.i]];$("#cnyo").innerHTML=`<div class="meta"><b>${esc(q.w)}:</b> ${esc(q.q)}</div>`+q.o.map((o,k)=>`<button class="btn ghost" style="white-space:normal;text-align:left" data-k="${k}">${esc(o[0])}</button>`).join("");
  $("#cnyo").querySelectorAll("button").forEach(b=>b.onclick=()=>pick(+b.dataset.k))}
 function pick(k){
  const q=CNY_Q[S.q[S.i]],o=q.o[k];say(q.w,q.q,"");say("You",o[0].replace(/^'|'$/g,""),"you");say(q.w,o[3],"");
  if(o[4])say("💡",o[4].replace(/^Real tip: /,""),"tip");
  S.hb+=o[1];S.face=Math.max(0,Math.min(3,S.face+o[2]));S.i++;
  if(S.face<=0){say("Result","You retreat to the kitchen 'to help'. The aunties follow, with food. You are fed. You will not be asked anything for 20 minutes.","res");S.over=true;trophy("tool");draw();return}
  if(S.i>=7){const n=S.hb*10;const g=n>=250?["🧧 Legend. You walk out with a thick envelope, two tupperwares and your dignity. The aunties call you 'such a good child'.",`¥${n}`]:n>=120?["🧧 Survivor. A medium envelope and a bag of oranges. Someone says 'you've grown'. It's the nicest review of the year.",`¥${n}`]:n>=0?["🧧 Barely. A thin envelope, one lecture and five tangerines. You are invited again next year (mandatory).",`¥${Math.max(0,n)}`]:["🧧 Roasted. You owe two relatives a visit and one auntie a call. But you ate well.",`¥0`];
   say("Result",`${g[0]} Final envelope: ${g[1]}.`,"res");S.over=true;trophy("tool")}
  draw()}
 reset();toolWire()}

/* ---------- 4. Have You Eaten? ---------- */
const AU_REFUSE=[`'No no, I'm full.' (Auntie: ...)`,`'Really, I'm fine.' (Auntie: a second plate arrives.)`,`'Okay, a small bit.' (A large bit.)`];
const AU_POP=[
 ["Auntie Mei","🥟","Have you eaten? You look thin. Take this {dish}."],["Tita Baby","🍝","Anak, there's {dish}. It's only a little. (It's a lot.)"],["Ba Ngoai Lan","🍜","Ăn cơm chưa con? Here's {dish}. Eat."],["Masi Sunita","🥘","Beta, take {dish}. One more. Just one. Just two."],["Ajumma Park","🥬","Aigoo, so thin. Take {dish}. I made too much. (Always.)"],["Obaachan Hana","🍵","Please have tea. And {dish}. Please. Please."],["Auntie Choo","🍛","Eh, makan already? I cook too much lah. Take {dish}."],["Uncle Thermos Chen","🫖","Drink hot water. Also take {dish}. And a scarf."],["Auntie Lin","🀄","Eat {dish}, then we discuss the price. The price is after the soup."],["Uncle Raj","🍵","Chai? Also {dish}. My cousin made it. My cousin always makes it."]
];
function auSummon(){
 if($("#auntiepop"))return;const p=AU_POP[Math.floor(Math.random()*AU_POP.length)];const dish=AU_DISH[Math.floor(Math.random()*AU_DISH.length)];
 const el=document.createElement("div");el.id="auntiepop";el.className="auntie-pop";
 el.innerHTML=`<button class="ap-x" aria-label="Dismiss">✕</button><div class="ap-h"><span class="ap-e">${p[1]}</span><b>${esc(p[0])}</b></div><div class="ap-t">${esc(p[2].replace("{dish}",dish))}</div><div class="ap-b"><button class="btn" data-a="yes">I ate 🙏</button><button class="btn ghost" data-a="no">Not yet…</button></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add("show"));
 const close=()=>{el.classList.remove("show");setTimeout(()=>el.remove(),300)};
 el.querySelector(".ap-x").onclick=()=>{close();toast("She sighs. She will be back. With soup.")};
 el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const yes=b.dataset.a==="yes";auFeed(dish);close();toast(yes?"'Liar. But good.' You've been fed "+dish+".":"'I knew it.' You've been fed "+dish+".",3200)})}
function auSchedule(){
 try{if(sessionStorage.getItem("baushown"))return;if(LS.get("bauopt",true)===false)return;
  const wait=25000+Math.random()*45000;
  setTimeout(()=>{try{if(sessionStorage.getItem("baushown"))return;if(LS.get("bauopt",true)===false)return;if(document.querySelector(".modal.show"))return;sessionStorage.setItem("baushown","1");auSummon()}catch(e){}},wait)}catch(e){}}
function viewEaten(){
 const t=TOOLS.find(x=>x.id==="eaten");document.title=t.n+" · bunchofbullshit";setSide("");
 app.innerHTML=toolShell(t,`<div class="tool-big"><div class="tool-num" id="eN">0</div><div class="meta" id="eS"></div></div>
  <div class="moq-log" id="eL" style="max-height:200px"></div>
  <div class="tool-row"><button class="btn" id="eY">😋 Yes please</button><button class="btn ghost" id="eNo">🙅 'No thank you, I'm full'</button><button class="btn ghost" id="eP">🧓 Summon an auntie now</button></div>
  <label class="tool-row" style="gap:8px"><input type="checkbox" id="eOpt"> Let an auntie interrupt me once per session (random, after ~30–70 s)</label>
  <table class="t" id="eT"></table>`);
 let ref=0;
 const draw=()=>{const d=auLoad();$("#eN").textContent=d.n;const kg=(d.n*0.35).toFixed(1);$("#eS").textContent=d.n?`dishes accepted so far · about ${kg} kg of food · ${d.refused||0} polite refusals (all overruled)`:"No dishes yet. Please sit. Someone will come.";
  const rows=Object.entries(d.by).sort((a,b)=>b[1]-a[1]);$("#eT").innerHTML=rows.length?`<tr><th>Dish</th><th>Times</th></tr>`+rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join(""):""};
 const say=(w,t,c)=>{const l=$("#eL");l.insertAdjacentHTML("beforeend",`<div class="mb ${c||""}"><b>${esc(w)}</b> ${esc(t)}</div>`);l.scrollTop=1e6};
 say("Auntie","Have you eaten?");
 $("#eY").onclick=()=>{const d=AU_DISH[auNum(0,AU_DISH.length-1)];auFeed(d);ref=0;say("You","Yes please.","you");say("Auntie","Good. "+d[0].toUpperCase()+d.slice(1)+". Eat. There's more.");draw();trophy("tool")};
 $("#eNo").onclick=()=>{ref++;const dd=auLoad();dd.refused=(dd.refused||0)+1;LS.set(AU_LS_KEY,dd);say("You",AU_REFUSE[Math.min(ref,3)-1].split(" (")[0].replace(/^'|'$/g,""),"you");
  if(ref<3){say("Auntie",ref===1?"You're not full. Look at you. Eat a little.":"A little. Just a little. It's only soup.")}else{const d=AU_DISH[auNum(0,AU_DISH.length-1)];auFeed(d);say("Auntie","The third refusal is a yes. Here: "+d+". Eat.");ref=0;trophy("tool")}draw()};
 $("#eP").onclick=()=>{const prev=$("#auntiepop");if(prev)prev.remove();auSummon()};
 $("#eOpt").checked=LS.get("bauopt",true)!==false;$("#eOpt").onchange=e=>{LS.set("bauopt",!!e.target.checked);toast(e.target.checked?"She will be back.":"Auntie is hurt. She will make soup anyway.")};
 draw();toolWire()}

const TOOLEXTRA={auntie:viewAuntie,forward:viewForward,cny:viewCny,eaten:viewEaten};
auSchedule();
