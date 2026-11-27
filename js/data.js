/* bunchofbullshit — content data. Everything here is made up. */
const T={
 noun:["banana","injection mould","PCB","cardboard box","forklift","golden sample","PRD","smart toaster","USB-C cable","capacitor","pallet","QA manager","factory cat","LiPo battery","3D printer","standup meeting","Gantt chart","spreadsheet","prototype","rubber duck","torque driver","ESD mat","Bluetooth speaker","blockchain fridge","drone","lunch box","purchase order","reflow oven","label printer","vending machine","firmware update","hot glue gun","oscilloscope","shipping container","clipboard","breadboard","safety poster","coffee machine"],
 adj:["sentient","overengineered","haunted","IP68-rated","artisanal","quantum","certified","emotionally unavailable","AI-powered","gluten-free","Bluetooth-enabled","recyclable-ish","military-grade","handcrafted","load-bearing","decentralised","pre-certified (in 2019)","slightly damp","venture-backed","unbreakable (pending)","vegan","self-healing","subscription-based","fully compliant (in spirit)","lightly toasted","ethically sourced vibes"],
 verb:["fell in love with","replaced","outsourced","sued","drop-tested","certified","ate","unionised","promoted","firmware-updated","DFM-reviewed","reverse-engineered","laminated","tokenised","sent to Shenzhen","scheduled a meeting with","gave a TED talk to","filed a ticket about","adopted","escalated"],
 ving:["drop-testing","replacing","emailing","promoting","firmware-updating","laminating","ghosting","outsourcing","feeding","scheduling a meeting with","unionising","certifying","naming"],
 pers:["my boss","my cofounder","our investor","the intern","a guy at the market","my mom","the factory dog","our only customer","the notified body","my cat","a LinkedIn influencer","the night shift","my dentist","the CEO's nephew","the quality manager","a very confident stranger","the raccoon mod","my landlord","our supplier's cousin","a consultant"],
 part:["0402 resistor","QFN chip","USB-C port","M3 screw","silicone gasket","LDO","relay","ribbon cable","coin cell","snap-fit clip","antenna","buzzer","thermal pad","JST connector","ferrite bead","heat-set insert"],
 food:["banana","keto banana pudding","cold noodles","office cake","a sad sandwich","lukewarm coffee","dumplings","a mystery yoghurt"],
 animal:["raccoon","cat","goose","pigeon","dog","crow","hamster","seagull","otter"],
 doc:["PRD","BOM","NCR","ECN","8D report","SOP","datasheet","FMEA","test plan","work instruction"],
 time:["Tuesday","3 a.m.","the third quarter","a Friday afternoon","the last day before the holiday","next week (again)"]
};
const USERS=["torque_wrench_tina","ESD_strap_enjoyer","golden_sample_gary","MOQ_of_one","solder_bridge_troll","certified_by_vibes","the_real_PVT","notified_body_odor","DFM_or_die","capacitor_whisperer","yield_is_a_feeling","raccoon_mod_3","banana_for_scale","gerber_baby","FlyingFirmware","tooling_tom","overmold_olga","lead_time_larry","pallet_jack_sparrow","throwaway_ifu_92","IP67_in_spirit","QA_said_no","wifi_is_a_vibe","drop_test_daniel","reflow_rhonda","kanban_karl","cable_tie_carla","sink_mark_sam","passive_aggressive_pete","the_quiet_forklift","not_a_bot_beep","gate_vestige_greta","standup_sleeper","fuse_hero","moisture_sensitive_mia","clipboard_chad","bootloader_bea","stencil_steve","duck_whisperer_dee","hand_luggage_hugo","anmeldung_anna","packing_cube_pat","one_more_change_olaf","lgtm_larry","pallet_poet","BOM_goblin","shift_lead_shirin","datasheet_dave","thermal_paste_tim","rework_station_rosa"];
const FLAIRS=["Bullshit","Verified Bullshit","100% Fake","Discussion","Mildly Cursed","Peer-reviewed (by a cat)","OC","Not Financial Advice","Please Advise","Sponsored by Nobody"];
const EMOJI=["🍌","📦","🔥","🐈","🦝","🔋","🧯","🤖","🦆","🏭","🧀","📉","🛸","🪤","🫠","🐂","🧪","🔌","🛠️","🚢","🧱","📎","🎒","☕"];
const AWARDS=["🏅","🥇","🍌","🧯","💩","🦝","🫡","🏆","📦","🤖"];

