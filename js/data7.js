/* bunchofbullshit — round 5 part 2: aunties and uncles everywhere (cross-sub sprinkles, global templates, ads, ticker, BOTD, AMAs). Affectionate. Made up. */
(function(){
 const addC=(id,ids)=>{const s=SUBS[id];if(!s)return;s.chars=(s.chars||[]).concat(ids.filter(x=>!(s.chars||[]).includes(x)))};
 const add=(id,t,c,ch)=>{const s=SUBS[id];if(!s)return;s.titles.push(...t);s.comments.push(...c);if(ch)addC(id,ch)};
 add("shenzhenspeedrun",[`Idea to mass production in {n:8-30} days. Auntie Mei says 'have you eaten?' and adds {n:2-5} days`,`Speedrun any%: skip the lunch. (Cannot skip the lunch.)`],[`The only speedrun glitch is the lunch banquet.`,`Auntie Mei will fix the schedule if you eat first.`],["Auntie_Mei","Uncle_Wang"]);
 add("huaqiangbei",[`Uncle at the market: 'I have a cousin who sells this cheaper' (He is the cousin)`,`Auntie at the stall can tell the {part} grade by smell. She is never wrong`],[`Always ask a second auntie. She knows the first auntie's price.`,`Real tip: buy a few of each part and test them yourself. Market labels are poetry.`],["Auntie_Mei","Uncle_Wang","Uncle_Raj"]);
 add("canteen1130",[`The canteen auntie decides who eats first. She decides the shift schedule. She is the factory`,`Auntie ladle: one scoop is 'a scoop'. For thin people it is two`],[`The canteen auntie knows everything. Treat her well.`,`Never ask the canteen auntie for 'a smaller portion'. It's a statement against her ancestors.`],["Auntie_Mei","Ba_Ngoai_Lan","Auntie_Choo"]);
 add("qcinspector",[`Ajumma Park inspected the line. Yield: 100%. Mood of the line: 0%`,`QC finds {n:2-5} defects. Auntie finds {n:6-9}. Auntie didn't use a gauge`],[`Fresh eyes catch more than checklists.`,`Real tip: pair a veteran inspector with a new one. Both learn.`],["Ajumma_Park","Obaachan_Hana"]);
 add("factoryaudit",[`Audit day: Auntie Mei served {n:9-14} dishes. Auditor gave 'minor observation'. The observation was 'too much food'`],[`The best audit is the one where the auditor is full.`,`Real tip: show the real process, with real mess. Auditors trust a messy honest factory more than a spotless fake one.`],["Auntie_Mei","Auntie_Lin"]);
 add("chinesenewyear",[`CNY survival: the red envelope has to be 'not too thin, not too thick'. Nobody can say what that means`,`Relatives at CNY ask {n:8-14} questions about my job. I answered 'it's like a toaster, but harder'`],[`Auntie says: 'eat first, talk later, red envelope at the door'.`,`The factory has been closed for {n:2-4} weeks. The group chat has not.`],["Auntie_Mei","Masi_Sunita","Uncle_Wang"]);
 add("moqmisery",[`Uncle Raj knows a cousin who has the MOQ stock. The MOQ is now 'in a cousin'`],[`Real tip: ask the supplier for 'stock parts' or 'leftover runs' before committing to an MOQ.`,`Uncle Raj's cousin will do you a price. It will be a good price. After tea.`],["Uncle_Raj","Auntie_Lin"]);
 add("wechatvoice",[`Uncle sent a {n:58-60}-second voice message. Followed by {n:5-9} more. Total: {n:6-12} minutes of 'okay'`,`Voice message from Auntie. 59 seconds. Content: 'have you eaten?'. Sub-content: 'how is the order?'`],[`Voice messages are the original podcast.`,`Always listen to the whole thing. The delivery date is in second 54.`],["Uncle_Wang","Auntie_Mei","Tita_Baby"]);
 add("bosswang",[`Boss Wang's wife (Auntie) overrode the MOQ in one sentence`,`Boss Wang says 'friend price'. His wife says 'real price'`],[`The real boss is at home.`,`Auntie Lin runs the bank. Boss Wang runs the mouth.`],["Auntie_Lin","Auntie_Mei"]);
 add("factorycats",[`The factory cat has been adopted by {n:3-9} aunties. The cat is now 'stable'`],[`Auntie will feed the cat before she feeds you. Both are well fed.`],["Auntie_Mei","Obaachan_Hana"]);
 add("hongkongborder",[`Border queue tip from an auntie: bring {n:2-4} bags of oranges, one thermos and zero hurry`],[`Tito Bong's advice: 'sing in line'. It works on nothing, but it's fun.`],["Uncle_Thermos_Chen","Tito_Bong"]);
 add("nodoproblem",[`'No problem' (Auntie's version): 'cannot. But can. But cannot. Eat first.'`],[`Auntie's 'no problem' includes a small problem and a large snack.`],["Auntie_Mei","Auntie_Choo","Uncle_Ah_Seng"]);
 add("samplesarrivedbroken",[`Samples arrived broken. The auntie in the warehouse says she 'saw it and said nothing'`],[`Always insist on a pack-out photo.`,`Real tip: ask for a photo of the pack-out before it ships, and a drop test on one carton.`],["Auntie_Lin","Ajumma_Park"]);
 add("expressshipping",[`'Express' means 'the cousin of the courier's cousin can drive it over'`],[`Uncle Raj knows a guy for that.`],["Uncle_Raj","Tito_Bong"]);
 add("handluggageonly",[`Tita Baby packed me a 'tiny' food parcel for a hand-luggage trip: {n:2-4} kg`,`The only hand luggage item bigger than my laptop: Uncle's thermos`],[`Auntie food is the one thing that never counts as baggage.`,`Real tip: if an auntie hands you food at the airport, accept. It's the law.`],["Tita_Baby","Uncle_Thermos_Chen"]);
 add("prdsnobodyread",[`Uncle's version of the PRD: 'the thing, but better, and cheaper, and in red'`],[`Auntie reads the PRD for one thing: 'who is paying?'`],["Uncle_Ah_Seng","Masi_Sunita"]);
 add("meetingsthatcouldbeemails",[`Meeting started with 'have you eaten?'. Agenda: eat`,`This could have been a WeChat voice message. It would have been {n:58-60} seconds`],[`The food is the agenda.`],["Auntie_Mei","Uncle_Wang"]);
 add("breakroomwars",[`Auntie Choo labelled her tupperware, then labelled the label`,`Someone ate my {food}. Auntie Choo said 'I know who. I'll make more.'`],[`Auntie has a better fridge system than IT.`],["Auntie_Choo","Tita_Baby"]);
 add("goldensample",[`Obaachan kept the golden sample in a cloth, in a box, in a drawer, in a promise`],[`Real tip: store the golden sample somewhere with a lock and a label with the date.`],["Obaachan_Hana"]);
 add("coldsolder",[`Auntie says: 'that joint is dull. Shiny joint, happy joint'`],[`Real tip: a good joint is shiny and concave. A cold one is dull and lumpy.`],["Auntie_Mei","Ajumma_Park"]);
 add("troublemaker",[`An uncle at the meetup brought a thermos and a business card with {n:3-5} titles`],[`The best networking is done by someone with a thermos.`],["Uncle_Wang","Uncle_Thermos_Chen"]);
})();

