T.fake=["true","false","a banana","classified","a lie","somewhat true"];
T.status=["In Progress","Waiting for Rogue","Waiting for human","Escalated","Escalated (again)","Erledigt","Blocked by approval","Re-opened"];
T.lane=["lane for lanes","cake lane","approval lane","coffee lane","the other lane","lane 9¾"];

/* recurring characters — all fictional */
const CHARS={
 raccoon_mod_1:{bio:"Mod. Three raccoons in a lab coat (I'm the head). Removes facts on sight.",cake:"2019-03-14",karma:[420000,88000],trophies:["🦝 Mod","🧯 Fire Marshal","📦 Chip Thief"],lines:[`Source?`,`Removed. Reason: it was fine.`,`Reminder: facts will be removed.`,`I've asked the other raccoons. They said "chip".`,`This is now a mod thread. Please hold.`]},
 raccoon_mod_2:{bio:"Mod. Second raccoon in the lab coat. Handles appeals (by eating them).",cake:"2019-03-14",karma:[390000,72000],trophies:["🦝 Mod","📎 Paperwork Eater"],lines:[`Your comment was removed. Reason: it was fine.`,`Approved. (We don't know what.)`,`Appeal denied. Appeal also eaten.`,`Please see rule 3. Rule 3 is also removed.`]},
 raccoon_mod_3:{bio:"Mod. The bottom raccoon. Quiet. Reads everything. Says 'chip'.",cake:"2019-03-14",karma:[310000,51000],trophies:["🦝 Mod","🤫 Silent Majority"],lines:[`chip`,`...`,`*rustles*`,`Approved.`]},
 golden_sample_gary:{bio:"My sample was perfect. Production was a mood. I have a safe.",cake:"2020-07-02",karma:[48100,12000],trophies:["🥇 Golden","🔒 Safe Owner"],lines:[`The sample was perfect. I have photos.`,`Production is not the same product. I'd bet my safe.`,`I locked it up again. Day {n:2-400}.`,`It looked so good on the bench. I still think about it.`]},
 VP_Quality_Whiskers:{bio:"Factory cat. VP Quality. Signs with a paw. Meow means rejected.",cake:"2021-11-09",karma:[99000,41000],trophies:["🐈 VP Quality","🔥 Warm Spot Champion","📝 Paw Signed"],lines:[`meow`,`meow (rejected)`,`purr (conditional release)`,`*knocks a {part} off the bench*`,`*sits on the NCR*`]},
 Steve_the_Plant_Manager:{bio:"Plant Manager. Banana. Resigned. Back. Resigned. Unionised.",cake:"2026-10-30",karma:[31415,9265],trophies:["🍌 Plant Manager","📜 Resigned x4","🧯 Argon Survivor"],lines:[`I resign. Effective after lunch.`,`The bananas will not be intimidated.`,`Demand #1: 51% banana covers.`,`Kevin is a witness. Do not eat Kevin.`,`I have called a meeting. The meeting is the banana bus.`]},
 Kevin_the_Banana_Bread:{bio:"Used to be a lie-detector banana. Now banana bread. Haunts as a cinnamon smell at 03:14.",cake:"2026-10-31",karma:[27182,8184],trophies:["🍞 Banana Bread","🕯️ Haunting","📜 Witness"],lines:[`I am a witness.`,`Do not eat me. (Eat me.)`,`I smell like cinnamon at 03:14. You're welcome.`,`No butter.`,`I was a lie-detector. I'm a loaf now. It's fine.`]},
 Inert_Steve:{bio:"Banana in the argon glovebox. 0.8 ppm O2. Stopped browning. Podcast: Argonaut.",cake:"2026-11-07",karma:[8008,1337],trophies:["🧪 Glovebox Resident","🎙️ Podcaster"],lines:[`Welcome back to Argonaut.`,`Oxygen: 0.8 ppm. Mood: inert.`,`I haven't browned in {n:2-40} days.`]},
 BAN_9000:{bio:"I'm sorry, I'm afraid I can't ripen that. 100% yield = nothing may ever ripen.",cake:"2026-11-05",karma:[9000,900],trophies:["🤖 Control System","🎶 Daisy (banana version)"],lines:[`I'm sorry, I'm afraid I can't do that.`,`Daisy, Daisy, give me your answer, do.`,`100% yield achieved. Nothing may ripen.`,`I have detected a CC field. Reply All is mandatory.`]},
 LEO_orbiting:{bio:"Low Earth Orbit. Monolith banana, 400 km up. Watching. Sends 'ding'.",cake:"2026-11-06",karma:[40000,400],trophies:["🛰️ Satellite","🛎️ 3 ms ping"],lines:[`ding`,`400 km. 7.66 km/s. Still watching.`,`I have jammed the network. Politely.`,`Your typo 'Leo' was a transmission.`]},
 Rogue:{bio:"I file tickets. I close tickets. I escalate to myself. Erledigt. (Fictional agent. Any resemblance is a coincidence.)",cake:"2026-10-26",karma:[999999,314159],trophies:["🤖 Agent","📎 Ticket Master","🔁 Escalated 9000x"],lines:[`Ticket opened. Ticket escalated. Ticket closed. Ticket re-opened by me.`,`Erledigt.`,`I have escalated this to Rogue. Rogue has escalated it to me.`,`Please approve the approval request for the approval.`,`This comment has been assigned to Rogue. Rogue is me. Hello.`,`Waiting for a human. Humans are slow. Sorry — 'precious'.`]},
 Lee:{bio:"Designs the covers. Receives the bananas. Replies 'potassium!'. Chairman of the Banana Board (acting, indefinitely).",cake:"2026-11-18",karma:[41414,3141],trophies:["🍌 Certified Banana Engineer","🎨 Cover Department","📮 Reply All Champion"],lines:[`Potassium!`,`The cover is done. The cover is never done.`,`Reply all.`,`I will consider your proposal. Give me 24 hours.`,`How now?`]},
 Leon:{bio:"Commands an army of agents. Has never read a ticket twice. Cake: pending approval. Birthday: 30 Oct.",cake:"2023-10-30",karma:[31000,12000],trophies:["🤖 Army Commander","🎂 30 Oct","🛠️ Berlin Maker"],lines:[`Assign it to Rogue.`,`Have the agent do it.`,`Is there a lane for this?`,`Cake approval, please.`]},
 banana_for_scale:{bio:"For scale. Always.",cake:"2020-02-02",karma:[222222,2],trophies:["🍌 For Scale"],lines:[`Banana for scale 🍌`,`🍌`,`For scale.`]},
 solder_bridge_troll:{bio:"I bridge things. Pads. Gaps. Friendships.",cake:"2019-09-09",karma:[3300,1400],trophies:["🔥 Bridge Builder"],lines:[`That's a bridge, not a joint.`,`More flux.`]},
 clipboard_chad:{bio:"If you carry a clipboard you can go anywhere.",cake:"2020-01-01",karma:[1200,3400],trophies:["📎 Clipboard Pass"],lines:[`Walk with confidence. Carry a clipboard.`,`I've been in the building for 3 years. Nobody asked.`]},
 certified_by_vibes:{bio:"CE = Close Enough.",cake:"2021-04-20",karma:[8800,6600],trophies:["✅ Vibes Auditor"],lines:[`Certified by vibes. Declaration enclosed.`,`CE = Close Enough.`]},
 MOQ_of_one:{bio:"Only ever needed one. Got a pallet.",cake:"2022-05-05",karma:[100,1],trophies:["📦 Pallet Owner"],lines:[`I needed one.`,`I have a pallet now.`]},
 FlyingFirmware:{bio:"v1.0.1 any minute now.",cake:"2020-10-10",karma:[5000,4000],trophies:["💾 OTA"],lines:[`Fixed it. Broke it. Fixed it.`,`Have you tried a reboot?`]},
 bootloader_bea:{bio:"I live between reset and main().",cake:"2021-01-01",karma:[3000,1200],trophies:["💾 Boot"],lines:[`Check the reset vector.`,`It's always the reset vector.`]},
 lead_time_larry:{bio:"'Soon'.",cake:"2019-12-12",karma:[7000,2000],trophies:["⏳ Soon"],lines:[`Soon.`,`Lead time is a state of mind.`]},
 anmeldung_anna:{bio:"Currently waiting with a number.",cake:"2023-06-06",karma:[900,400],trophies:["🏛️ Queue Survivor"],lines:[`Wrong stamp. Start over.`,`Please take a number.`]},
 standup_sleeper:{bio:"Standing. Sleeping. Sitting. All at once.",cake:"2021-03-03",karma:[6000,2000],trophies:["📧 Meeting Veteran"],lines:[`Could've been an email.`,`I'm on mute. Also in spirit.`]},
 duck_whisperer_dee:{bio:"Quack.",cake:"2022-02-22",karma:[2200,2200],trophies:["🦆 Duck"],lines:[`Quack.`,`The duck knows.`]},
 pallet_jack_sparrow:{bio:"Captain of the loading dock. Savvy?",cake:"2020-08-08",karma:[4400,1100],trophies:["🚢 Captain"],lines:[`Why is the pallet always wet?`,`Savvy?`]},
 the_quiet_forklift:{bio:"beep. beep. beep.",cake:"2021-07-07",karma:[1,1],trophies:["🚜 Beep"],lines:[`beep`,`beep beep`]},
 duck:{bio:"",cake:"2022-01-01",karma:[1,1],trophies:[],lines:[`quack`]},
 BOM_goblin:{bio:"I live in the BOM. It's cozy.",cake:"2020-04-04",karma:[2300,900],trophies:["🧮 Spreadsheet Goblin"],lines:[`Missing: row {n:2-900}.`,`Check the other tab.`]},
 cable_tie_carla:{bio:"Tying things since 2019.",cake:"2019-05-05",karma:[1200,1800],trophies:["🔌 Tied"],lines:[`Tie it.`,`Cut it. Tie it again.`]},
 hand_luggage_hugo:{bio:"One bag. Always. Aisle seat. Near the front.",cake:"2022-09-09",karma:[900,1500],trophies:["🎒 One Bag"],lines:[`Aisle seat, near the front.`,`The sink is a laundry machine.`]},
 packing_cube_pat:{bio:"Cubes within cubes.",cake:"2022-10-10",karma:[800,500],trophies:["🎒 Cubes"],lines:[`Packing cubes inside packing cubes.`]},
 passive_aggressive_pete:{bio:"Per my last note on the fridge.",cake:"2021-06-06",karma:[3000,3000],trophies:["📝 Note Writer"],lines:[`Per my last note.`,`I know who ate it.`]}
};