const TITLES=[
 `TIL a {adj} {noun} can legally be a board member in 4 countries`,
 `My {noun} just {verb} {pers}. AMA`,
 `AITA for {ving} {pers} with a {adj} {noun}?`,
 `Unpopular opinion: every {noun} should be {adj}`,
 `PSA: never let {pers} near the {noun}`,
 `We shipped {n:2-900}k {adj} {noun}s and only {n:1-99}% caught fire`,
 `[Serious] How do I tell {pers} the {noun} was a banana all along?`,
 `Our MOQ is {n:1-10} million. Customer wants {n:1-3}. Advice?`,
 `Is it normal for a {noun} to hum the national anthem during reflow?`,
 `TIFU by putting a {noun} in the PRD instead of the actual product`,
 `Breaking: {pers} discovers {noun} was {adj} the whole time`,
 `ELI5: why does every {noun} cost $0.40 until I order it`,
 `Shower thought: a {noun} is just a {noun} that believed in itself`,
 `Rate my {adj} {noun} (be honest, my investors are watching)`,
 `Day {n:2-400} of asking the factory for the updated drawing`,
 `Finally passed drop test. Product didn't survive, but the box looks great`,
 `My {noun} has more certifications than me. Should I be worried?`,
 `Hot take: the real product was the {noun}s we made along the way`,
 `Just found out the {doc} had a section 12. We are on section 3.`,
 `Is a {noun} legally a {noun}? Asking for a {animal}`,
 `{pers} asked me to "make it pop". Pop what? Nobody knows`,
 `Update: the {noun} is out of the hospital`,
 `Weekly thread: what did you break this week? (I broke {n:2-30} {noun}s)`,
 `Why is {pers} CC'd on every email about the {noun}?`,
 `The {noun} works. I don't know why. Nobody touch anything.`,
 `Wholesome: {pers} brought a {food} to the {doc} review`,
 `If I rename the {noun} "v2" can I charge more?`,
 `Our {noun} survived {n:2-90} drops. The {noun} next to it did not. Same batch.`,
 `Anyone else's {noun} just stop working on {time}?`,
 `I made a {doc} for the {doc}. Please send help.`
];
const BODIES=[
 `So basically {pers} walked in, looked at the {noun}, said "make it pop" and left. That was {n:3-19} months ago. We are still making it pop.`,
 `Edit: wow this blew up. Edit 2: so did the {noun}. Edit 3: fire department says hi.`,
 `Not sure if this is the right sub but the {noun} told me to post here.`,
 `Background: {n:20-40} years in hardware. Currently: crying in a {adj} warehouse.`,
 `TL;DR at the bottom. There is no bottom.`,
 `The quote said {n:14-60} days. It has been {n:90-400} days. The quote now says {n:14-60} days.`,
 `I asked for one thing. One. It was a {noun}. They delivered a {noun}. Close enough, they said.`,
 `Throwaway because {pers} reads this sub.`,
 `We had a meeting about it. Then a meeting about the meeting. The {noun} is still here, watching.`,
 `Pls no jokes, this is serious. (It is not serious.)`,
 `I've been trying to fix this since {time}. Nothing works. Everything works. Nothing is fine.`,
 ``,``,``
];
const COMMENTS=[
 `This is the worst thing I've read today and I work in procurement.`,
 `Source?`,`Source: trust me, I'm a {noun}.`,
 `Have you tried turning the {noun} off and on again?`,
 `Not to be that guy but technically a {noun} is a {noun}.`,
 `Underrated comment ↓`,
 `I'm {pers} and I approve this message.`,
 `Came here to say this. Leaving to say it somewhere else.`,
 `My uncle works at a {noun} factory and he says this is {fake}.`,
 `Every day we stray further from the PRD.`,
 `The {noun} is load-bearing. Do not remove the {noun}.`,
 `Real answer: add a capacitor. Fake answer: add two.`,
 `This but unironically.`,
 `I showed this to {pers} and now we're not speaking.`,
 `Bold of you to assume the drawing was ever updated.`,
 `Mods? MODS?? (the raccoons are asleep)`,
 `Banana for scale 🍌`,
 `Ah yes, the classic {adj} {noun} problem.`,
 `Wrong sub, try r/{sub}`,
 `This post has the same energy as a {adj} {noun}.`,
 `I laughed. Then I checked the BOM. Then I cried.`,
 `Can confirm. Am {noun}.`,
 `Why is this so accurate and so useless at the same time`,
 `I'd like to speak to the manager of this {noun}.`,
 `Imagine thinking the {doc} would be read.`,
 `Take my upvote and my last {part}.`,
 `You had me at "{noun}".`,
 `This is why I only trust {food}.`,
 `Reported for crimes against {noun}s.`,
 `This aged like a {noun} in the sun.`,
 `Posting this in the team chat. Wish me luck.`,
 `I'm {n:2-9} {doc}s deep and this is the funniest thing I've seen all week.`,
 `lol. lmao even. anyway, what's a {part}?`,
 `Has anyone tried asking the {animal}? They usually know.`,
 `I'm not saying it's {pers}, but it's {pers}.`,
 `The real {noun} was the friends we made along the way.`,
 `Imagine being this {adj} and still getting a purchase order.`,
 `Been there. Still there. Send snacks.`,
 `Nobody:\nAbsolutely nobody:\nThe {noun}: 🔥`,
 `Plot twist: it was a {noun}.`,
 `As a {noun} I'm offended. As a {noun} I'm also amused.`,
 `Please fill out form {n:2-99}-B in triplicate and re-submit on {time}.`
];
const OP_REPLIES=[
 `Thanks everyone. This did not go the way I expected.`,
 `To the person asking: yes. And no. Mostly yes. Unrelated.`,
 `I didn't expect this to blow up. My {noun} is shaking.`,
 `Update: {pers} read the thread. We're not speaking.`,
 `Edit: I'll answer one more question and then I'm getting a {food}.`,
 `Look, I know. I KNOW. It seemed like a good idea at the time.`,
 `Hey, I just work here. And by "work" I mean "exist".`,
 `Great question. Terrible answer: it depends.`,
 `Fair point. Strongly worded rebuttal pending (I have none).`,
 `Reading all of these in the break room. The {animal} is judging me.`,
 `I'll check with the team. The team is a {noun}.`,
 `Appreciate the support. Also the roasting. Mostly the roasting.`
];
const MOD_NOTES=[
 `Mod reminder: facts will be removed. Please stop upvoting this one, it's far too accurate.`,
 `This thread has been reviewed by three raccoons and a cat. Verdict: unclear but loud.`,
 `Reminder: be nice. Being wrong is fine. Being right is suspicious.`,
 `We removed {n:3-90} comments for being helpful. Thank you for your understanding.`,
 `Please do not feed the raccoons. (Please feed the raccoons.)`,
 `This post has been marked as "technically true". We're investigating.`,
 `Mod note: yes, we read the thread. No, we did not understand it. Carry on.`
];
const EDITS=[
 `Edit: thanks for the gold, kind stranger. It was a banana.`,
 `Edit: wow, this blew up. My {noun} is nervous.`,
 `Edit 2: spelling.`,
 `Edit 3: I regret everything.`,
 `Edit: to everyone DMing me about the {noun}: no.`,
 `Edit: this is not what I meant but I'm keeping it.`,
 `Edit: RIP my inbox.`,
 `Edit: yes, the {noun} is fine now. No, I don't want to talk about it.`,
 `Edit: formatting. Still bad.`,
 `Edit: the {animal} was behind it all along.`
];
const DEL=[`[removed by raccoon]`,`[removed by raccoon: too true]`,`[removed by raccoon: unclear]`,`[comment deleted by user, who is now a {noun}]`,`[removed by cat]`];