/* ===== global templates: +80 titles ===== */
TITLES.push(
 `Auntie asked 'have you eaten?' while reviewing my {noun}. I said yes. She gave me a {dish}`,
 `My uncle's three phones just received the same {fwd} warning. He forwarded it to all of them`,
 `Auntie says my {hwthing} needs 'more rice'. I don't know what that means. I added more rice`,
 `Uncle: 'my friend can do this cheaper'. The friend is Uncle`,
 `{auntie} looked at my {noun} and said 'good. But why not red?'`,
 `{auntie} saw I was thin and gave me a {dish}. The {noun} is now {n:2-9} kg heavier`,
 `PSA: do not say 'I'm not hungry' to {auntie}. It's a negotiation. You lose`,
 `{auntie} asked how much I earn. I answered with the price of a {noun}. She said 'so, a lot'`,
 `They compare me to {cousin} in every conversation. {cousin} is a {noun} now. (They don't know)`,
 `I explained the {noun} to {auntie} for {n:3-9} minutes. She said 'so, a stable job?'`,
 `Tried to refuse a {dish}. Lost. Ate a {dish}. Now I'm a {dish}`,
 `The correct number of {dish} to refuse is two. On three you eat`,
 `{auntie} reviewed the {aprod}: 'aiyo, why like this?'. Fixed it in an hour`,
 `Every uncle knows a guy who can do the {noun} cheaper. Nobody has ever met the guy`,
 `My {auntie} sends me a {n:30-60}-rose good-morning image. I now know what a rose is`,
 `Real question: why does {auntie} know my blood type, my salary and my {noun} supplier?`,
 `{auntie} said 'you work too hard'. Then asked me to work on her {noun}`,
 `The {noun} didn't pass QC. {auntie} said 'I told you'. {auntie} had not told me`,
 `{auntie} brought a thermos to the {noun} review. The review went well. No data. Just hot water`,
 `Told {auntie} the {noun} has an AI. She asked 'does it eat?'`,
 `TIL a thermos can solve {n:3-9} of my {n:5-10} engineering problems (ish)`,
 `How do I politely tell {auntie} that I can't carry {n:3-9} kg of {dish} on a plane?`,
 `Why does {auntie} always know where the best price is? (She asked three people. She always asks three)`,
 `My {auntie} runs a better {noun} supply chain with a notebook than my ERP does with {n:20-90} licences`,
 `The group chat said the {fwd} is dangerous. The group chat has been wrong about {n:5-9} things this week`,
 `Uncle asked if the {hwthing} has Wi-Fi. I said yes. He said 'turn it off, it's expensive'`,
 `{auntie} negotiated the price on my {noun} by saying 'oh. okay.' and looking away`,
 `Tried to explain a {n:3-9}-layer PCB to {auntie}. She said 'it's like a lasagne' and fixed the stack-up`,
 `Every family has an {auntie}. Ours also runs the {noun} company`,
 `PSA: if {auntie} says 'just a small thing', you will be there until {n:9-11} p.m.`,
 `Is it okay to politely decline {n:2-4} {dish} at a factory visit? (No)`,
 `{auntie} gave me a red envelope for the product launch. It had {n:2-20} yuan and a note: 'eat'`,
 `The auntie at the kiosk can tell by looking at a {noun} if it will break. She charges 'a smile'`,
 `Learned a new word today: 'aiyo'. It means everything. I used it {n:3-9} times in a meeting`,
 `{auntie} asked why my {hwthing} has no handle. 'How do I carry it?' Good question`,
 `Real tip hidden in a family dinner: the person with the strongest opinion about the {noun} has never used it`,
 `PSA: never show an auntie your {noun} unless you want to hear the truth in a warm voice`,
 `My boss said 'let's circle back'. {auntie} said 'circle where? Let's eat'`,
 `{auntie} knows the supplier's daughter, the supplier's daughter's exams and the supplier's price. I know a spreadsheet`,
 `Our factory has {n:20-90} workers and {n:3-5} aunties. The aunties run the factory`,
 `Uncle's investment advice: land, gold, then more land. Mine: a {part} reel and prayer`,
 `Why does every {auntie} have a bag that contains a {noun}, tissues, a {dish}, and my future?`,
 `Day {n:2-90} of {auntie} asking 'when are you getting married?'. The {noun} remains unmarried`,
 `The best DFM review I ever had was at a market stall. It cost one {dish}`,
 `She said 'it looks fine' and then pointed out {n:3-6} problems. 'Fine' is a unit`,
 `Rule of the table: the oldest person starts. The youngest person pours. The {noun} waits`,
 `The auntie in my building runs the group chat, the plant exchange and the {noun} repair service`,
 `{auntie} is only 'popping in' for {n:5-10} minutes (it has been {n:3-5} hours)`,
 `Looking for a supplier. Found an uncle. He has {n:3-5} factories and one phone he never answers`,
 `The problem with working with {auntie}: she's always right and she's always feeding you`,
 `After {n:2-9} years at my startup, the only person who read the BOM was {auntie}`,
 `{auntie} told me to 'dress warmer' before the {noun} launch. The launch went well. Correlation: strong`,
 `Why is my {noun} 'too modern' but {auntie}'s {noun} from {n:1970-1995} still works?`,
 `Someone tell {auntie} that 'zero defects' is a target, not a request`,
 `{auntie} said 'next time bring a friend'. The friend is the {noun}`,
 `Nobody told me 'bring a gift' means 'bring a fruit basket, a thermos and a story'`,
 `My cousin is a doctor. My other cousin is a lawyer. I'm 'something with soldering irons'`,
 `Eating dinner at {auntie}'s house: {n:2-4} hours. Learned more about {noun} than in a quarter`,
 `Mother's day gift ideas: a {noun}, a thermos, or a promise to call more often`,
 `AITA for hiding the {dish} under the {noun} so {auntie} wouldn't give me more?`,
 `Hot take: every product manager should spend a week with an {auntie} to learn what 'good enough' means`,
 `{auntie} read the instruction manual out loud, then did the opposite, successfully`,
 `Ask me anything about {n:2-9} things auntie taught me: food, face, patience, and where to buy a {part}`,
 `I thought I was dodging the question. {auntie} just waited {n:5-12} seconds. I told her everything`,
 `Update: {auntie} approved the prototype. Her only note: 'eat before testing'`,
 `Dear {auntie}: yes, I'm eating. No, I'm not too thin. Yes, I'll take the {dish}`,
 `The {noun} works. But has it eaten? (the {noun} is {n:1-5} years old)`,
 `{auntie} just haggled the {n:3-9}th supplier down. She hasn't left the {dish} aisle`,
 `If {auntie} says 'it's fine', it's not fine. If she says 'okay', it's definitely not fine. If she says 'good', it's wonderful`,
 `My boss: 'we need to cut costs'. {auntie}: 'cut the {noun}, keep the {dish}'`,
 `A quiet moment: {auntie} fixed my {noun} with tape and said 'now it's like new'. It was`,
 `Is a thermos a good pitch deck prop? Asking for {n:2-5} friends`,
 `Honest question: do aunties have a secret WhatsApp for supply chains? (Yes. It's called 'family')`,
 `Told {auntie} I'd be home by {n:6-8}. She made dinner for {n:6-12}. I arrived at {n:9-11}`,
 `Whoever invented 'please eat more' invented the best UX pattern in the world`,
 `Hardware lesson from a grandmother: 'if it's not broken, don't ask your boss to fix it'`,
 `Uncle's rule of {noun}s: check it, tap it, smell it, sigh, buy it`,
 `The nicest review I ever got: 'it's not bad'. Frame it`,
 `{auntie} found a $0.02 saving on the {part}. Then she fed me a {dish}`,
 `PSA: if {auntie} asks 'are you hungry?' there is no neutral answer`,
 `Eating a {dish} while a supplier explains why the {part} is late. Highly recommend`
);
COMMENTS.push(
 `Have you eaten?`,`Aiyo.`,`Auntie is right. I hate it.`,`This is literally my family.`,`My auntie said the same thing. With a {dish}.`,`She's not wrong. She's never wrong. It's exhausting.`,`Eat first, then post.`,`Take this {dish}. Just take it.`,
 `Why are you so thin?`,`Your cousin Jason would have fixed it by now. (I don't know Jason.)`,`Okay okay okay. Now sit. Eat.`,`I know a guy. His name is Boy. Or Lee. Or Raj.`,`This reads like a group chat I'm in. I'm sorry.`,`Forwarded to 10 groups.`,`Put a scarf on. I can feel the draft from here.`,`Drink some hot water. Then reply.`,
 `Auntie says 'cannot'. Then she says 'can'. Then she says 'but cannot'.`,`She is right about the solder joints.`,`This is a love letter to all of the aunties and uncles.`,`Respect to the uncle with three phones. May his battery never die.`,`I've been to a factory where the real manager was a woman called Auntie Mei. She was not on the org chart.`,`Never underestimate a thermos.`,`Your mom was right.`,`We love you. Eat.`,
 `Real tip: when an experienced person says 'it looks fine, but...', listen to the 'but'.`,`Real tip: show the board to someone who didn't build it. They'll find the thing.`,`Real tip: write down every verbal promise from your supplier and send it back as a message. Auntie Lin's notebook, but digital.`,`Real tip: keep a 'who to call' list: for materials, for moulds, for emergencies. Uncle Raj's cousins, but yours.`,
 `The tape is structural. Do not question the tape.`,`Why do I feel guilty and fed at the same time?`,`Beta, call your mother.`,`Anak, eat.`,`Con ơi, ăn cơm chưa?`,`Aigoo.`,`Ayyo.`,`Lah.`,`Hm. OK. (Face says: not OK.)`,`Eat. We'll talk later.`,`It's not about the money. It's about the fish.`,
 `Hot water. Always.`,`She asked me the exact question I was dreading, in front of everyone, with a smile.`,`I think our entire industry runs on aunties and tape.`,`The notebook knows.`,`The perm doesn't move. The standards don't move. Neither does she.`,`I'm saving this for the next family dinner.`,`I'm not crying, I'm just thinking of my grandmother's soup.`,`Mine used to pack leftovers into containers I never got back. I still miss them.`,
 `Bold of you to assume the auntie doesn't already know.`,`My auntie also knows what you did.`,`'It's fine' is the scariest sentence an auntie can say.`,`I told Auntie I'm vegetarian. She added chicken so I'd have 'some protein'.`,`The 'one more bite' rule is stronger than gravity.`,`I'd trust this auntie to run my supply chain over any consultant.`,`This is the most accurate description of procurement I've read.`,`He doesn't have a friend who can do it cheaper. He IS the friend.`,
 `Cousin Jason is a doctor. He's also a Tesla. And a house. We've never met.`,`Why are the uncles always better at haggling? Because they don't care. They have all day.`,`She waited 5 seconds in silence and I confessed everything.`,`I read this in Auntie's voice. It's better that way.`,`My dad and my uncle gave me the same advice using different words. It was 'be careful'.`,`We need a red envelope for the mods.`,`Ok but the real hero is the grandmother with a roll of tape.`,`The right answer to 'did you eat?' is 'yes, but I could eat'.`,`Counterpoint: the auntie is right.`,`I came for the humour, left with a list of things to fix.`,`Auntie taught me more about negotiation than any book. I own {n:12-60} books.`,`Real tip: when in doubt, bring a gift, listen first, ask second.`,
 `Pls send {dish}.`,`Look at this. LOOK. This is cinema.`,`Dear {auntie}: thank you.`,`I don't know who needs to hear this, but eat something.`
);
ADS.push(
 ["Uncle's Cousin Logistics","We know a guy. He knows a guy. The guy knows the container.","Call the cousin"],
 ["Auntie Mei Quality Seal™","Approved by the lady with the notebook. Not an actual certification. Better.","Get the seal"],
 ["Thermos Pro Max","Keeps hot water hot for 24h. Keeps problems warm for 48h.","Add to cart"],
 ["MahjongERP","Single source of truth. Draw, discard, deliver.","Take a tile"],
 ["Forward-as-a-Service","Share to 10 groups for 10x luck. Roses included.","Forward it"],
 ["Plaza Speaker 9000","Louder than a factory. Louder than the factory.","Turn it up"],
 ["Red Envelope Compliance","Thin = disrespect. Thick = a statement. Just right = a mystery.","Fill envelope"],
 ["Kiasu Tote Bag","Free. Take two. Take them all.","Queue now"],
 ["Auntie Feedback, Remote","Your pitch, reviewed by someone who loves you and will say no.","Get verdict"],
 ["Tape Engineering Consultants","If it works with tape, it works.","Call Obaachan"]
);
TICKER.push(
 "Auntie Mei orders {n:9-14} dishes for a 'quick QC review'; schedule moves to Thursday","Uncle forwards 'lithium will explode' to {n:9-14} groups; {n:3-9} groups reply 'thanks for sharing'","Square-dance crew and factory loudspeaker reach a timetable; the timetable is the aunties'","Ajumma Park finds {n:2-5} defects in a lot that passed AQL; AQL asks to be re-trained","Uncle with three phones answers the wrong one; the right one sends a rose","Auntie Lin's notebook declared 'more reliable than the ERP' by a panel of the ERP","Thermos 'solves' overheating, ESD and Monday, say uncles","Kiasu queue forms {n:3-5} hours before the free-sample table; table has a sticker","Relatives ask 'when's the Series A?' at a family dinner for the {n:9-99}th time; hardware founder serves tea","Obaachan repairs the lab kettle with tape; kettle outlives the lab"
);
BS5.push(
 "Bullshit of the Day: 'I'm not hungry.' (To an auntie. At 12:01.)",
 "Bullshit of the Day: 'This forward is verified by a professor.' (Which one? 'A professor.')",
 "Bullshit of the Day: 'My friend can do it cheaper.' (The friend is a rumour.)",
 "Bullshit of the Day: 'It's just a small lunch.' (14 dishes. A fish. Another fish.)",
 "Bullshit of the Day: 'We'll be quick at the factory.' (Auntie Mei: 'first eat'.)",
 "Bullshit of the Day: 'No need to prepare anything.' (Auntie: prepares 9 things.)",
 "Bullshit of the Day: 'I only need 5 minutes of your time.' (Uncle: 'sit, drink tea'.)",
 "Bullshit of the Day: 'It's not a defect, it's a feature.' (Ajumma Park: 'it's a defect'.)",
 "Bullshit of the Day: 'Real quick, one more bite.' (Eleven bites ago.)",
 "Bullshit of the Day: 'The notebook is outdated.' (It's more accurate than your database.)"
);