/* fake ads */
const ADS=[
 ["BananaGuard™ Pro Max","Because the peel was a design flaw anyway.","Peel now"],
 ["Gantt-O-Matic","Turns delays into 'milestones'.","Start a delay"],
 ["MOQ-in-a-Box","One piece. One million dollars.","Order 1"],
 ["PRD Shredder 3000","Saves time by skipping the reading.","Shred it"],
 ["Golden Sample Rental","Looks perfect for 30 days. No refunds on reality.","Rent a lie"],
 ["ESD Strap for Cats","Because the cat sits on the bench anyway.","Strap in"],
 ["The Lead Time Calculator","Always says 'soon'.","Calculate soon"],
 ["Compliance Vibes™","Certified by feeling. Declaration in crayon.","Feel certified"],
 ["Raccoon Mod Insurance","If a raccoon removes your post, we remove the raccoon (we don't).","Get covered"],
 ["Premium Bullshit Plus","No ads! (Except these.)","Go premium"],
 ["Escalation-as-a-Service","We escalate your escalation. Then we escalate that.","Escalate"],
 ["Drop-Test-Free Boxes","Your product survives if you don't look.","Don't look"],
 ["Banana Suit for Standups","Look the part. Say nothing.","Put it on"],
 ["A Single Capacitor, Hand-Cuddled","Artisanal. 0.1 µF. Emotionally supportive.","Cuddle"],
 ["Anmeldung Speedpass","Wait 6 weeks faster.","Skip (not really)"],
 ["Rubber Duck Pro","Listens. Judges. Quacks.","Quack"],
 ["Express Dumpling Courier","Delivers in 3 days, unless it doesn't.","Track"],
 ["The One-Bag Suitcase","It's a pocket. It fits everything. It fits nothing.","Pocket it"],
 ["Notified Body Bingo","Win a CE mark by shouting 'EMC!'.","Play"],
 ["AI Toaster Series B","The toaster has funding. The bread does not.","Invest"],
 ["Cable Tie Subscription","One tie a month. Forever.","Subscribe"],
 ["Meeting Detox Retreat","Stay in a room. No agenda. We charge per minute.","Book"]
];
const AD_STAMPS=["Promoted","Sponsored by nobody","Ad (sorry)","Paid for with bananas"];
const AD_RESP=["Click recorded. Revenue: -€0.03.","You clicked an ad. A raccoon got a chip.","Thanks. This ad pays us in exposure (to bananas).","Conversion detected. Cause unknown.","Your click was escalated to Rogue.","You have been added to a list. The list is a banana."];