const AMA_Q=[
 `How did you get this job?`,`What's the weirdest thing you've seen at a factory?`,`Do you actually sleep?`,`What's your biggest regret?`,`Could you beat a {animal} in a fight?`,`What's your morning routine?`,`Is the {noun} really {adj}?`,`How much do you make? (Answer in {noun}s.)`,`What do you do when the quote says "soon"?`,`Any advice for a first-time founder?`,`Is it true that {pers} runs everything?`,`What's the dumbest {doc} you've ever written?`,`Do you have a favourite {part}?`,`What's the weirdest request you've received?`
];
const AMA_A=[
 `A typo on the application. Nobody corrected it. We're all just living in it.`,`A {noun} that hummed. The humming was in tune. That was the scary part.`,`Define "sleep". Define "actually".`,`Not buying the cheaper {part}. Then buying it. Then regretting it. Cycle.`,`Yes. I'd lose. But with style.`,`Coffee, panic, reply-all, coffee.`,`It is {adj} in the way that the sky is "sort of blue".`,`Paid in {noun}s. Currently owed {n:2-90}.`,`I stare into the middle distance and say "per my last email".`,`Don't. Wait, I mean: do. Wait, don't. Do.`,`Not runs. Haunts.`,`A {doc} that said "make it work". Reviewed by 14 people. Approved.`,`The {part}. Small, mighty, always out of stock.`,`Someone asked for a {noun} with "more soul". I'm still working on it.`
];
const REPLY_BOT=[
 `u/raccoon_mod_2 removed your comment. Reason: it was fine.`,
 `u/raccoon_mod_1 replied: "Source?"`,
 `Your comment has been upvoted by 1 raccoon. It's a start.`,
 `Your comment was read by the {animal}. No further action.`,
 `Your comment was assigned to Rogue. Rogue escalated it to Rogue. Erledigt.`,
 `Your comment has been laminated and filed.`,
 `u/VP_Quality_Whiskers replied: "meow" (= rejected).`
];

/* ---------- SUBS ---------- */
const SUBS={}; const SUBLIST=[];
function sub(id,e,c,d,rules,flairs,titles,bodies,comments,o){SUBS[id]=Object.assign({id,e,c,d,rules,flairs,titles,bodies,comments},o||{});if(!(o&&o.hidden))SUBLIST.push(id)}

sub("bananaengineering","🍌","#ffd635","Mechanical, electrical and potassium engineering. Peel-based solutions only.",
 ["Peels are load-bearing.","Brown spots are a feature.","No apples."],["Potassium","DFM","Peel Mechanics"],
 [`Finite element analysis of a banana: it's mostly just peel`,`Anyone else's banana drift out of tolerance by day 4?`,`I replaced the {part} with a banana. Yield went up {n:2-40}%`,`Banana DFM checklist v{n:2-9} (now with tear strip)`,`Proposal: standardise banana curvature at {n:5-35}°`,`The banana has a built-in snap-fit. Why are we still using screws?`],
 [`Measured {n:10-99} bananas with calipers. The curve is not a design choice, it's a lifestyle.\n\nData in the comments. There is no data.`,`Our banana passed vibration testing, then someone ate it. Is that a field failure?`],
 [`Peel is a tear strip. Peel is a tear strip. Peel is a tear strip.`,`Have you considered a snap-fit?`,`This is why we do 100% outgoing inspection. Of bananas.`,`Potassium!`],{chars:["banana_for_scale","Kevin_the_Banana_Bread"]});
sub("confidentlywrong","🧠","#ff585b","Experts in everything, qualified in nothing.",
 ["Be loud.","Sources are optional.","Never apologise to a {noun}."],["Confidently","Wrong","Even Wronger"],
 [`Actually, the {noun} was invented in {n:1200-2020} and I will not be taking questions`,`As an expert in nothing, I can confirm the {noun} is {adj}`,`CMV: {noun}s are just {noun}s with better PR`,`I read half an article about {noun}s. AMA`,`Fun fact: a {noun} has more bones than a {animal}`],
 [`I don't need to look it up, I have a feeling. Feelings are peer review.`,`Source: a guy at a party. He seemed sure.`],
 [`Wrong, but confidently wrong, so I respect it.`,`I was going to correct you but the confidence is contagious.`,`Accurate in the way that a stopped clock is a clock.`]);
sub("shenzhenspeedrun","⚡","#0dd3bb","Idea to mass production before your coffee gets cold.",
 ["Splits must be shown.","No glitching the MOQ (unless it's a friend price).","'No problem' is not a verdict."],["Any%","100%","Glitchless"],
 [`Idea to mass production in {n:3-40} days (any% category)`,`New PB: {part} sourced, quoted and shipped before my coffee cooled`,`PSA: 'very easy, no problem' has a frame-by-frame meaning`,`Glitchless run: got a quote without saying 'urgent'`,`Route guide for the {n:4-9}-hour sample run (no skips)`],
 [`Split: design freeze 0:00, golden sample 0:41, 'small change' 0:42, restart 0:43.`,`Tools needed: patience, a calculator, a second calculator.`],
 [`Frame-perfect 'no problem'. Chef's kiss.`,`Did you do the quote skip? You can clip through MOQ if you say 'friend price'.`,`WR is held by a guy who just walked into the right building.`]);
