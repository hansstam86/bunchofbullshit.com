/* bunchofbullshit — round 10: Huaqiangbei + Shenzhen laowai (老外) pack.
   Affectionate, PG-13, self-deprecating. No politics, no real shops, no real people. Real company names only as neutral backdrop (WeChat, Didi, Meituan). */

/* ===== characters ===== */
Object.assign(CHARS,{
 Shoebox_Chen:{bio:"Has ANY obsolete chip, in a shoebox, somewhere. Don't ask how. Don't ask which shoebox.",cake:"2014-05-20",karma:[66000,18000],trophies:["📦 The Shoebox","🔎 Found It (in 2007)","🤫 Don't Ask How"],lines:[`We have it. Don't ask how.`,`That chip? Second shoebox. Left side. Under the lanyards.`,`Datasheet? No datasheet. But I remember it fondly.`,`Last one. (There are {n:3-90} last ones.)`,`Test it first. I mean it. Test it first.`]},
 Auntie_Scale:{bio:"Counts 0402 resistors by WEIGHING them. Accurate to +/- 3 pieces and a prayer.",cake:"2016-03-03",karma:[58000,22000],trophies:["⚖️ Counted By Weight","🧮 Never Wrong (Ish)","🍵 Tea Break"],lines:[`10,000 pieces. Trust the scale.`,`Scale says 9,970. Scale is never wrong. Scale is sometimes tired.`,`You want to count them? You can count them. You will be here until Thursday.`,`Weigh the reel yourself. Then weigh your doubts.`]},
 Solution_Guy_5F:{bio:"Fifth floor. Will design your whole product for 3,000 RMB by Friday. Which Friday: TBD.",cake:"2013-09-09",karma:[44000,9000],trophies:["🛠️ 'Solution' Provider","📅 By Friday","🧾 No Receipt, Sorry"],lines:[`Can do. Friday.`,`We have a solution. It's a board. The board is a solution.`,`Gerber? Next week. First WeChat.`,`Your product is easy. Only {n:2-9} small changes.`,`I have a cousin who does the firmware. The cousin is also me.`]},
 Trolley_Uncle:{bio:"Pulls a trolley of 40 cartons through a crowd of 5,000. Has never once slowed down. Shouts '让一让' and means it.",cake:"2012-12-12",karma:[39000,3000],trophies:["🛒 Run You Over","🚶 让一让","💨 Fast"],lines:[`让一让!`,`*beeps trolley*`,`Move. Please. Move.`,`(He is already past you.)`]},
 Dave_Since_2012:{bio:"Came for six months in 2012. Has opinions about every restaurant that has since closed.",cake:"2012-03-02",karma:[71000,38000],trophies:["🕰️ Six Months (2012)","🍜 Remembers The Old Place","🍺 Last Night In China x3"],lines:[`I came for six months. In 2012.`,`You should have seen this place before the metro.`,`It was a fishing village when I got here. (It wasn't. I was here in 2012.)`,`I'm leaving in March. Same as last March.`,`The old noodle place was better. It was torn down in a weekend.`]},
 Sven_of_Shekou:{bio:"Lives in Shekou. Has been to 'real Shenzhen' twice. For the visa. Loves the bubble.",cake:"2018-07-01",karma:[22000,41000],trophies:["🌅 Sea World Resident","🍺 Craft Beer Evangelist","🛵 Never Past Nanshan"],lines:[`Shekou is basically Shenzhen. (It's an hour from Longgang.)`,`I went to Futian once. It was a lot.`,`Brunch at 11. Sorry, 'lunch'.`,`I know a place. It has IPA.`]},
 Driver_Li:{bio:"Didi driver. Says '你中文说得很好' after every 你好. Guesses Russia first. Has taken {n:400-9000} laowai to the same hotel.",cake:"2017-02-14",karma:[33000,26000],trophies:["🚕 Didi 4.97","🇷🇺 'Russia?'","🗣️ 你中文说得很好"],lines:[`你中文说得很好!`,`Russia?`,`Teacher? English teacher?`,`Which country? ... Ah. Good country.`,`The 'last turn' is fixed. The GPS is the GPS.`]},
 Farewell_Frank:{bio:"Has thrown three 'last night in China' parties since 2019. Has not left. Has a fourth planned.",cake:"2019-01-01",karma:[18000,50000],trophies:["🎉 Last Night x3","🧳 Packed (Unpacked)","🍻 Fourth Farewell"],lines:[`This is it. This is really my last night. (Fourth.)`,`I'm leaving in June. Which June.`,`Everyone is invited to the farewell. Bring a gift. Not a goodbye.`,`I sold my bike. I bought another bike. The bike will survive me.`]},
 Rider_Bao:{bio:"Meituan rider. Will deliver anything in 20 min including a soldering iron at 2 a.m. and one single screw.",cake:"2020-08-08",karma:[52000,12000],trophies:["🛵 20 Minutes","🔥 2 a.m. Iron","📦 One Screw"],lines:[`Outside your door. Please come down.`,`Don't give me the 5-star yet. Check the screw.`,`Soldering iron. Flux. Beer. Normal night.`,`Your building has {n:3-9} gates. I used all of them.`]},
 Mould_Mia:{bio:"Lives in a wall that sweats in March. Has moulded shoes, a moulded guitar and a moulded sense of humour.",cake:"2021-03-03",karma:[28000,11000],trophies:["💧 回南天 Survivor","🥾 Mouldy Boots","🧴 Dehumidifier x5"],lines:[`The walls are sweating again.`,`My shoes have a personality now.`,`The dehumidifier is full. The dehumidifier is always full.`,`Don't open the window. Don't close the window.`]},
 Border_Bernd:{bio:"Luohu border queue veteran. Brings back milk powder and meds for friends. Knows the exact lane that moves.",cake:"2015-04-04",karma:[24000,29000],trophies:["🚶 Border Whisperer","🍼 Milk Powder Mule","🚇 Lane 7"],lines:[`Lane 7. Trust me.`,`Visa-run shopping list: {n:4-9} items for {n:3-8} people.`,`It took {n:40-140} minutes. It always takes {n:40-140} minutes.`,`Remember to bring the photo. (Of yourself. For the form.)`]},
 Tomorrow_Tao:{bio:"Says 明天 míngtiān ('tomorrow'). Means 'some day'. Has never lied. Has never promised.",cake:"2014-01-01",karma:[47000,15000],trophies:["📆 Tomorrow-ish","✅ 没问题 (Allegedly)","🕰️ 马上"],lines:[`明天.`,`Tomorrow. (I mean it.)`,`马上. (Not now.)`,`Sample? 没问题. Tomorrow.`,`Tomorrow, boss. Friday. Or Monday. Or the 15th.`]},
 Pedestrian_Street_HQB:{bio:"The pedestrian street under construction since a long time ago. Always 'almost done'. Pedestrians use the other street.",cake:"2011-06-06",karma:[60000,7000],trophies:["🚧 Under Construction","🧱 Almost Done","🚶 Pedestrian (Re-routed)"],lines:[`Almost finished.`,`Please use the other street.`,`Barriers moved. Different barriers.`,`I've been open for years. It's just this section.`]},
 Reel_of_0402:{bio:"A reel of 0402 resistors. Sold by weight. Holds 5,000 or 4,980. Feelings: small.",cake:"2022-02-02",karma:[8000,31000],trophies:["🧵 Reel Life","⚖️ Weighed","🔬 Too Small To Care"],lines:[`I'm very small. I'm very many.`,`Weigh me. I'm used to it.`,`I was almost lost in a carpet once.`]}
});