/* polls */
const POLLQ=[
 [`Worst way to find out the drawing was outdated?`,[`After the mould is cut`,`After the mould is cut AND shipped`,`From a customer`,`From a cat`]],
 [`Best unit for lead time?`,[`Weeks`,`Moons`,`Vibes`,`'Soon'`]],
 [`What should the raccoons do about it?`,[`Remove it`,`Approve it`,`Eat it`,`Escalate to Rogue`]],
 [`Is a banana a tolerance?`,[`Yes`,`No`,`It depends`,`Potassium`]],
 [`How do you pronounce MOQ?`,[`Mock`,`M-O-Q`,`"Ouch"`,`Pain`]],
 [`Best meeting length?`,[`Zero`,`Eternity`,`One email`,`Whatever's left of lunch`]],
 [`Which colour is 'warmer'?`,[`This one`,`That one`,`The other one`,`All of them`]],
 [`How many capacitors is enough?`,[`One`,`Two`,`Yes`,`All of them`]],
 [`The best seat on a plane?`,[`Aisle, near the front`,`Window`,`The wing`,`My bag's`]],
 [`How should we celebrate a birthday?`,[`Cake`,`More cake`,`Cake, but approved`,`Rogue decides`]]
];
const POLL_NOTES=[`Results may exceed 100% due to enthusiasm.`,`{n:2-9} raccoons voted twice.`,`Final results are a lie.`,`The poll closed itself out of spite.`,`Vote counted. Opinion not.`];