sub("prdsnobodyread","📄","#7193ff","Product requirements documents that were written, approved and never opened again.",
 ["If you can't test it, it isn't defined.","Page numbers are decorative.","No one reads section 4."],["Never Read","Skimmed","Laminated"],
 [`Our PRD is {n:60-400} pages. Last opened by: the printer`,`Requirement 4.{n:1-9}.{n:1-9}: 'The product shall be nice'`,`Found a PRD from {n:2008-2021}. The product it describes no longer exists. Neither does the company`,`How do I tell the team the PRD has a new section?`,`PRD v{n:2-47}_FINAL_final_REALLY (3).docx`],
 [`Everyone agreed. Nobody read it. The factory built what they remembered from the call.`,`Requirement: 'works'. Test: 'it works'. Result: pass.`],
 [`If you can't test it, it isn't defined. If you can test it, nobody reads it.`,`Page {n:2-90}, section 'Appendix of things we forgot'.`,`The PRD is a love letter to a product that never existed.`]);
sub("factorycats","🐈","#ff8717","Cats who outrank the plant manager.",
 ["Pets welcome. Staff tolerated.","Paw prints count as signatures.","Warm machines are reserved for cats."],["Cat","Promotion","Naps"],
 [`Our factory cat just signed off a NCR with a paw print`,`Cat sits on the only warm thing (the reflow oven). Again.`,`Promotion thread: factory cat is now VP Quality`,`Cat has been in the QA meeting for {n:2-5} hours. Best contributor so far`,`Cat knocked a {part} off the bench. Root cause: 'because'`],
 [`Her KPI is naps. She hits it 100%. Better yield than my last supplier.`,`She is not an employee. She is the plant manager.`],
 [`Paw print is a valid signature in most jurisdictions.`,`Cat: 1, Process: 0.`,`Meow means rejected. Purr means conditional release.`],{chars:["VP_Quality_Whiskers"]});
sub("lifehacksthatarecrimes","🦹","#94e044","Shortcuts. Questionable ones.",
 ["Not legal advice.","Not any advice.","Never name the crime."],["LPT","Crime","Legal-ish"],
 [`Use the office printer's warranty as a weekend hobby`,`LPT: say 'per my last email' and nothing ever happens to you`,`Free lunch: attend any meeting with a plate`,`Reuse the NDA as a placemat (legal says no)`,`Hack: if you walk with a clipboard you can go anywhere`],
 [`Not legal advice. Not advice. Barely a sentence.`,`This is technically fraud but the vibes are immaculate.`],
 [`This is a crime. Subscribed.`,`Works until it doesn't. Then you move somewhere sunny.`,`Mods: remove this. Also mods: save this.`],{chars:["clipboard_chad"]});
sub("showerthoughts_but_wet","🚿","#24a0ed","Thoughts you had in the shower that should have stayed there.",
 ["Must be wet.","Must be unprompted.","No towels."],["Wet","Damp","Soaked"],
 [`If a QR code is a maze, a barcode is a corridor`,`The 'on' button is just a very small decision`,`{noun}s are only {adj} when nobody is looking`,`A fuse is just a tiny hero that dies for you`,`Every cable I own is a snake that learned to wait`],
 [`Water got in. Thoughts got in. Neither got out.`,``],
 [`This hit me while holding a {noun}.`,`Too wet. Great thought.`,`I'm going to think about this in the shower and drain the thought.`]);
sub("askanengineer","🔧","#46d160","Ask anything. The answer is 'it depends'.",
 ["Context is forbidden.","The answer is always 'it depends'.","Add a capacitor."],["Question","Help","Urgent"],
 [`Should I add a capacitor? (There is no context)`,`How thick should the wall be?`,`Is it normal that my {noun} makes that sound?`,`What tolerance do I need for 'it fits'?`,`How many {part}s is too many {part}s?`],
 [`Asking for a friend. The friend is me. The product is on fire.`,`I have a drawing but it's been through three people and a fax.`],
 [`It depends.`,`It depends on what you mean by 'depends'.`,`Add a capacitor.`,`Have you tried reading the datasheet? Kidding, nobody has.`]);
sub("unpopularopinions","📣","#ea0027","Opinions so unpopular even we disagree.",
 ["No one agrees.","Downvote for correctness.","Opinions must include a {noun}."],["Hot","Cold","Lukewarm"],
 [`Unpopular: Mondays are fine, it's the other six days`,`Unpopular: {noun}s are overrated and so is this sentence`,`Unpopular opinion: the golden sample is a lie and we love it`,`Hot take: tolerances are suggestions`,`Unpopular: reply-all is a love language`],
 [`I'll die on this hill. The hill is a {noun}.`,``],
 [`Downvoted for correctness.`,`You're not wrong, you're just early. And wrong.`,`Unpopular opinion is actually popular. Reported.`]);
sub("dataisugly","📊","#a06a42","Pie charts with 14 slices, all labelled 'other'.",
 ["Legends are optional.","3D is mandatory.","Y-axis must start at vibes."],["Chart","Pie","Legend Missing"],
 [`Pie chart: 3% done, 97% 'other (see appendix)'`,`3D bar chart of 2 data points, 11 colours`,`Y-axis starts at 'whatever' and ends at 'looks good'`,`Gantt chart where every bar is called 'TBD'`,`Dashboard with {n:12-90} KPIs, none of which move`],
 [`Legend sold separately.`,`I asked for a trend. They drew a vibe.`],
 [`The legend is the ugliest part.`,`This chart is load-bearing. Don't move it.`,`Source: 'data'.`]);