/* ===== new communities ===== */
sub("seg8thfloor","🛗","#7b2ff7","What is on the top floors of the electronics market? Nobody knows. Everybody has a theory. (Photos welcome. Facts removed.)",
 ["Theories only. Evidence will be removed by the raccoons.","No real shops by name. Floors are floors.","Bring snacks for the elevator.","If you know what is up there, you are not allowed to say."],
 ["Theory","Elevator","Floor 9","Real tip","Mystery"],
 [`Went up to floor {n:7-12}. The elevator showed floor {n:7-12}. The doors opened to a different floor. Different weather`,
  `The 6th floor is 'phones'. The 7th is 'also phones, different phones'. The 8th is 'we don't talk about the 8th'`,
  `Every floor of the market is a different universe: floor 1 = retail, floor 3 = 'same same', floor 5 = 'solution guys', floor 8 = ???`,
  `Theory: floor {n:7-12} is where the stalls that sell the stuff to the stalls keep their stuff`,
  `Found a door on floor {n:5-9} with a sign: 'staff only'. The staff were also only`,
  `Real tip: the real factory contacts are NOT at the shop front. They are one floor above, behind the curtain, drinking tea`,
  `The elevator ate my {noun}. It was returned on floor {n:2-9} two hours later with a receipt`,
  `Hot take: the top floors are an office where {n:3-9} people argue about a {part}`,
  `Every year another floor is 'under renovation'. The renovation is a rumour`,
  `Do the top floors have a floor {n:13-14}? (They have 4.5. It's the best floor.)`],
 [`I took the lift up to the top floor. It was a meeting room with {n:8-20} people, a kettle and a single {part} under a glass dome. They looked at me. I looked at them. The doors closed.\n\n(Real tip: you don't need the top floor. You need the second source.)`,
  `The floors of a big electronics market are a map of the supply chain in reverse. Ground floor: you. Middle: your supplier's supplier. Top: whoever decides.\n\nI don't know who decides. I know they have good tea.`,
  `Theory: the higher the floor, the fewer the stalls, and the bigger the order. At floor {n:7-12}, there is exactly one stall. It sells one thing. It sells it to everyone.`,
  `Floor 5 is 'solutions'. Floor 4 is 'solutions with a different WeChat'. Floor 3 is 'the people who sell to floors 4 and 5'. Floor 2: accessories. Floor 1: you, confused.`],
 [`The top floors are real. I've seen the lift button.`,`There's a floor 8.5. I've seen it. I now live there.`,`Floor {n:5-9}: 'We can do that.' Floor {n:5-9}+1: 'We can do that. Tomorrow.'`,`The lift knows. It never says.`,`I went up for a cable. I came down with a business card for a firmware guy. The firmware guy had a cable.`,`'Staff only' staff: also only.`,`Never bring a suit to the top floor. They will quote you double.`,`Bring tea. Bring a smaller bag.`,`My theory: it's a hotpot restaurant.`,`I can neither confirm nor deny that I have a WeChat group called 'Top Floor'.`,`The curtain on floor {n:3-6} is not a door. The curtain is a deal.`],
 {chars:["Solution_Guy_5F","Trolley_Uncle","Shoebox_Chen"],showSpecial:true});