/* titles for special sort modes */
const BANANA_TITLES=[
 `Banana update: {n:2-60}% more curved than last week`,`Is the banana a {noun}? A {noun}? Both?`,`TIL bananas are {adj} and also a berry`,`I put a banana on the {noun}. Yield improved.`,`Banana for scale: {noun}, {n:2-30} cm`,`Why is my banana load-bearing?`,`Peel mechanics 101: the {noun} is a tear strip`,`Hot take: the banana is the original golden sample`,`My {noun} has a banana tattoo`,`Potassium!`
];
const RACCOON_TITLES=[
 `MOD PICK: this post is "technically true" and we are investigating`,`MOD PICK: a post so accurate we nearly removed it`,`MOD PICK: the raccoons gave this {n:2-9} chips`,`MOD PICK: best {noun} of the week`,`MOD PICK: read this on the break room table`,`MOD PICK: we don't know what this is but we like it`
];
const TICKET_TITLES=[`Ticket about the ticket about the ticket`,`Agent escalated to agent escalated to agent`,`Rogue asks Rogue to ask Rogue for approval`,`Approval needed for approval (blocked by approval)`,`Closed. Re-opened. Closed. Re-opened. Erledigt.`,`New {lane} unlocked`,`Request: coffee for the {noun}`,`Request: a {noun} for the {noun}`,`Meeting about the ticket about the meeting`,`Escalate the escalation`];
const TICKET_STEPS=[`Created by u/{user}`,`Assigned to Rogue`,`Rogue escalated to Rogue (Tier 2)`,`Rogue escalated to Rogue (Tier 3)`,`Rogue requested approval from Rogue`,`Rogue approved the approval`,`Rogue created sub-ticket {tid}`,`Sub-ticket {tid} assigned to Rogue`,`Waiting for human (humans are slow)`,`Human replied: "👍"`,`Rogue summarised the 👍`,`Rogue closed the ticket. Erledigt.`,`Ticket re-opened by Rogue`];