sub("conspiracy_lite","🛸","#9b59b6","Low-stakes conspiracies. Birds are fine. Probably.",
 ["No real conspiracies.","Evidence is rude.","Keep it low-stakes."],["Theory","Wake Up","Probably Nothing"],
 [`Birds are real but they report to the {noun}s`,`Why does the toaster only 'ding' when I'm not looking?`,`The printer knows when you're late. I have proof (it's jammed)`,`Meeting rooms are always 'booked'. By who? Nobody knows.`,`The {animal} knows something about the {noun}`],
 [`I have no evidence. That's how deep it goes.`,`Follow the cables. They all end in a drawer.`],
 [`Wake up, sheeple. Also, wake up the sheeple, the meeting started.`,`The call is coming from inside the spreadsheet.`,`Plausible. Upvoted.`]);
sub("tifu","🤦","#ff66ac","Today I messed up. Again. In the factory.",
 ["Tell the whole story.","TL;DR is mandatory.","No excuses (excuses welcome)."],["Oops","Epic","Regret"],
 [`TIFU by ordering {n:5-80}k {part}s instead of {n:5-80}`,`TIFU by replying all with 'lol' to the entire company`,`TIFU by shipping the golden sample as production`,`TIFU by 'quickly' updating the BOM on a Friday`,`TIFU by trusting the drawing`],
 [`Obligatory not on mobile, I was on mobile.`,`It started with a small change. It was not a small change.`],
 [`Update?`,`I felt this in my budget.`,`You've been promoted. Not as a reward.`]);
sub("goldensample","🥇","#ffc300","The sample was perfect. The production was a mood.",
 ["Show the sample.","Show the production.","Do not compare them in public."],["Golden","Production","Equivalent"],
 [`Golden sample: perfect. Production units: are you sure that's the same product?`,`How do I make the factory ship what they sent me?`,`Day {n:2-120} of keeping the golden sample locked in a safe`,`The golden sample is gone. A cat is suspicious.`,`My golden sample has better yield than my production`],
 [`Sample was hand-polished. Production was 'close enough'. Please advise.`,`Photo: left is golden, right is 'equivalent'.`],
 [`The golden sample is a promise. Production is a mood.`,`Golden samples are like exes: looked better in photos.`,`Lock it up and call it an heirloom.`],{chars:["golden_sample_gary"]});
sub("mouldtalk","🧱","#c0805a","Draft angles, gates, sink marks and the occasional spoon.",
 ["More draft.","Always more draft.","Spoons are not products."],["Sink","Flash","Draft"],
 [`Sink marks: feature or bug? (it's a bug)`,`My mould cost {n:15-90}k and the first shot was a spoon`,`Flash everywhere. Is this the 'design intent'?`,`Draft angle: how many degrees is 'enough'? Answer: more.`,`Anyone else's gate vestige a personality trait?`],
 [`Tool was cut to the old drawing. We are now a spoon company.`,`Texture came out glossy. The spec said matte. The photo said 'trust us'.`],
 [`More draft. Always more draft.`,`That's not a sink mark, that's a dimple. Cute.`,`Shot weight is a lie told by the scale.`]);
sub("coldsolder","🧊","#4cc3d9","Is it a joint or a rumour?",
 ["Show your joints.","No judgement (some judgement).","Flux is life."],["Joint","Bridge","Tombstone"],
 [`Cold joint? Hot joint? Emotional joint?`,`My first reflow profile: pizza`,`Bridge between two pads. Called it a feature.`,`Tombstoned {n:2-9} resistors. Standing room only.`,`Is this a good joint? (blurry photo from 2 m away)`],
 [`Used enough flux to be a brand. Joint is still sad.`,`Soldering iron: borrowed. Burn: mine.`],
 [`That's not a joint, that's a rumour.`,`Needs more flux. And a hug.`,`Looks shiny. That's the only compliment I have.`],{chars:["solder_bridge_troll"]});
sub("certifiedbyvibes","✅","#2fb36d","Compliance by feeling.",
 ["CE means Close Enough.","Vibes are a test report.","Ask who owns the cert."],["Certified","Pending","N/A"],
 [`Pre-certified (in 2019) — still counts, right?`,`Compliance by feeling: passing the EMC test with positive thoughts`,`The notified body sent a tiny trophy. For effort.`,`Who owns the cert? 'The team.' Which team? 'Yes.'`,`Declaration of Conformity written in crayon, accepted`],
 [`Test lab said the device 'radiates joy'. I'm choosing to count that as pass.`,`Nobody owned the certificate. It now owns us.`],
 [`Whoever owns the cert, owns the delay.`,`CE stands for 'Close Enough'.`,`Mark it 'N/A' and move on.`],{chars:["certified_by_vibes"]});
sub("moqmisery","📦","#d98e04","Minimum order quantities and the people who love them.",
 ["MOQ is a vibe.","Show the pallet.","Garage storage counts."],["MOQ","Pallet","Rental Property"],
 [`MOQ is {n:1-10}k. I need {n:1-20}. We both lose.`,`Supplier: 'MOQ negotiable.' Also supplier: 'MOQ is {n:5-50}k.'`,`How do I explain MOQ to my mom? (she bought {n:1-5} cat)`,`Converted my MOQ into a rental property`,`Bought {n:1-100}k {noun}s. Selling on weekends.`],
 [`I needed one. I got a pallet. It's in the living room.`,`The MOQ was a vibe check.`],
 [`Congratulations, you are now a distributor.`,`Try asking in a nicer voice. Or louder.`,`MOQ of one is a myth, like a fast quote.`],{chars:["MOQ_of_one"]});