sub("countedbyweight","⚖️","#2a9d8f","Everything is counted by weight. Resistors, screws, trust. A reel is 5,000. Unless it's 4,970. Then the scale was tired.",
 ["Weigh it, don't count it.","If your reel is short, check the scale before the supplier.","The scale is never wrong. The scale is sometimes tired.","No real shops. The auntie is fictional (unless she's yours)."],
 ["Weight","Reel","Real tip","Scale","Recount"],
 [`She weighed my 0402 reel and said '5,000'. I counted. It was {n:4960-5010}. I apologised to the scale`,
  `Why does the {part} weigh exactly as much as the {part}?`,
  `Auntie weighs a handful of screws on a kitchen scale, doubles the number, and charges. I have never won this argument`,
  `How many 0402s are in a gram? (Auntie: 'Enough.')`,
  `The weigh-in: {n:2-9} screws more than last time. Is this inflation?`,
  `Real tip: for low-value parts, weigh a known count first (say 100 pcs), then weigh the lot. The auntie does it. You can too`,
  `The scale says {n:2-9} kg. The invoice says {n:2-9} kg. My bank says 'what'`,
  `Who counts a reel anyway? A machine? A person? A very small, very patient raccoon?`,
  `Bought {n:2-9} reels. Each had a different weight. All 'same same'`,
  `The auntie put her thumb on the scale. It was a sign of friendship`],
 [`Counting by weight is not a joke, it's a method. Take 100 pieces, weigh them, divide. Then weigh the lot and calculate. It's accurate to about 0.5% if you don't touch the scale with your thumb.\n\n(Real tip: weigh the empty reel too. Reels weigh more than you think.)`,
  `The auntie's scale is a 20-year-old gold-coloured thing with a sticker that says 'Made in a different stall'. It has never been calibrated. It has also never been wrong. These two facts are unrelated.`,
  `I counted a reel by hand once. 5,000 pieces. 4 hours. 4,993. I got a refund of 7 pieces. That's a 0.14% win and a 4-hour loss. Never again.`,
  `Weight-based counting teaches humility: every number you've ever believed is ±3 pieces and a prayer.`],
 [`The scale is a sacred object.`,`I'd trust the scale over my own bank.`,`She weighed my heart. It was 5,000.`,`4,970 is 99.4%. That's better than my firmware.`,`Real tip confirmed: weigh a known 100 first.`,`The reel is just a roll of anxiety with a number on it.`,`Weight is a language. The auntie is fluent.`,`She said '9,970'. I said 'what happened to the rest?' She said 'they're resting.'`,`Don't look at the scale. Look at her.`,`The tea is also weighed.`,`I'm a small customer. I get a small scale.`],
 {chars:["Auntie_Scale","Reel_of_0402","Shoebox_Chen"],showSpecial:true});

sub("mingtian","📆","#e63946","明天 míngtiān = tomorrow. Meaning: some day. 马上 mǎshàng = 'right now' (not now). 没问题 = no problem (there is a problem). A glossary in motion.",
 ["Tomorrow is a concept.","马上 means 'soon', not 'now'. Please do not stand outside the door.","Say 没问题 only if you mean it. (Nobody does. It's a feeling.)","Real tip: ask for a date, not a day."],
 ["明天","马上","没问题","Real tip","Date requested"],
 [`Sample? 没问题. 明天. (That was {n:4-40} days ago)`,
  `PSA: 明天 means 'when it's ready'. Plan accordingly`,
  `He said 马上. I turned around. He was gone. 马上 is a place`,
  `Ordered a {noun}. Delivery: 明天. Today is the {n:2-28}th. The 明天 is a rolling window`,
  `Why does 'tomorrow' have a lead time?`,
  `Every 明天 is a promise. Every promise is a feeling. Every feeling has a MOQ`,
  `Real tip: replace 'when?' with 'what date can I put in the calendar?' Then write the date back to them in WeChat`,
  `没问题 for {n:2-9} things in a row. 问题 for all of them`,
  `My supplier said 'next week' on a Friday. He meant 'after the holiday'. The holiday starts Monday`,
  `The only reliable 明天 is the one in the song`],
 [`How to read supplier time words:\n马上 mǎshàng = soon (30 min to 3 days)\n明天 míngtiān = some day (1–14 days)\n后天 hòutiān = the day after 明天 (also some day)\n这几天 zhè jǐ tiān = these days (a few weeks)\n过完年 = after CNY (March)\n\n(Real tip: write the date in your WeChat reply and ask them to say 'OK'. A written date is a different animal.)`,
  `I asked 'is it ready?' He said 'almost'. I asked 'what's left?' He said 'the finishing'. I asked 'when?' He said 'tomorrow'. I said 'which tomorrow?' He smiled. We both laughed. I didn't get the sample.`,
  `The most useful Chinese phrase after 你好: 'Can you send me a photo?' 'A photo of it NOW, next to today's newspaper (or a phone clock).' Dates become real when they're in a photo.`,
  `明天 has the same gravitational pull as a 'quick call'. It exists. Nobody has seen it land.`],
 [`明天.`,`明天, boss. Tomorrow. Or the 15th.`,`马上 (not now).`,`没问题. (问题: yes.)`,`Real tip upvoted: ask for a date.`,`'Tomorrow' is just 'not today' with confidence.`,`My favourite is 马上. It lives in a place called 'soon'.`,`This sub is my lead time.`,`Is 明天 a unit? Can it be converted to days?`,`Rule: 明天 = 3 days, 马上 = 1 day, 没问题 = flip a coin.`,`I'm still waiting for yesterday's 明天.`],
 {chars:["Tomorrow_Tao","Translator_Maybe_Yes","NoProblem_Lily"],showSpecial:true});