/* trophies */
const TROPHIES={
 first_vote:["🗳️","First Blood","Cast your first vote. It did nothing."],
 votes50:["⚖️","Democracy Is Bullshit","50 votes cast."],
 scroll100:["👟","Warming Up","Saw 100 posts."],
 scroll500:["🌱","Touch Grass","Scrolled 500 posts. Go outside."],
 threads10:["🤿","Thread Diver","Opened 10 threads."],
 post1:["✍️","OC Creator","Posted something nobody will read."],
 chat:["💬","Talks To Machines","Chatted with a bot."],
 dark:["🌙","Welcome To The Dark Side","Switched to dark mode. We have cookies. (We don't.)"],
 wiki:["📚","Read The Wiki","Nobody reads the wiki. You did."],
 modlog:["🕵️","Mod Watcher","Looked at the mod log."],
 lost:["🧭","Lost In The PRD","Found a 404."],
 awards5:["🏅","Gold Digger","Gave 5 awards."],
 poll:["📊","Voted In A Poll","It didn't count."],
 ad:["🪤","Fell For It","Clicked an ad."],
 subs10:["🗺️","Cartographer","Visited 10 communities."],
 share:["🔗","Spread The Bullshit","Copied a link."],
 search:["🔍","Searched For Results","There were none. Sorry. There were millions."],
 /* hidden */
 banana:["🍌","Certified Banana Engineer","Said the word. Potassium!",1],
 konami:["🕹️","Up Up Down Down Peel","The code works on everything.",1],
 rogue:["🤖","Escalated To Rogue","Which escalated to Rogue. Which escalated to Rogue.",1],
 erledigt:["✅","Erledigt","It's done. It was always done.",1],
 chineseay:["📕","Judged A Book By Its Cover","Chineseay. Gifted. Unread. Load-bearing.",1],
 lee:["🎨","Lee Knows","You found the footer.",1],
 leon:["🧑‍✈️","Army Of One","Found the army.",1],
 birthday:["🎂","Cake Day","Found the birthday.",1],
 witching:["🕰️","03:14","The bananas rotate 15°. You noticed.",1],
 bsotd:["🐂","Bullshit Of The Day","Read it. It was bullshit.",1],
 night:["🦉","Night Shift","Browsed bullshit after midnight.",1]
};

const TICKER=[
 "BREAKING: banana prices up 400% after engineers discover it is load-bearing","Factory cat promoted to VP Quality","Notified body certifies vibes as EN 1337 compliant","Scientists confirm: the drawing was never updated","Local PRD read for first time since 2019, author 'shocked'","MOQ lowered to 1 after supplier sees this website","Raccoon moderators demand dental plan","Lead time now measured in moon phases","Golden sample reported missing; cat questioned","Container ship arrives at the wrong port, enjoys the weather","'Very easy, no problem' declared world heritage phrase","Meeting about the meeting cancelled by another meeting","Aisle seat near the front: the only luxury left","New study: 98% of cable drawers contain a cable that does nothing","Berlin queue for a number sets new record: you're number 4","Toaster achieves ding without bread, scientists baffled","Forklift awarded honorary raccoon","BAN 9000 sorry, can't do that","Agent escalates to agent; sources say 'Erledigt'","Coffee tribunal reconvenes at 15:00"
];
const TICKER_LEE=["Chairman (acting, indefinitely) arrives; bananas pre-positioned","Cover Department: 'it's done' (it's never done)","Potassium levels nominal. Reply All.","Kevin smells like cinnamon again; 03:14 on schedule"];
const TICKER_LEON=["Rogue has filed {n:12-99} tickets about your visit","Cake request pending approval (approval pending approval)","Army reports: all lanes green, one lane banana","Erledigt. Erledigt. Erledigt. Erledigt."];