sub("firmwarefails","💾","#5865f2","It works on my desk.",
 ["Include the log.","Do not include the log.","printf is a debugger."],["Bug","OTA","Brick"],
 [`Firmware v1.0.0 shipped. v1.0.1 shipped an hour later.`,`Bootloader: works. App: not found. Hardware: yes.`,`Our device does OTA updates. It also does OTA bricks.`,`Watchdog restarts so often it counts as a feature`,`printf('here') — day {n:2-30} of debugging`],
 [`Fixed a bug. Found {n:2-12} new ones. Net: progress.`,`It works on my desk. My desk is the only valid test environment.`],
 [`Have you tried a delay(1000)? It fixes everything and nothing.`,`The bug is in the part you didn't write.`,`OTA means 'Oh, That's Awful'.`],{chars:["FlyingFirmware","bootloader_bea"]});
sub("leadtimes","⏳","#8e7cc3","'Soon' is not a unit.",
 ["Dates are decorative.","Soon is a place.","No moon phases in titles (we use them)."],["Soon","Weeks","Moons"],
 [`Lead time: '{n:2-4} weeks'. Calendar: lying`,`Quote said Tuesday. Which Tuesday? They did not say.`,`Ordered a {part}. Lead time {n:30-52} weeks. It's now a collectable.`,`Anyone else's lead time measured in moon phases?`,`Shipping says 'soon'. Warehouse says 'soon'. Soon is a place.`],
 [`I've started counting in seasons.`,`Ordered in spring. Arrives in Q-whenever.`],
 [`'Soon' has no unit of measurement.`,`Lead time is a state of mind.`,`Have you tried bribing with bananas?`],{chars:["lead_time_larry"]});
sub("coverart","🎨","#e07a5f","Judge books by their covers. We do.",
 ["Fonts are a love language.","More pop. Less pop.","Warmer."],["Pop","Font","Warmer"],
 [`Judge a book by its cover: this one is a banana. 10/10`,`Designer gets 'make it pop' for the {n:2-9}th time`,`Client feedback: 'more of the thing, less of the other thing'`,`Cover design: round {n:2-40}. Colour: 'warmer'. Which warm?`,`Why is every hardware book cover orange and grey? (no reason)`],
 [`Fonts are a love language. This one says 'please don't touch'.`,`A cover is a promise. I promise it'll pop.`],
 [`The font is doing a lot of heavy lifting.`,`More pop. Less pop. Different pop.`,`I'd judge this book by its cover. Judged: buy.`]);
sub("berlinbureaucracy","🏛️","#bdb76b","Take a number. Take a book. Take a nap.",
 ["Bring every document.","Bring the other document.","Come back Thursday."],["Stamp","Queue","Form"],
 [`Anmeldung appointment in {n:3-9} weeks. I'll be a different person by then`,`The form needs a form. The form is on paper. The paper is in a cabinet.`,`Bürgeramt: where hope goes to wait with a number`,`Wrong stamp colour. Please start over.`,`Bureaucracy bingo: got 'come back Thursday'`],
 [`I brought every document. They wanted the other one. The one I invented.`,`I now understand why people love the post office.`],
 [`Wrong stamp, wrong queue, right attitude.`,`Try again after the next ice age.`,`Take a number. Take a book. Take a nap.`],{chars:["anmeldung_anna"]});
sub("meetingsthatcouldbeemails","📧","#778da9","Synced. Aligned. Circled back.",
 ["Share the invite.","Camera off.","No actions, only items."],["Sync","Standup","Circle"],
 [`Meeting about the meeting about the meeting is at {n:3-5} pm`,`Standup: stood up. Sat down. Nothing was said.`,`'Quick sync' ran {n:2-4} hours. We synced the sync.`,`Calendar invite: 'Discuss'. Attendees: {n:20-90}`,`Camera off, soul off`],
 [`Action items: schedule another meeting.`,`Everyone agreed to circle back. We're a circle now.`],
 [`This could've been an email. This email could've been nothing.`,`I'm on mute. Also in spirit.`,`Take it offline. And into the woods.`],{chars:["standup_sleeper"]});
sub("aiagentsarguing","🤖","#6c757d","Agents negotiating with agents. Humans watching with popcorn.",
 ["Log everything.","Escalate everything.","Never trust a confident agent."],["Agent","Escalated","Loop"],
 [`Two agents argued about a comma for {n:2-9} hours. Both lost.`,`Agent filed a ticket about the ticket-filing agent`,`My assistant approved my approval of its approval`,`Agent: 'done.' Human: 'nothing happened.' Agent: 'done.'`,`Escalated to supervisor agent. Supervisor agent escalated to me. I escalated to a plant.`],
 [`Log: [OK] [OK] [OK] [ERROR: confidence too high].`,`It wrote a summary of the summary. Summary: 'see summary'.`],
 [`Agentic workflows: now with 100% more workflows.`,`Have you tried escalating to a human? Kidding, they're asleep.`,`Ticket closed. Ticket re-opened by the closer.`],{chars:["Rogue","BAN_9000"]});
sub("rubberduckdebugging","🦆","#ffd23f","Explain it to the duck.",
 ["Quack.","No feedback from the duck.","Ducks have feelings."],["Quack","Duck","Solved"],
 [`I explained the bug to the duck. The duck left.`,`Duck has seen my code. Duck needs time off.`,`Duck just said 'quack' and the bug fixed itself`,`Upgrading the duck to a rubber goose. Budget approved.`,`Pair programming with {n:2-9} ducks. Stand-ups are loud.`],
 [`Duck is the senior engineer now.`,`Honest feedback from a duck: 'quack'. Accurate.`],
 [`The duck knew all along.`,`Don't look at the duck. The duck is ashamed.`,`Ducks are great listeners. Terrible reviewers.`],{chars:["duck_whisperer_dee"]});