sub("laowailife","🧭","#ff9f1c","老外 lǎowài: foreigners who've been in Shenzhen long enough to have opinions about the metro line. Affectionate. We are the joke.",
 ["Self-deprecation only. The joke is on us.","No politics, no government, no VPN talk.","No slurs. No mocking accents. No mocking people.","Real tip per week: where to find the good dumplings (secret)."],
 ["Laowai","Didi","Dinner","Real tip","Years in"],
 [`Said 你好. Driver: '你中文说得很好!' Day {n:2-4000} of my life here`,
  `'Where are you from?' → 'Germany.' → 'Ah, Russia!'`,
  `It's the {n:3-9}th farewell party for Frank. It's a tradition now`,
  `Every dinner: 'Shenzhen used to be a fishing village.' Every dinner. It's the national anthem`,
  `Nobody is actually from Shenzhen. Everybody is 'from' somewhere else. Even the taxi`,
  `Meituan delivered a soldering iron at 2 a.m. in 20 minutes. My ex never replied for 3 days`,
  `The restaurant I ate at last week is now a phone shop. The phone shop is now a restaurant. Same sign`,
  `Real tip: always keep a power bank with you. The shared stations will save your day. And also ask the aunt where she left the stairs`,
  `I came here for six months in 2012`,
  `Are you an English teacher? (No.) Are you SURE?`,
  `My Chinese colleague has had {n:3-5} English names in {n:3-5} years. I can't keep up`,
  `Hotpot ordering: pointing at things and saying 'same'. Works {n:5-9}0% of the time`],
 [`Things that happen to every laowai after year 2:\n1. You say 你好 and get praised for your Chinese.\n2. You start saying 'same same' to Chinese people.\n3. You learn 'no ice'.\n4. You feel guilty about eating Western food. Then you eat Western food.\n5. You tell a story that begins 'when I first arrived'.\n\n(Real tip: learn the numbers and the word for 'no spicy' first.)`,
  `Shenzhen at year 5: you give directions to a taxi driver in Chinese that you learned from the same taxi driver.\n\nShenzhen at year 10: you give directions to a taxi driver in a language that is a mix of Chinese, English and a word the driver invented.`,
  `Meituan at 2 a.m.: flux, a soldering iron and a cold beer. All arrived in 22 minutes. The rider texted 'sorry for the delay'. I was moved.`,
  `Chinese New Year: the city empties. The expats stay. The restaurants close. The expats learn what 'frozen dumplings' means.\n\n(Real tip: stock up on food before the 15th.)`],
 [`Said 你好 and got 'your Chinese is very good.' Four years. Same compliment.`,`Russia? Always Russia first.`,`The farewell parties. The farewell parties.`,`I came for 6 months. I'm on a lease.`,`I've been told I look like {n:3-9} different people. All of them were foreigners.`,`Real tip: ask the driver for a 'hello' recording. He'll love it.`,`The fishing village story is a chapter in the Bible of Shenzhen.`,`Do you also say 'I'm basically local'? We're not. Be humble. Eat dumplings.`,`I measure time in metro lines.`,`The aunt at the corner knows my order. I don't order. She just looks at me.`,`My WeChat has {n:300-900} contacts. I know {n:5-30}.`,`Dave's 2012 story, part {n:4-30}. I'm in the audience. I'm always in the audience.`],
 {chars:["Dave_Since_2012","Sven_of_Shekou","Driver_Li","Farewell_Frank"],showSpecial:true});

sub("visarun","🛂","#118ab2","Visa runs, Luohu / Futian / Shekou border queues, and the suitcase of milk powder and medicine you carry back for friends. Rules of the line: queue early, bring a book.",
 ["Real tips welcome. Official advice is not our job.","No politics, no police, no government jokes. We only joke about queues.","Bring your charger. Bring a snack. Bring a book you won't read.","Milk powder is a love language."],
 ["Border","Queue","Shopping list","Real tip","HK day"],
 [`Luohu at 9 a.m.: {n:40-140} minutes. Luohu at 9:05 a.m.: {n:40-140} minutes`,
  `Border shopping list for {n:3-8} friends: milk powder, vitamins, a bag of oranges, a sock`,
  `The lane that moves is the lane you're not in. Always`,
  `Visa run + dim sum + a kettle I forgot to declare. Tuesday`,
  `Explained for the {n:4-30}th time why I 'work' in Shenzhen but 'live' in HK`,
  `Real tip: use the lane that opens slowly. It also closes slowly`,
  `Border Bernd asked if I could carry 6 cans of milk powder. I'm now a mule`,
  `HK day: I eat dim sum, I buy a power adapter, I return. I bought a power adapter. Again`,
  `Is it just me or does the line at the border exist for contemplation?`,
  `The best time to cross is when you've already decided to be late`],
 [`Visa-run survival kit:\n- Charger + power bank\n- Snacks (water)\n- Photo of your passport on your phone (backup)\n- A friendly friend who needs milk powder\n- A book you will not read\n\n(Real tip: check your visa dates twice. Then check again. Then tell a friend.)`,
  `A friend asked me to carry back 'a few things' from Hong Kong. The list: 8 cans of milk powder, 3 bottles of medicine, 1 kettle, 1 bag of nuts, 1 charger, 'if you have space'.\n\nI had a backpack. I have a new respect for backpacks.`,
  `The border teaches patience. If you're angry at a queue, you're not ready for a factory visit.`],
 [`Lane 7. Trust me.`,`I once saw a man read a whole book in line. He did not finish.`,`Milk powder is the second currency.`,`I carried a kettle across the border. The kettle was fine. I was not.`,`The line is where you meet your future friends.`,`Real tip: go early on a Tuesday.`,`The lane that moves is not yours.`,`I've done {n:20-90} runs. I own {n:3-9} power adapters.`,`Honestly, the only real tip: have a plan B for dinner.`,`Where's the {noun} in HK? Don't ask me. Ask Bernd.`],
 {chars:["Border_Bernd","Farewell_Frank","Dave_Since_2012"],showSpecial:true});

sub("huinantian","💧","#4a90a4","回南天 huí nán tiān: the season when the walls sweat, the floors sweat, and your shoes grow a personality. Mould memes, dehumidifier flexes, and a very damp guitar.",
 ["Humour only. No health advice. Open a window (or don't).","Dehumidifier flex posts are allowed on Thursdays.","If you have mould, you have a story.","Real tip: wipe, dry, ventilate, repeat. Forever."],
 ["Mould","Dehumidifier","Walls","Real tip","Shoes"],
 [`The walls are sweating. The floor is sweating. I'm sweating. We're a team`,
  `My shoes have {n:2-9} types of mould. I've named them`,
  `The dehumidifier is full. It was empty an hour ago. It's a metaphor`,
  `Day {n:3-30} of 回南天. My towels will never be dry. My towels have accepted this`,
  `Don't open the window. Close the window. Open it. Close it. Repeat`,
  `Real tip: store electronics in a sealed box with silica gel in March. Not a joke. Not a typo`,
  `The guitar has a new tone. The tone is 'damp'`,
  `My PCB came back with a green fuzz on the connector. It's not a bug, it's a feature (of the season)`,
  `Hot take: the wall sweats because it's emotional`,
  `The humidity today is 99%. Did you know 100% is also a number`],
 [`A short guide to 回南天:\nWhat: humid warm air from the south hits cold walls.\nWhere: the whole Pearl River Delta.\nWhen: usually Mar–Apr.\nEffect: sweating walls, wet floors, mouldy everything.\nHacks: dehumidifier, close windows on humid days, wipe walls, don't dry clothes indoors (do it anyway), keep electronics in sealed boxes.\n\n(Real tip: your sample boards also hate this. Store them dry.)`,
  `Humidity is a real engineering issue. MSL-rated parts sitting in a factory in March can absorb moisture and 'pop-corn' at reflow. Ask your supplier: 'How do you store MSL parts? Do you bake them?'`,
  `We moved apartments in 回南天. We moved the mould. It's now a family member.`],
 [`The walls are crying with me.`,`The shoes have unionised.`,`Wipe. Dry. Ventilate. Repeat forever.`,`Silica gel is the only thing I trust now.`,`My dehumidifier has a name. It's 'Kevin'. (Not the banana.)`,`The guitar is now a different instrument.`,`If it's not growing, it's not alive. Fine.`,`My towels have not been dry since 2019.`,`Real tip upvoted: bake MSL parts.`,`I opened the window. The window opened me.`],
 {chars:["Mould_Mia","Dave_Since_2012","Auntie_Mei"],showSpecial:true});