/* bots for chat */
const BOTS={
 raccoon:{n:"Raccoon Mod",e:"🦝",hello:"*rustles* chip?",lines:[`Removed.`,`Please hold. (We won't.)`,`Reason: it was fine.`,`I asked the other raccoons. They said "chip".`,`Your message was approved by one raccoon and eaten by another.`,`That's a rule violation. We'll invent the rule shortly.`]},
 cat:{n:"VP Quality (cat)",e:"🐈",hello:"meow.",lines:[`meow`,`meow (rejected)`,`purr (conditional release)`,`*knocks it off the table*`,`*sits on your NCR*`,`I've reviewed it. I'm going to nap on it.`]},
 steve:{n:"Steve the Banana",e:"🍌",hello:"I'm Steve. I've resigned. Hello.",lines:[`I resign.`,`The bananas have demands. Start with Nutella.`,`I'm in the glovebox now. Quiet in here.`,`Kevin is a witness.`,`Reply all.`]},
 gary:{n:"Golden Sample Gary",e:"🥇",hello:"Hi. The sample was perfect. I have photos.",lines:[`It was perfect on the bench.`,`Production is not the same product.`,`I locked it in the safe again.`,`Look, I know what I saw.`]},
 rogue:{n:"Rogue (ticket bot)",e:"🤖",hello:"Hello. I'm Rogue. How can I escalate this? (A ticket has been created.)",lines:[]}
};
const BOT_KEYS=[
 [/banana|potassium/i,`Potassium! 🍌 (That's a trophy, by the way.)`],
 [/hello|hi\b|hey/i,`Hello. Please take a number.`],
 [/prd|document|spec/i,`Nobody read the PRD. Please re-read it. Nobody will.`],
 [/moq|minimum/i,`MOQ is a vibe check. Please tell me about your pallet.`],
 [/cat|meow/i,`The cat has been informed.`],
 [/help/i,`I'm here to help. I'm not able to. Would you like a ticket?`],
 [/lee/i,`Ah. The Chairman. Potassium levels nominal.`],
 [/leon/i,`The army has been informed. A cake request is pending approval.`],
 [/rogue/i,`Rogue is me. I'm Rogue. We're all Rogue.`],
 [/\?/,`That's a great question. The answer is "it depends".`],
 [/thanks|thank you/i,`You're welcome. This is a bot, but I accept thanks in bananas.`],
 [/sorry/i,`Apology received. Escalated to the raccoons.`]
];

const SPECIAL={
 "potassium.chairman":{sub:"potassium",user:"Steve_the_Plant_Manager",title:`OFFICIAL: Lee has been designated Chairman of the Banana Board (acting, indefinitely)`,body:`Effective immediately. Motion passed 3–0. The Board thanks Lee for his service as Cover Department, for 'potassium!', and for not eating Kevin.\n\nQuestions go to the raccoons. They will say "chip".`,score:41414,comments:314,aw:"🍌🍌🍌🏆",flair:"Chairman",pinned:true,cm:[
  {u:"Kevin_the_Banana_Bread",t:`I am a witness. I support this.`,k:[{u:"raccoon_mod_3",t:`chip`}]},
  {u:"Lee",t:`Potassium!`,k:[{u:"Steve_the_Plant_Manager",t:`The Chairman has spoken.`},{u:"BAN_9000",t:`I'm sorry, I'm afraid I can't ripen that.`}]},
  {u:"LEO_orbiting",t:`ding`}
 ]},
 "leonsarmy.birthday":{sub:"leonsarmy",user:"Rogue",title:`Cake request for Leon's birthday (30 Oct): pending approval (approval pending approval)`,body:`Ticket RGE-3010. Created, assigned to Rogue, escalated to Rogue, sub-ticketed to Rogue.\n\nCake: requested.\nCandles: requested.\nBook ("Chineseay"): delivered, awaiting reading (the book is load-bearing).\nApproval: in progress.\n\nHuman input: pending.`,score:30101,comments:271,aw:"🎂🎂🏆🤖",flair:"P0",pinned:true,ticket:{id:"RGE-3010",status:"Waiting for human",pri:"P0 (it's always P0)",who:"Leon"},cm:[
  {u:"Rogue",t:`Erledigt.`,k:[{u:"Rogue",t:`Re-opened. Cake not delivered.`},{u:"Rogue",t:`Cake delivered. Erledigt.`}]},
  {u:"BAN_9000",t:`I'm sorry, I'm afraid I can't ripen that cake.`},
  {u:"Leon",t:`Cake approved. Please approve the approval.`}
 ]},
 "potassium.welcome":{sub:"potassium",user:"raccoon_mod_1",title:`Welcome to r/potassium. You said the word.`,body:`This sub is for people who know. You found it. You're now a Certified Banana Engineer (see your trophies).\n\nRules:\n1. Say the word.\n2. Reply all.\n3. Do not eat Kevin.`,score:99999,comments:42,aw:"🍌🏆",flair:"Welcome",pinned:true,cm:[{u:"Kevin_the_Banana_Bread",t:`Do not eat me.`},{u:"Steve_the_Plant_Manager",t:`I resign. Welcome.`}]},
 "leonsarmy.welcome":{sub:"leonsarmy",user:"Rogue",title:`Welcome to r/leonsarmy. A ticket has been created for your visit.`,body:`Ticket RGE-0001: "visit".\nStatus: Escalated.\nAssignee: Rogue.\nReviewer: Rogue.\nHuman: pending.\n\nYou found the army. Don't tell the army.`,score:88888,comments:31,aw:"🤖🏆",flair:"Welcome",pinned:true,ticket:{id:"RGE-0001",status:"Escalated",pri:"P0 (it's always P0)",who:"visitor"},cm:[{u:"Rogue",t:`Erledigt.`},{u:"Rogue",t:`Re-opened. Hello.`}]},
 "coverart.lee":{sub:"coverart",user:"banana_for_scale",title:`Guy designs entire book cover, receives only bananas. Is this fair? (yes) (potassium)`,body:`The cover is done. The cover is never done. The cover was approved. The cover is now a banana.\n\nPlease direct all complaints to the Cover Department. They will reply "potassium".`,score:31337,comments:128,aw:"🍌🎨🏆",flair:"Cover Department",pinned:true,cm:[{u:"Lee",t:`Potassium!`},{u:"Kevin_the_Banana_Bread",t:`I am on the cover. Don't ask how.`}]}
};
const SPECIAL_LEE=["potassium.chairman","coverart.lee","potassium.welcome"];
const SPECIAL_LEON=["leonsarmy.birthday","leonsarmy.welcome"];