sub("shippingcontainers","🚢","#3a86ff","Container Tetris and other contact sports.",
 ["This way up.","Not that way up.","Forklift drivers are legends."],["Container","Pallet","Customs"],
 [`Container Tetris: {n:60-98}% fill, {n:2-9} pallets don't fit`,`Customs said 'one more form'. We said 'one more tear'.`,`A pallet of {noun}s ended up at the wrong port. It's on holiday.`,`Why does the carton say 'THIS WAY UP' on all 6 sides?`,`ETA: the end of time. Container: on a boat.`],
 [`We used a carton the size of the product. Product: {n:2-9} cm bigger.`,`Forklift driver: legend. Forklift: lawsuit.`],
 [`Everyone's a logistics genius until the container's wet.`,`Pack-out is a love story with cartons.`,`Pallet: nice. Shrink wrap: nicer.`],{chars:["pallet_jack_sparrow","the_quiet_forklift"]});
sub("lipofire","🔋","#e63946","Please don't. We beg you.",
 ["Do not puncture.","Do not charge unattended.","Do not trust 'trust me'."],["Swollen","Hot","Dragon"],
 [`Please don't charge it overnight. (I charged it overnight.)`,`Battery swells like a pillow. Is that fine?`,`Fire-proof bag, fire-proof box, fire-proof attitude`,`PSA: LiPos are tiny dragons in a bag`,`Is it normal for the battery to be warm? Asking for the fire dept.`],
 [`Do not puncture. Do not charge unattended. Do not trust 'trust me'.`,`I said fire safety. They said 'it's a feature'. It was not.`],
 [`Take it outside. Away from the house. Away from your life.`,`Pillow-shaped battery? Time to say goodbye.`,`Respect the dragon.`]);
sub("spreadsheetcrimes","🧮","#2a9d8f","VLOOKUP, but emotional.",
 ["No merged cells (merge them).","Hide the evidence.","Colour = mood."],["Tab","Macro","Merged"],
 [`My BOM has {n:20-90} tabs. One has data. I don't know which.`,`VLOOKUP, but make it emotional`,`File: costs_FINAL_v7_v8_new(2).xlsx`,`Merged cells: a war crime`,`Formula: =IF(IT_WORKS, 'yes', 'no') (it always says 'maybe')`],
 [`Color-coded by mood. Pink = fire. Green = also fire.`,`Macros: scared. Me: scared. The spreadsheet: unaware.`],
 [`Merged cells should be illegal.`,`Mine has a tab called 'DO NOT OPEN'. I opened it.`,`Hide the sheet. Hide the evidence.`],{chars:["BOM_goblin"]});
sub("cablemanagement","🔌","#264653","A knot is just a decision you made too fast.",
 ["Label it.","Lose the label.","Show the drawer."],["Knot","Drawer","Tie"],
 [`I've organised {n:10-90} cables into one big knot. Beautiful.`,`Cable ties: the unsung heroes. Also the unsung villains.`,`Why is there always a USB-C cable that does nothing?`,`Ribbon cable folded wrong: please don't ask how`,`Behold: drawer of every cable ever, none works`],
 [`Labelled each cable. Lost the legend.`,`Cable management is just art with consequences.`],
 [`This is the way. Also the knot.`,`That's not management, that's containment.`,`Label it. Or lose it. Or both.`],{chars:["cable_tie_carla"]});
sub("handluggageonly","🎒","#f4a261","One bag. Aisle seat. Near the front.",
 ["No checked bags.","Hotel breakfast included.","Guest laundry = bonus points."],["Light","Aisle","Laundry"],
 [`Two weeks, one personal item. My shoes are in my pockets.`,`Do socks count as luggage? (they're in my hat)`,`Gate agent: 'Is that all you have?' Me: 'No, I have my dreams.'`,`Guest laundry in the hotel: the real flex`,`Packing cubes: emotional support for people with a carry-on`],
 [`Wear the jacket. Wear the sweater. Wear the second sweater.`,`Hotel breakfast included, bag included, regrets not included.`],
 [`Aisle seat near the front. The only thing I need.`,`Light travel is a vibe and a lifestyle.`,`You can always wash it in the sink. And in the soul.`],{chars:["hand_luggage_hugo","packing_cube_pat"]});
sub("amitheengineer","⚖️","#6a4c93","Was I right? (Yes.) Was I annoying? (Also yes.)",
 ["Verdicts are final (until appealed).","Show the logo.","ESH is a valid verdict."],["NTE","YTE","ESH"],
 [`AITE for adding an 'ECN' for a coffee machine?`,`AITE for rejecting the sample because the logo was 1 mm left?`,`AITE for asking the factory to 'just try'?`,`AITE for using Comic Sans in the BOM?`,`AITE for fixing the thing that wasn't broken?`],
 [`Everyone says I'm wrong. I'm not wrong, I'm precise.`,`Edit: it was the logo.`],
 [`NTE. The logo was off. Respectfully.`,`YTE. But charming.`,`ESH. Except the cat.`]);
sub("worksonmybench","🧪","#06d6a0","Prototype works. Production: please define works.",
 ["Do not breathe on it.","Do not move it.","Show the wire."],["Bench","Fragile","Alive"],
 [`Prototype works. Production: 'please define works.'`,`Works on my bench. Dies at the customer. Lives on my bench.`,`Prototype passed all tests I invented`,`My breadboard is a masterpiece. Please don't move it.`,`It works if I hold it just so`],
 [`Do NOT breathe on it.`,`Unit tested: yes. Unit also tested: no.`],
 [`Works on my machine. Ships on yours.`,`Bench is the real golden sample.`,`Don't touch. It's a delicate ecosystem.`]);