sub("onlyonehourdrive","🚗","#e76f51","'It's only 1 hour' is a lie. Longgang, Bao'an, Dongguan, Huizhou: every factory run is '1 hour', and every one is 2.5. Dispatches from the back seat.",
 ["The ETA is a suggestion.","If it takes 1 hour, bring a snack for 3.","Songs are allowed. Bad ones.","Real tip: leave early and ask for the exact gate. The driver can't find the gate either."],
 ["Drive","Traffic","Factory run","Real tip","Driver"],
 [`'Only 1 hour' to the factory. It's {n:2-4} hours. Still 'only'`,
  `The GPS says 'in 800 m turn right'. There is no right. There's a wall`,
  `Factory run: {n:4-9} stops, {n:1-3} wrong turns, 0 snacks`,
  `Bao'an on Friday at 5 p.m.: a parking lot with extra steps`,
  `The factory gate is on the OTHER side. The one with no sign`,
  `Real tip: ask the factory to send a pin on WeChat AND a photo of the gate AND the name of the guard`,
  `The driver said 'don't worry'. I worried`,
  `Why is the last 2 km of every industrial park {n:40-90} minutes`,
  `Got to the factory. They were at lunch. The lunch is 2 hours. The lunch is sacred`,
  `The shuttle bus from the metro leaves at 8:03. It's 8:04`],
 [`Factory-run planning, honest edition:\n- 'Only 1 hour' = 2.5 h.\n- Add 45 min if it's Friday.\n- Add 30 min if there's rain.\n- Add 1 h if you've never been there.\n- Subtract nothing. Ever.\n\n(Real tip: tell the factory your arrival time + 1.5 h. They will relax and so will you.)`,
  `I've done {n:30-300} factory runs in the last 6 years. The drive is the same: you read, you reply to mail, you stare, you realise you forgot the sample. Then you realise the sample is in the factory. It's fine.`,
  `The gate guard knows the answer. The gate guard will not tell you. He will point at a direction that is definitely wrong, and be right.`],
 [`Only 1 hour (2.5 h).`,`'5 minutes' = 40 minutes.`,`The wall has a gate. You have to find it.`,`The shuttle left. Spiritually.`,`I'm in the car. I'll live here now.`,`Bring snacks for the whole day. Bring snacks for the driver.`,`The drive is the best nap of the week.`,`Real tip: add 90 min to the factory's ETA.`,`Did anyone else get a WeChat location of the neighbouring factory?`,`The guard was very kind. The direction was not.`],
 {chars:["Driver_Li","Rider_Bao","Forklift_Lao_Chen"],showSpecial:true});

sub("afterthefifteenth","🧧","#c1121f","过完年 after the New Year, after the 15th, after the lanterns. The factory is back 'on the 8th' and the workers come back on the 'whenever'. Countdown threads and coping posts.",
 ["'Back after the 15th' is a date. We're not sure which.","No political content, just calendars.","Real tip: order before December or after the Lantern Festival.","Hongbao jokes are PG-13 only."],
 ["Countdown","Back at work","Lantern","Real tip","Day count"],
 [`Day {n:1-40} after the holiday and the line is at {n:20-60}% staffed`,
  `Everyone is 'back on the 8th'. Nobody says which month`,
  `Factory restart: the first week is a ceremony. The second is a negotiation. The third is production`,
  `The red envelope has {n:2-9} layers and a note`,
  `Chinese New Year: Shenzhen is empty. I saw a street. I have never seen the street`,
  `The foreign community stays. We have a hotpot. It's in a closed restaurant. It's sad. It's beautiful`,
  `Real tip: contact your supplier in January, then again on the 8th, then on the 15th, then in March`,
  `New Year's leftover: a half-empty city and a full inbox`,
  `PSA: the shipment's 'after the holiday' means in the {n:2-4}th week of March`,
  `We're back! (Half of us. The other half is on a train)`],
 [`CNY survival for people who run factories (or depend on them):\n1. Order before mid-Dec. Not Jan. Not Feb.\n2. Ask: who is on duty during the holiday? (Nobody.)\n3. Plan 6 weeks of pause. Bank the 6 weeks.\n4. After the holiday: expect 60% capacity for the first 2 weeks.\n5. Say 'happy new year' in WeChat on day 1. It matters.\n\n(Real tip: place a small second source order before the holiday. The first source will have forgotten you.)`,
  `After the Spring Festival, workers come back in waves. Some factories offer a 'return bonus'. Some offer sweets. Some offer a speech. All offer a line stoppage on day 3 for a fuse.`,
  `Shenzhen during the holiday is the quietest it's ever been. Taxis are easy. Restaurants are closed. The air feels weird. It's lovely. For 3 days. Then you want a shop.`],
 [`过完年, before the 15th.`,`Back after the 15th. Which 15th.`,`Real tip: the first batch after CNY is the riskiest.`,`The city is empty. Take photos.`,`Hongbao: a polite way to say 'please do your job well'.`,`I miss the traffic. I never thought I'd say it.`,`The restaurant is closed until the 20th. It's open on the 22nd. It's closed again.`,`CNY countdown: {n:1-40} days to a normal working hour.`,`The first week is 'we're getting set up'. The second week is 'we need a part'.`,`I got a text: 'back soon'. It's May.`],
 {chars:["Auntie_Mei","Uncle_Wang","Tomorrow_Tao","Dave_Since_2012"],showSpecial:true});