/* ===== AMAs (2) ===== */
Object.assign(SPECIAL,{
 "havetoeatfirst.ama":{sub:"havetoeatfirst",user:"Canteen_Auntie_Zhu",title:`I am the auntie who runs the factory canteen and therefore the factory. AMA`,body:`Nobody has seen the org chart. Everyone has seen my ladle. I decide the lunch schedule, so I decide the shift schedule. Ask me anything. Please sit first.`,score:61001,comments:520,aw:"🥟🍚🏆",flair:"AMA",pinned:true,cm:[
  {u:"torque_wrench_tina",t:`Who actually runs the factory?`,k:[{u:"Canteen_Auntie_Zhu",t:`The one who decides when lunch is. Who is that? Me. Next question.`}]},
  {u:"MOQ_of_one",t:`Can I have a smaller portion?`,k:[{u:"Canteen_Auntie_Zhu",t:`You look thin. I give you the medium. (It is large.)`}]},
  {u:"Auntie_Mei",t:`Is it true you know every worker's birthday?`,k:[{u:"Canteen_Auntie_Zhu",t:`Birthday, blood type, favourite dish and who owes me a favour. In a notebook. A different notebook.`}]},
  {u:"golden_sample_gary",t:`What is your best production tip?`,k:[{u:"Canteen_Auntie_Zhu",t:`Feed them first. A fed line is a quality line. Also: take the soup, it's good for you.`}]},
  {u:"RedPen_QC_Zhang",t:`Is the canteen audited?`,k:[{u:"Canteen_Auntie_Zhu",t:`Every day. By hundreds of people. Zero major findings. Several requests for more.`}]}]},
 "unclewechatforwards.ama":{sub:"unclewechatforwards",user:"Uncles_Third_Phone",title:`I am Uncle's 3rd phone, the one he only checks on Sundays. AMA`,body:`I have 2,847 unread messages. 94% are roses. Uncle forgets which phone is which. Ask me anything. I'll respond when I'm charged (no, don't leave me near the rice cooker).`,score:57777,comments:470,aw:"📲🌹🏆",flair:"AMA",pinned:true,cm:[
  {u:"Uncle_Wang",t:`Which phone is which?`,k:[{u:"Uncles_Third_Phone",t:`I'm the one with the red case. Please. The red one. RED.`}]},
  {u:"capacitor_whisperer",t:`Do you actually overheat from forwards?`,k:[{u:"Uncles_Third_Phone",t:`Only when the 'good morning' roses exceed 47. Please keep it under 47.`}]},
  {u:"Masi_Sunita",t:`Do you have any wedding invitations?`,k:[{u:"Uncles_Third_Phone",t:`Eleven. All in groups I can't leave. I've been invited to a wedding in 2019 that is still going.`}]},
  {u:"raccoon_mod_2",t:`Real tip for people who forward a lot?`,k:[{u:"Uncles_Third_Phone",t:`Before you forward a health or battery warning, check one real source. Takes 30 seconds. Saves a family group.`}]}]}
});
AMA_SPECIALS.push("havetoeatfirst.ama","unclewechatforwards.ama");