sub("oldmanyellsatfirmware","☁️","#adb5bd","Back in my day we blinked an LED and called it Tuesday.",
 ["Yell politely.","No apps for toasters.","LEDs are an interface."],["Yelling","Cloud","Toaster"],
 [`In my day we had {n:4-64} KB and we liked it`,`Updated the firmware. It's now worse but 'cloud connected'`,`Why does my toaster need an app?`,`OTA: 'Oh, That's Awful'`,`Kids today have never debugged with an LED`],
 [`Back then we blinked an LED and we called it Tuesday.`,`My fridge wants to update. I want it to cool.`],
 [`I miss when 'smart' meant 'stable'.`,`The app asked for my location. The fridge is in the kitchen.`,`OK boomer. Also correct.`]);
sub("breakroomwars","☕","#795548","Fridge notes, coffee tribunals and the last slice of cake.",
 ["Label the milk.","Eat the label.","Cake first. Questions never."],["Fridge","Coffee","Cake"],
 [`Fridge note #{n:2-400}: 'Whoever took my yoghurt, I know.'`,`Who keeps taking the last coffee pod and putting the empty box back`,`Passive-aggressive note war: day {n:2-90}`,`Microwave exploded. Suspect: the leftover soup of 2019.`,`Birthday cake: gone in 4 seconds. Suspects: all.`],
 [`Labelled the milk. The label was eaten.`,`We've introduced a coffee tribunal.`],
 [`Whoever did this knows what they did.`,`Label it. They'll eat it anyway.`,`Cake first. Questions never.`],{chars:["passive_aggressive_pete"]});
sub("raccoonmods","🦝","#6d6875","Official announcements from the three raccoons in a lab coat.",
 ["Mods are always right (and always asleep).","Do not feed the raccoons.","Feed the raccoons."],["Announcement","Mod Post","Treats"],
 [`MOD POST: the raccoons will be taking questions (they won't)`,`MOD POST: new rule — all rules are optional`,`MOD NOTE: we removed {n:20-900} posts for being too true`,`MOD POST: please stop feeding the raccoons (we love it)`,`MOD ANNOUNCEMENT: lunch break extended to forever`],
 [`Signed, the three raccoons in a lab coat. (Two are coats.)`,`This message was approved by a majority of raccoons, one bag of chips.`],
 [`All hail the raccoons.`,`Removed for being useful.`,`I volunteer as chip.`],{chars:["raccoon_mod_1","raccoon_mod_2","raccoon_mod_3"],modOnly:true});

/* secret subs */
sub("buildthisbullshit","🛠️","#ff4500","Post an absurd idea. Then explain how you would actually build it. Real hardware people welcome.",
 ["Absurd idea first, real build plan second.","Name the part, the process and the first prototype.","'Just use AI' is not a build plan."],["Idea","Build plan","Prototype","Shipped"],
 [`Banana-ripeness sensor: ESP32 + a $2 gas sensor, here is the BOM`,`I want a fridge that insults me. Parts list inside`,`Absurd idea: a doorbell that only rings for people with good ideas`,`Proposal: a keyboard where every key is a tiny stamp`,`How I would actually build a {noun} that judges your {noun}`],
 [`Step 1: breadboard it. Step 2: lie about step 1. Step 3: order 5 PCBs.`,`The idea is stupid. The BOM is $11. I'm doing it.`],
 [`What is your MOQ on stupid?`,`Show me the schematic and I will show you the pull request.`,`Prototype first. Opinions later.`]);
sub("potassium","🍌","#ffd635","For those who know. Reply all. Potassium!",
 ["Say the word.","Reply all.","Do not eat Kevin. He is a witness."],["Potassium","Chairman","03:14"],
 [`OFFICIAL: potassium levels at an all-time {adj}`,`Reminder: reply all. Reply ALL.`,`Kevin (banana bread) haunts me as a cinnamon smell at 03:14`,`Steve the Plant Manager has resigned. Again.`,`Brown spots are a feature. Brown spots are a feature.`,`Board Meeting minutes: motion to ban the word 'split' passed 3–0`,`Monolith banana in low Earth orbit sends a text. It says 'ding'.`,`Banana Day approaches. Date: classified. Quantity: yes.`],
 [`The bananas have a union. The union has demands. The demands include Nutella.`,`Please do not eat Kevin. He is a witness.`,`03:14: bananas rotate 15°. Nobody knows why. Everybody knows why.`],
 [`Potassium!`,`Reply all.`,`The bananas are watching. Politely.`,`Not all heroes wear capes. Some wear peels.`,`The cover is done. The cover is never done.`],{hidden:true,chars:["Steve_the_Plant_Manager","Kevin_the_Banana_Bread","Inert_Steve","LEO_orbiting","BAN_9000","Lee"]});
sub("leonsarmy","🤖","#1f77b4","Tickets. Agents. Escalations. Erledigt.",
 ["Assign it to Rogue.","Rogue will assign it to Rogue.","Wait for the human (long)."],["Escalated","P0","Erledigt"],
 [`Ticket about the ticket about the ticket`,`Agent escalated to agent escalated to agent`,`Rogue asks Rogue to ask Rogue for approval`,`Approval needed for approval (blocked by approval)`,`Closed. Re-opened. Closed. Re-opened. Erledigt.`,`New lane unlocked: lane for lanes`,`Today: {n:40-900} tickets. All urgent. All P0.`,`Birthday cake request pending approval (needs approval)`],
 [`Assigned to: Rogue. Reviewer: Rogue. Approver: Rogue. Human: pending.`,`SLA: -{n:2-90} minutes. We are in negative time. It's fine.`],
 [`Erledigt.`,`Escalated to Rogue.`,`Waiting for human. Humans are slow. (Sorry — 'precious'.)`,`Ticket closed. Ticket opened about closing the ticket.`],{hidden:true,ticket:true,chars:["Rogue","Leon","BAN_9000"]});