sub("kuaidi","🛵","#06d6a0","快递 kuàidì + 外卖 wàimài: the delivery that has taught the world patience (it's 20 minutes). Meituan swarms, parcel lockers, QR codes. Self-deprecating delivery stories from people who haven't cooked since 2016.",
 ["The rider is always right. The address is always wrong.","20 minutes is a unit.","No real shop reviews. No rider shaming.","Real tip: always put the building and the floor and a WeChat number."],
 ["Meituan","Parcel","20 minutes","Real tip","2 a.m."],
 [`2 a.m. Meituan: a soldering iron, flux and a bag of crisps. Arrived in {n:15-30} minutes`,
  `The rider called me {n:3-9} times. I was in the lift`,
  `I haven't cooked in {n:1-9} years. My kettle is very proud`,
  `Delivery e-bike swarm on the pavement. I stepped aside. I'm still stepping`,
  `Everything is a QR code. The beggar has a QR code. The beggar's QR code has a limit`,
  `Ordered a single screw. Rider texted 'only one?'. I felt seen`,
  `Real tip: save the delivery address as your office, with the floor and the room number AND the gate you can actually enter`,
  `The parcel locker's code expired. The locker was fine. I was not`,
  `My wallet is my face now. My face is in debt`,
  `The best thing about Shenzhen: you can buy a 3D printer at 3 a.m. The worst thing about Shenzhen: you do`],
 [`Delivery in Shenzhen is a social service. I ordered a laptop charger at 11 p.m. before a flight. It arrived at 11:19. The rider's name was Bao. I gave him a 5-star and a banana.\n\n(Real tip: add the WeChat of the building manager to your profile. It saves lives.)`,
  `Parcel lockers: a miracle and a puzzle. The code arrives by SMS. The SMS arrives after you leave. The code expires after you return. The locker, however, is always open to people with patience.`,
  `A friend asked me 'how do you pay for things?' I said 'with my face'. He said 'cool'. I said 'no it's not'.`],
 [`I haven't been in a supermarket in {n:1-9} years.`,`20 minutes. Always 20.`,`The rider is a hero. The address is a mystery.`,`Real tip upvoted: building + floor + WeChat.`,`Meituan has seen me at my worst: 4 a.m., sad noodles.`,`My neighbours know me by my order.`,`Delivery in Shenzhen is a love language.`,`The 1-star review for 'late': it was {n:2-9} minutes late.`,`I once ordered a banana. The banana arrived with a QR code.`,`Cashless is cool until the power bank dies.`],
 {chars:["Rider_Bao","Sven_of_Shekou","Farewell_Frank"],showSpecial:true});

sub("hqbcrazes","📈","#ff006e","Every year, a new gadget craze floods Huaqiangbei: fidget spinners, hoverboards, selfie sticks, LED masks, vapes, drones, 'AI' everything. The wave arrives at the stalls first. We watch the wave.",
 ["Predictions are free. Bets are not.","The wave arrives in HQB 6 months before your investor deck.","No real shop names.","Real tip: the stall ALWAYS sells the next wave before the press does."],
 ["Wave","Prediction","Dead stock","Real tip","Craze"],
 [`The wave: {n:3-9} stalls selling LED masks. Next month: {n:3-9} stalls with a different mask`,
  `It started with fidget spinners. Then hoverboards. Then selfie sticks. Now an 'AI' something`,
  `The shelf of dead stock from last year's craze: a museum`,
  `Prediction: the next wave is a {noun} with a screen`,
  `I saw {n:30-90} stalls with the same drone. I saw one stall with a drone and a very sad cat`,
  `Real tip: if every stall has it, the margin is dead. The money is at the start and in the parts`,
  `The factory made 100k units. The craze ended in March. The units are now a table`,
  `LED wall of the week: 'Buy 2 get 1 same same'`,
  `Every craze is a lesson in lead times. The wave comes in 3 weeks. Your mould takes 8`,
  `Meanwhile, the cable seller: still here. Always here`],
 [`Craze anatomy:\n1. A factory makes a new thing.\n2. 5 stalls sell it.\n3. 50 stalls sell it.\n4. 500 stalls sell it, the price halves.\n5. Everyone has it. The price halves again.\n6. The wave leaves. A new wave arrives. Someone has 10,000 of the old wave in a shoebox.\n\n(Real tip: if you're a founder, the craze is a market-research tool, not a product plan.)`,
  `Hoverboards, selfie sticks, fidget spinners, e-bikes, LED strips, TWS earbuds, mini-fans, 'AI' toys. The pattern is the same. The winners were the people who sold the shovels: batteries, chargers, cables.\n\n(Real tip: sell the parts to the wave, not the wave.)`],
 [`The wave is real.`,`Shoebox Chen has the old wave. In a shoebox.`,`I sold selfie sticks. I still have {n:5-300}.`,`AI mask. Mask AI. AI AI.`,`The wave arrives at HQB first, then LinkedIn.`,`Sell shovels.`,`Real tip upvoted.`,`The dead stock was cute though.`,`Fidget spinners: the Tamagotchi of 2017.`,`I'm still waiting for the 'smart' hairbrush wave.`],
 {chars:["Shoebox_Chen","Solution_Guy_5F","Update_42_Ulrich"],showSpecial:true});