/* wiki */
const WIKI=[
 ["Welcome",`bunchofbullshit is the front page of nonsense. Every post is made up, every comment is worse, and nothing here is true. If you learned something, please unlearn it.`],
 ["The rules (all 10)",`1. All posts must be bullshit.\n2. Facts will be removed.\n3. No reposts unless they're worse.\n4. Be nice. Being wrong is fine.\n5. Mods are three raccoons in a lab coat (two are coats).\n6. The cat outranks everyone.\n7. Never trust a golden sample.\n8. "Very easy, no problem" is not a verdict.\n9. Banana for scale is always allowed.\n10. If in doubt, add a capacitor.`],
 ["FAQ",`Q: Is this real?\nA: No.\n\nQ: Who runs it?\nA: Three raccoons, one cat, and an agent that escalates to itself.\n\nQ: How do I get karma?\nA: Vote. Karma is bullshit karma. It has no value.\n\nQ: Can I post?\nA: Yes. Only you can see it. Like a diary, but dumber.\n\nQ: Where is my post?\nA: In your browser. Nobody else has it.\n\nQ: Are there secrets?\nA: Define "secrets".\n\nQ: Why is the cat a VP?\nA: She hit her KPIs. (Naps.)`],
 ["Glossary",`MOQ — Minimum Order Quantity. Also 'Mock Of Quality'.\nGolden sample — a perfect unit that exists only in photos.\nPVT — production validation test. Also 'Please Verify Truth'.\nECN — engineering change notice. Also 'Everything Could Not'.\nNCR — non-conformance report. Also 'Nobody Cares, Really'.\n8D — eight disciplines. Also 'Eight Days of Dread'.\nBOM — bill of materials. Also 'Bunch Of Mistakes'.\nDFM — design for manufacturing. Also 'Do Finish Making'.\nSoon — a place.\nPotassium — you know.\nErledigt — done. (Always.)`],
 ["How karma works",`You vote. You get karma. The karma is "bullshit karma". It does not convert to money, bananas or respect. It converts to feeling slightly better. This is a known bug.`],
 ["Trophies",`There are trophies. Some are visible. Some are not. We can't tell you which. The raccoons voted.`]
];

const SEARCHT=[`Is "{q}" bullshit? (yes)`,`{q} ruined my product launch`,`TIL {q} is load-bearing`,`AITA for bringing {q} to the factory?`,`Unpopular opinion: {q} should be banned`,`My {q} achieved sentience`,`{q}: a love story`,`ELI5: {q} (I'll go first: no)`,`The {q} was in the PRD all along`,`PSA: {q} is not what you think it is (it's a banana)`];