/* ===== sprinkles into existing subs ===== */
(function(){
 const addC=(id,ids)=>{const s=SUBS[id];if(!s)return;s.chars=(s.chars||[]).concat(ids.filter(x=>!(s.chars||[]).includes(x)))};
 const add=(id,t,c,ch)=>{const s=SUBS[id];if(!s)return;s.titles.push(...(t||[]));s.comments.push(...(c||[]));if(ch)addC(id,ch)};
 add("huaqiangbei",
  [`Stall is 1.5 m wide. Staff: {n:3-5} aunties, a baby, a reel tower. Inventory: {n:40-900}k line items`,
   `Build a phone in a day at the market. Real tip: buy the battery first. The rest is a shopping list`,
   `The trolley uncle ran me over. He said sorry in {n:3-5} languages. They were all 'move'`,
   `'Tester price' for {n:2-9} pieces. Test-price is a vibe, not a number`,
   `Walked out of the stall with a shoebox. Shoebox Chen said 'Don't ask how'`,
   `Bought 10 pcs: 'small customer'. Bought 10k: 'friend'. Bought 100k: 'brother'`,
   `The pedestrian street has been 'almost finished' for {n:2-9} years. I've walked the other street the whole time`,
   `LED wall on floor 1 says 'Smart Life'. The stall sells {noun}`,
   `Every stall has a WeChat QR. The QR on the wall, the QR on the box, the QR on the baby`,
   `Phone-case malls: {n:20-90} stalls, {n:20-90} cases, one hole for a charger`],
  [`Real tip: ask for the receipt and the datasheet. Nine out of ten stalls will say 'later'. The tenth is a real supplier.`,
   `Buy a sample of everything. Test before you leave. Chips can be re-marked. You can check with a decap or at least a good photo.`,
   `I got a quote from {n:3-9} stalls. They were all 'same' to the cent. Same same. Same shoebox.`,
   `It's not a market, it's a negotiation with a floor plan.`,`Boss, best price. (It's the price. It's also a feeling.)`,`I walked in for a USB cable. I left with a project.`,`Do NOT take your large bag. Do take your own bag.`,`The trolley uncle doesn't brake. The crowd does.`],
  ["Shoebox_Chen","Auntie_Scale","Solution_Guy_5F","Trolley_Uncle","Pedestrian_Street_HQB"]);
 add("hongkongborder",
  [`Border run #{n:5-90}: queue {n:40-140} min, shopping list {n:3-9} things, friends: {n:3-8}`,`I carried milk powder for a friend who also carried milk powder for me. It's the circle of life`],
  [`Lane 7 moves. Lane 7 is always full.`,`I've learned all of Hong Kong by the exit I use.`],["Border_Bernd"]);
 add("chinesenewyear",
  [`Everyone's 'back after the 15th'. I see them on the 20th. On the 25th, half of them`,`New Year's leftover: a half-empty city, a full inbox, {n:3-9} tea sets`],
  [`Real tip: during CNY, order food in advance. Things close.`,`I love how the city sounds when it's empty.`],["Tomorrow_Tao"]);
 add("wechatvoice",
  [`60-second voice message from the 5th-floor guy: 'Hello? Hello? ...yes. OK. Tomorrow.' (Not a word of content.)`,`My WeChat has {n:3-9} voice messages from {n:3-9} people, all 59 s, all 'okay'`],
  [`Voice 59 is the new 60.`,`Real tip: ask for text on the numbers. Voice for the vibes.`],["Voice59_Vivian"]);
 add("expressshipping",
  [`The parcel locker code expired in the lift. The lift is now a metaphor`,`Meituan delivered {n:2-9} cables in {n:12-30} minutes. DHL took {n:2-9} days to say 'received'`],
  [`Real tip: pre-register your phone number with the courier.`,`I love 'out for delivery', especially at 2 a.m.`],["Rider_Bao"]);
 add("canteen1130",[`The canteen is closed for a typhoon. The typhoon is 800 km away. The auntie is fierce`],[`Always eat first.`],["Auntie_Mei"]);
 add("shenzhenspeedrun",[`Idea to prototype in {n:2-9} days at the market, then 'mass production' in {n:8-30}. Expat Sven says 'it's basically Munich'`,`The building I was in last week is now a different building`],[`Real tip: the speed is in the people, not the stalls. Find the people.`],["Dave_Since_2012","Tomorrow_Tao"]);
 add("troublemaker",[`Meetup: {n:4-9} laowai arguing about whose noodle place is the real one. Two closed already`],[`The best intros are made by people who've been here 12 years.`],["Dave_Since_2012","Farewell_Frank"]);
 add("bosswang",[`Boss Wang's 'friend price' only applies to {n:2-9}-digit orders`,`Boss Wang's tea: free. Boss Wang's quote: not`],[`I got the 'friend' tag after 10k pieces. I got the 'brother' tag after a baijiu.`],["Tomorrow_Tao"]);
 add("aiyahengineering",[`The aunties of the market use 'handle' as a verb for 'fix'. As in: 'I will handle it'. I have been handled`],[`Handle = 明天.`],["Auntie_Scale"]);
 add("moqmisery",[`Shoebox Chen sells 3 pcs of the exact chip. 'No MOQ.' 'No receipt.' 'Don't ask.'`],[`Real tip: for low-volume prototypes the market is your MOQ-killer. Not for production, for prototypes.`],["Shoebox_Chen"]);
 add("thermosgang",[`Everyone here is drinking hot water. Even the laowai. Especially the laowai. Day {n:40-1800}`],[`Hot water cures everything. (Not tested.)`],["Uncle_Thermos_Chen"]);
})();

/* ===== global templates ===== */
TITLES.push(
 `The laowai farewell party: attendance {n:30-90}, farewell count {n:1-6}`,
 `Squat toilet at the factory: 'bring your own tissue' is the first rule of the Shenzhen supply chain`,
 `Baijiu supplier dinner: {n:3-9} rounds, {n:1-4} contracts, 0 memories`,
 `KTV at 23:00 on a Tuesday. 'Just one song.' It's 3 a.m. I sang {n:5-20}`,
 `Hotpot ordering: point and say 'this'. Result: a plate of something that I now love`,
 `Drinking hot water cures everything. (Tested: no. Believed: yes.)`,
 `OCT Loft hipsters vs. Coco Park nightlife vs. Shekou brunch: three Shenzhens, one metro`,
 `Dameisha beach traffic on a holiday. It's a parking lot with sea`,
 `Typhoon signal 8 = surprise holiday. Factory still calls 'to check on the order'`,
 `Shared power-bank stations saved my day {n:2-9} times this month`
);
COMMENTS.push(
 `Typhoon signal 8: the only unscheduled holiday you will ever love.`,`The shared power bank is a fire extinguisher for phones.`,`Hotpot: point, smile, accept fate.`,`KTV is a business meeting with microphones.`,`Real tip: the supplier dinner is where the quote changes.`,
 `Bring your own tissue. Always. The factory loo is a test of character.`,`Shekou is a bubble. A lovely, expensive bubble.`,`'I'm leaving in March.' (Sven, since 2019)`,`QR everywhere. I paid a beggar by face.`,`'It's only 20 minutes.' (Meituan, always.)`,
 `The metro map is a mood board.`,`Everything is under construction. Even the construction.`,`Real tip: ask the aunties. Aunties know.`,`Hotpot is a social contract.`,`It was a fishing village. It's still a fishing village. For the hotpot.`
);

/* ===== ads, ticker, BOTD ===== */
ADS.push(
 ["Shoebox Chen: we have it.","Obsolete chips. Any year. Don't ask how.","Ask Chen"],
 ["Auntie Scale & Co.","Counted by weight. ±3 pieces, ±1 prayer.","Weigh in"],
 ["The 5th-Floor Solution™","Design your whole product by Friday. 3,000 RMB. Which Friday: TBD.","Book"],
 ["Trolley Uncle Express","让一让. Because the crowd won't.","Move aside"],
 ["Tomorrow, Inc.","Delivery: 明天. Always tomorrow. Guaranteed (some day).","Order tomorrow"],
 ["Dehumidifier Pro Max","Your walls will still sweat. But with a soundtrack.","Dry me"],
 ["Farewell Party Kit","Banner, cake, speech. Reusable. See you next month.","Say goodbye (again)"],
 ["Meituan-Ready Soldering Iron","Arrives in 20 minutes. Flux not included. (Flux is included.)","Order at 2 a.m."]
);
TICKER.push(
 "HQB: pedestrian street 'almost finished' for 8th year; pedestrians continue to use the other street",
 "Shoebox Chen finds the 'last' chip from 2007. It's in a shoebox. He doesn't remember which",
 "Typhoon signal 8: expats declare surprise holiday; factory still 'checking on the order'",
 "Farewell party number 4 for Frank: 'this one is real' (committee votes no)",
 "New LED mask wave hits HQB; shoebox of fidget spinners files for retirement",
 "Auntie Scale counts a 5,000-reel at 4,970. Scale 'tired'. Reel 'fine'",
 "Driver Li asks if you're Russian. You are not. He says 'sure'",
 "Walls sweating for the 9th day; dehumidifier files for overtime"
);
BS5.push(
 "Bullshit of the Day: 'Sample? No problem, tomorrow.' (It was a different tomorrow.)",
 "Bullshit of the Day: 'It's only 1 hour from the metro.' (It was 2.5 hours from the metro.)",
 "Bullshit of the Day: 'We have it in stock.' (They have it in a cousin.)",
 "Bullshit of the Day: 'Every chip is original.' (Every chip is 'original'.)",
 "Bullshit of the Day: 'I'll be gone by March.' (Frank, since 2019.)",
 "Bullshit of the Day: 'It's basically a local market.' (It's basically a city with a floor plan.)",
 "Bullshit of the Day: 'The pedestrian street opens next month.' (The pedestrian street is a spiritual concept.)",
 "Bullshit of the Day: 'Boss, best price.' (It's a feeling. It's also a price.)"
);

/* ===== AMAs ===== */
Object.assign(SPECIAL,{
 "huaqiangbei.ama":{sub:"huaqiangbei",user:"Pedestrian_Street_HQB",title:`I am the pedestrian street under construction since a long time ago. AMA`,body:`I'm 'almost done'. I'm barricaded. I'm a great place for a trolley. Ask me anything. I'll answer when my barriers move.`,score:51000,comments:380,aw:"🚧🏆🧱",flair:"AMA",pinned:true,cm:[
  {u:"Dave_Since_2012",t:`When are you opening?`,k:[{u:"Pedestrian_Street_HQB",t:`Next month. (Every month.)`}]},
  {u:"Trolley_Uncle",t:`Can I pass?`,k:[{u:"Pedestrian_Street_HQB",t:`You always do. 让一让.`}]},
  {u:"Auntie_Scale",t:`Why the barrier?`,k:[{u:"Pedestrian_Street_HQB",t:`I'm being improved. Don't ask what for.`}]},
  {u:"Shoebox_Chen",t:`Do you have the old chip?`,k:[{u:"Pedestrian_Street_HQB",t:`I have a manhole. That's a start.`}]}]},
 "countedbyweight.ama":{sub:"countedbyweight",user:"Reel_of_0402",title:`I am a reel of 0402 resistors sold by weight. AMA`,body:`I hold 5,000 pieces, give or take 30 and a prayer. I'm very small. I'm very many. Ask me anything.`,score:46500,comments:310,aw:"⚖️🧵🏆",flair:"AMA",pinned:true,cm:[
  {u:"Auntie_Scale",t:`How many are you today?`,k:[{u:"Reel_of_0402",t:`5,000. (You said so.)`}]},
  {u:"Shoebox_Chen",t:`Are you obsolete?`,k:[{u:"Reel_of_0402",t:`I'm a 0402. I'm never obsolete. I'm just very small.`}]},
  {u:"golden_sample_gary",t:`Can I count you?`,k:[{u:"Reel_of_0402",t:`You can. I'd bring a snack.`}]},
  {u:"RedPen_QC_Zhang",t:`Is a 1% shortage acceptable?`,k:[{u:"Reel_of_0402",t:`It's on the invoice. It's on the scale. It's in my heart.`}]}]}
});
AMA_SPECIALS.push("huaqiangbei.ama","countedbyweight.ama");
