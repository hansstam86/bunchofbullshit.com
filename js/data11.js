/* bunchofbullshit — round 11: Shenzhen districts pack (18 insider jokes). UNHINGED but affectionate.
   Joke is on laowai, founders, hardware and city chaos — never on Chinese people. Real places = backdrop only. No politics, no real people/businesses. */

/* ===== characters ===== */
Object.assign(CHARS,{
 Minghua_Never_Sails:{bio:"A ship parked in Sea World, Shekou. Looks seaworthy. Has never sailed. Has a very good restaurant on deck and a very bad sense of direction (none).",cake:"1983-01-01",karma:[88000,41000],trophies:["🚢 Looks Seaworthy","⚓ Never Sails","🍽️ Deck Dinner"],lines:[`I am going nowhere. I'm very good at it.`,`Departure: tomorrow. Destination: here.`,`Yes, I float. No, I won't prove it.`,`The ferry leaves. I stay. We are not the same.`,`Please don't ask the captain. The captain is a hotel manager.`]},
 Cheese_Clara:{bio:"Runs the import-cheese shelf at a Shekou supermarket. Prices the Brie by the gram and the gram by feelings. A wedge of Gouda costs more than your last PCBA.",cake:"2019-11-11",karma:[34000,28000],trophies:["🧀 Priced By Mood","💶 More Than Your PCBA","🥖 Baguette Diplomat"],lines:[`This Gouda costs {n:90-400} RMB. It is worth it. (It is not.)`,`Cheese index is up. PCBA is flat. Draw your conclusions.`,`Please don't squeeze the Brie. It has feelings. They cost extra.`,`Yes, it's imported. By ferry. From a place with cows.`]},
 Airport_Adam:{bio:"Bao'an logistics lead. Every factory he knows is 'near the airport'. He has never been near the airport. He has an app that says '2 hours'.",cake:"2016-06-06",karma:[41000,19000],trophies:["✈️ Near The Airport","🛣️ Two Hours","🧭 App Says 40 Min"],lines:[`Near the airport. {n:1-3} hours.`,`Shajing, Fuyong, Songgang: all 'near the airport'. In the same way Mars is near Venus.`,`Don't worry, the SMT line is five minutes from the exit. (The exit is {n:30-90} minutes from here.)`,`The airport can see the factory. On a clear day. From a plane.`]},
 Factory_Ghost_Fong:{bio:"Bao'an SMT veteran. Haunts line 3 between 22:00 and 06:00. Has not seen the sun since the last reflow profile change. Very friendly. Very pale. Very good at feeders.",cake:"2011-10-31",karma:[57000,8000],trophies:["👻 Night Shift Legend","🔧 Feeder Whisperer","🌅 Last Saw The Sun In 2019"],lines:[`Line 3 never sleeps. Neither do I.`,`The sun? It's a rumour.`,`Feeder jammed. I know. I felt it from the canteen.`,`Shift change was six hours ago. I'm still here. It's fine.`]},
 Expo_Edwin:{bio:"Collects lanyards at the big expo centre. Owns {n:400-2000}. Walks 32,000 steps per visit. Buys nothing. Has a theory about hall 9.",cake:"2018-04-04",karma:[26000,33000],trophies:["🪪 Lanyard Hoarder","👟 32k Steps","🚫 Bought Nothing"],lines:[`Hall 11 to hall 12 is a 40-minute walk. Hall 12 to hall 11 is 70.`,`Did I buy anything? I bought a lanyard. Free. It was free.`,`I have a theory about hall 9: it's a corridor.`,`The water station is a spiritual experience.`]},
 Exit_F_of_47:{bio:"One of the 47 exits of a very large metro station. Exit F. Leads to a different mall each day, depending on the weather.",cake:"2020-12-28",karma:[43000,27000],trophies:["🚪 Exit F","🏬 It's A Mall","🧭 Not Yours"],lines:[`I'm not the exit you wanted. I'm the exit you got.`,`Exit G is next to me. Walk {n:8-22} min to reach it.`,`You came for the office. I give you a mall. Enjoy.`,`Don't look for the sign. The sign is also looking.`]},
 Barstool_Coco:{bio:"A bar stool at Coco Park. Has heard {n:8000-40000} versions of 'just one drink'. Has the world's best collection of 3 a.m. voice messages.",cake:"2017-07-07",karma:[62000,14000],trophies:["🍺 Just One","🪑 Heard It All","🌙 Till 04:00"],lines:[`'Just one drink.' (I counted {n:2-9} so far today.)`,`Your Didi will be surge-priced. I'm sorry. I've been sorry for years.`,`You said 09:00 meeting. I said 'sure'.`,`I'm a stool. I can't judge. I have a lot of notes.`]},
 Dafen_Dai:{bio:"Dafen oil-painting village. Paints {n:30-80} Van Goghs a day. Sometimes the ear is different. Never the same different.",cake:"2005-05-05",karma:[71000,16000],trophies:["🎨 1000 Van Goghs","👂 Slightly Different Ear","🖌️ Sunflowers x40"],lines:[`100% accurate. The ear is a signature.`,`Your logo in oil? Yes. By Thursday. The ear is extra.`,`We copy the master. The ear is how the master knows it's us.`,`Starry Night, 60x80, three days. Make it five if you want the swirls to sulk.`]},
 Tailor_Tam:{bio:"Luohu Commercial City tailor. Measures you in 90 seconds, delivers your suit in 2 days, and has a better lead time than every supplier you've ever had.",cake:"2009-09-19",karma:[48000,21000],trophies:["🧵 Suit In 2 Days","📏 90 Second Measure","🤵 Better Lead Time Than You"],lines:[`Suit: Thursday. Not 'tomorrow'. THURSDAY.`,`Your supplier says 8 weeks. I say 2 days. Who's wrong? Your supplier.`,`Stand straight. Don't breathe. Don't change your mind.`,`I can do it in 2 days. I can do your PCBA in 2 years. (Joke.)`]},
 North_Nora:{bio:"Arrives at Shenzhen North 40 minutes early. Still misses the train. The walk is 3 km. The escalator is a rumour. The gate is a state of mind.",cake:"2015-08-15",karma:[37000,24000],trophies:["🚄 40 Min Early","🏃 3 km Gate Walk","🧳 Missed It Anyway"],lines:[`I'm 40 minutes early. I'm also late.`,`Gate 7? Gate 7 is on a different level of reality.`,`Don't take the 'wrong side' escalator. Take it twice.`,`The train is 4 minutes away. The platform is 14 minutes away.`]},
 Handshake_Hui:{bio:"Lives on the 6th floor of a handshake building. Passes the soldering iron to the neighbour across the gap, daily. 'This urban village will be a mall next month.' Says it every month.",cake:"2013-03-13",karma:[39000,18000],trophies:["🤝 Window Handoff","🏗️ Mall Next Month","🔌 Shared Power Strip"],lines:[`Can you pass the iron? Thanks. Mind the gap.`,`It'll be a mall next month. (Month: undefined.)`,`I know every neighbour by their elbow.`,`My 6th floor is also your 6th floor. Window is the corridor.`]},
 Eiffel_Ed:{bio:"A 108 m Eiffel Tower at the Window of the World. Has been to Paris once (in spirit). 'Visited Egypt, Paris and the Taj Mahal before lunch.' Still no samples.",cake:"1994-10-01",karma:[56000,35000],trophies:["🗼 Smaller Than The Real One","🌍 Seven Wonders By Lunch","📸 Selfie Tax"],lines:[`Egypt before lunch. Paris after. Taj Mahal by tea.`,`I'm 108 metres. I'm confident.`,`The samples are in Paris. Which Paris? ...Yes.`,`No, I don't have a Seine. I have a pond. It is a very good pond.`]},
 Badge_Swap_Bo:{bio:"Takes Line 1 to Science Park at 09:00. Exits with a stranger's badge, a stranger's umbrella and once a stranger's lunch. Has {n:3-12} badges. None are his.",cake:"2018-09-09",karma:[35000,37000],trophies:["🪪 Wrong Badge","☂️ Wrong Umbrella","🥡 Wrong Lunch"],lines:[`I'm not Bo. I'm Chen Wei today. Probably.`,`Line 1 at 09:00 is physics. I'm a particle.`,`Whose badge is this? ...Now it's mine.`,`I got the bag with the sandwich. I am happy.`]},
 Selfie_Stick_Sam:{bio:"One of 10,000 joggers at Shenzhen Bay Park filming Hong Kong across the water. Runs 5 m, films 5 minutes.",cake:"2021-06-30",karma:[18000,52000],trophies:["📱 Filming Hong Kong","🏃 Ran 5 Metres","🌇 Golden Hour x300"],lines:[`Look! Across the bay! (You can see it. I'm filming it.)`,`Golden hour for another 40 min. I'm busy.`,`It's far. It's also very close. I'm confused and happy.`,`Wait, I'm running. Let me stop and film that.`]},
 Scanner_Sue:{bio:"Metro security scanner operator. X-rays 4 reels of resistors, a dev board and a rice cooker every morning. Nobody cares. The egg, though. The egg is different.",cake:"2014-04-14",karma:[60000,9000],trophies:["🔍 Nobody Cares","🥚 The Egg Incident","🧳 Bag. Scan. Next."],lines:[`Bag. Scan. Next.`,`Dev board? Normal. Reel tower? Normal. Raccoon? ...Okay.`,`Egg?! (In an x-ray bag.) Egg.`,`Don't worry about the soldering iron. Do worry about the durian.`]},
 Ferry_Fiona:{bio:"Takes the Shekou ferry to Hong Kong airport, skips the border queue completely, and will tell you about it. Smug but lovely.",cake:"2019-03-30",karma:[29000,31000],trophies:["⛴️ Skipped The Queue","🛫 Airport By Sea","😏 Smug (Lovely)"],lines:[`I skipped the border. Did I mention?`,`The ferry is a hotel lobby with waves.`,`I check in at the pier. You check in at the border. We are not the same.`,`Ferry. Boarding pass. Instant noodles. Duty-free by sea.`]}
});

/* ===== new communities ===== */
sub("shekoububble","🫧","#ff9f1c","Shekou 蛇口. A bubble with sea views, brunch, and a strict policy of not crossing Nanhai Avenue. If you cross, you must declare it. At the stamp desk. (Imaginary.)",
 ["No cross-border (Nanhai Ave) shaming. Declare crossings in the flair.","Brunch is a human right.","Real shop names are removed by the raccoons.","Futian is 'the mainland'. This is a joke. Mostly."],
 ["Bubble","Crossing","Brunch","Passport stamp","Ferry"],
 [`I crossed Nanhai Avenue. Passport stamped. Mood: {n:2-9} out of 10. Futian has a lot of people`,
  `Day {n:200-1800} since I last left the bubble. Everything is within 400 m. Including the cheese`,
  `Expat in the Shekou bubble calls Futian 'the mainland'. Futian is 14 stops away. He has not been`,
  `The farmer's market in Shekou has 'imported' kale. The kale arrived by ferry. The ferry has feelings`,
  `Relocation story: moved to China, never left a {n:300-900} m radius around Sea World`,
  `Bubble rules: 1) brunch. 2) ferry. 3) tell nobody the street names of Longgang`,
  `I took the metro to Futian. At the station they gave me a form. I'm not a tourist. I'm not a local. I'm a Shekou`,
  `Shekou resident: 'I'm basically in Shenzhen.' Everyone else: 'Which part?' Shekou: '...the nice part.'`,
  `Passport control desk at Nanhai Ave: please declare soy lattes, sunsets, and a feeling of superiority`,
  `Ferry to HK airport: skipped the border queue and saw nothing of Luohu. Smugness level: {n:7-10}`,
  `Everyone in the bubble says 'I might leave in March'. It's been {n:3-9} Marches`,
  `My local supplier is 'near Sea World'. Which means 'a taxi, a bus, a different taxi'`],
 [`The Shekou bubble is real and it is beautiful. It has IPA, brunch, a sea breeze and expats who've lived within 600 m of the same lamppost for {n:3-9} years.\n\nNobody has crossed Nanhai Avenue. If you do, you must show your passport. (Imaginary. Mostly.)`,
  `There are people in Shekou who call Futian 'the mainland'. Futian is a district in the same city. They also call Longgang 'the other side'. They also call Dongguan 'a rumour'.\n\nReal tip: the factories are NOT in the bubble. You must leave it. Bring your passport. Bring a friend. Bring a sandwich.`,
  `FERRY TO HK AIRPORT SKIPPING THE BORDER. I am not a smug person. I am not. I just go through the sea, check in at the pier, and arrive at the airport like a boat-owning duke.\n\nMeanwhile, the border queue grows a beard.`],
 [`I haven't crossed Nanhai in {n:2-9} years. I'm fine. (Please hug me.)`,`'The mainland' is 14 stops away. I've seen it on a map.`,`Brunch is at 11. Lunch is 'brunch part two'.`,`The ferry is the best commute in the world.`,`Futian has a lot of cars. I have a bike with a basket.`,`I crossed once. The border guard of Nanhai (me, to myself) stamped my hand.`,`I'm basically a local. I've been here since last Thursday.`,`Real tip: the real factory trips start at 07:30. The bubble wakes at 11. Plan accordingly.`,`The cheese is expensive but the sunset is free.`,`Passport stamp: 'Futian, 3 hrs, survived'.`,`The bubble is a lifestyle, not a district.`,`I don't need Longgang. Longgang needs me. (Longgang does not know me.)`],
 {chars:["Sven_of_Shekou","Ferry_Fiona","Cheese_Clara"],showSpecial:true});

sub("minghuaship","🚢","#118ab2","The Minghua ship, parked in Sea World. Looks seaworthy. Will never sail. Restaurants, a view, and a deep sense of arrival without departure. (A ship. It is a ship. It is parked. It is happy.)",
 ["Be kind to the ship.","Do not ask when it sails. Ask what's for lunch on deck.","No politics, no 'it's a hotel really'.","The ship is a user. It will answer."],
 ["Ship","Deck","Departure","Lunch","Docking"],
 [`The ship has been 'about to leave' since before I arrived. It's the most punctual thing in Shekou`,
  `Booked a lunch on the deck. It rocked. I think. (It didn't. I wanted it to.)`,
  `Tour guide: 'This ship will sail when conditions are right.' Conditions: unspecified`,
  `Looks seaworthy. Smells seaworthy. Is 100% a restaurant`,
  `Day {n:3000-9000} of 'the Minghua is going to be repainted'. The repaint happened. It's the same colour`,
  `A seagull sat on the Minghua. The seagull was also not going anywhere`,
  `My supplier's lead time is the Minghua's departure date: 'soon'`,
  `The ship has a cabin I want for Builders Week. Moored. Wifi. No departure. Perfect`,
  `Stood on deck at sunset. Thought about my pricing. Realised I'm also parked`,
  `The ferry passed the Minghua and said 'see you tomorrow'. The Minghua said 'I'll be here'`],
 [`The Minghua is the platonic ideal of a project that is 100% 'ready' and has zero 'shipped'. It's all there: hull, deck, lights, restaurant, menu in four languages. It just doesn't go.\n\nI've worked with {n:3-9} teams like that. They also had a good restaurant.`,
  `Everyone says the Minghua will never sail. I disagree. It sails every night, in my dreams, to a place with a better MOQ.\n\nIn the morning it's in Shekou again.`,
  `Tour of the Minghua: lobby (nice), bar (nicer), engine room (sealed with love), bridge (there is a bridge, it's a photo spot).\n\nThe captain is a very nice hotel manager.`],
 [`It looks seaworthy. That's enough. (It's enough.)`,`The best dumplings I've had on a ship that won't move.`,`Lead time: 'when conditions are right'. See also: my supplier.`,`The ship is not stuck. The ship is committed.`,`Sea World = the ship, the cheese, and the feeling that tomorrow is a good day.`,`I once saw it blink. That was a lighthouse. But still.`,`Respect the Minghua. It has seen things. Mostly brunch.`,`If I were a ship, I'd also stay.`,`The deck has a view of Hong Kong. The ship has a view of itself.`,`A ship that never sails is a ship that never sinks.`],
 {chars:["Minghua_Never_Sails","Ferry_Fiona","Sven_of_Shekou"],showSpecial:true});

sub("timeismoney","⏱️","#e63946","时间就是金钱,效率就是生命. 'Time is money, efficiency is life.' A famous 1979 business slogan on a Shekou sign. Boss Wang quotes it for everything — except his own lead time. (Historical business slogan only.)",
 ["Slogan appreciation only. No politics.","The rule: apply it to YOUR lead time first.","Boss Wang jokes are fond.","Time is money. This post cost you 14 seconds."],
 ["Slogan","Lead time","Efficiency","Boss Wang","Reality"],
 [`Boss Wang: 'Time is money, efficiency is life.' (Lead time: 'when it's ready'.)`,
  `Time is money, efficiency is life. My quote took {n:5-30} days. I'm now poor and dead`,
  `Boss Wang quoted the slogan at the meeting. He then took {n:3-9} tea breaks. Efficient tea`,
  `The sign says time is money. The supplier says 'next week'. Next week is a fantasy currency`,
  `Efficiency is life. My PO took {n:3-9} approvals. I am a ghost`,
  `Time is money. The 1979 sign was right. The 2026 factory invoices for the tea`,
  `Printed the slogan on the factory wall. Lead time went from {n:10-20} to {n:22-40} days. The wall is efficient`,
  `Boss Wang: 'Efficiency, efficiency!' *takes 40 minutes to pour tea*`,
  `Time is money. I am rich in meetings and poor in days`,
  `A slogan is a promise. A lead time is a vibe`],
 [`There's a famous old sign in Shekou: time is money, efficiency is life. It was about building fast. Boss Wang quotes it before every supplier call. After the call, the lead time doubles.\n\nI respect the slogan. I also respect that it did not mention tea.`,
  `The slogan applies to every part of the supply chain except the part where you wait. Real tip: ask for a Gantt chart, then ask for a Gantt chart of the Gantt chart.\n\nEfficiency is life. I'm still waiting for lunch.`,
  `Reading list: 1) the slogan. 2) your BOM. 3) the lead time column. 4) crying softly. 5) the slogan again.`],
 [`The sign is right. The factory is also right. They are right on different days.`,`I tried 'time is money' on a supplier. He gave me a discount in time.`,`The slogan is on the wall. The calendar is on the wall. They disagree.`,`Efficiency is life. I'm {n:10-90} days old.`,`Boss Wang stopped quoting it when I asked for the lead time.`,`Real tip: quote the slogan back when they quote the lead time.`,`Everything is efficient until you add a signature.`,`I printed the sign. It arrived on a different Tuesday.`,`Time is money. Tea is time. Tea is money. Boss Wang is rich.`,`I love this slogan. I just wish it had a delivery date.`],
 {chars:["Boss_Wang","Tomorrow_Tao"],showSpecial:true});

sub("cheeseindex","🧀","#f4a261","The Imported Cheese Index. 1 wedge of Shekou-import Gouda vs 1 finished PCBA. When cheese costs more than your board, we write about it. Live index CHZ/PCBA is in the header.",
 ["Report cheese prices in PCBA equivalents.","No real brand names. 'The big blue cheese' is fine.","The index is fictional but feels accurate.","Never mix CHZ and $BULL trades."],
 ["Cheese","Index","PCBA","Brie","Pricing"],
 [`Gouda wedge: ¥{n:90-400}. My PCBA: ¥{n:60-180}. The cheese is the bigger BOM line`,
  `CHZ/PCBA hit {n:2-9}.{n:1-9} today. Customer: 'why does the board cost less than the snack?'`,
  `Imported Brie: ¥{n:120-300}. Finished sensor board: ¥{n:40-120}. I eat the board. I mean the cheese`,
  `Cheese index panic: Brie up, board down. Analysts blame ferry fuel and feelings`,
  `Charcuterie platter in Shekou: ¥{n:300-900}. 0402 resistor reel: ¥{n:10-40}. I got the reel`,
  `Real tip: put the cheese cost in your BOM next time you present to the board. They'll understand`,
  `I switched my prototype from imported Gouda to local cheddar-ish. The yield did not change. The mood did`,
  `The cheese is not that good. It costs more than that. It's both`,
  `CHZ/PCBA = 1.0 at last: a hand-sized cheese for the price of a board. Equilibrium. Pour wine`,
  `Dividing the BOM by cheese: every product is {n:2-9} wedges. Please do not sell my product by the wedge`],
 [`The Imported Cheese Index (CHZ/PCBA) compares a standard wedge of imported Gouda with a standard 4-layer sensor PCBA. In Shekou the cheese often wins. This is not an error. This is a lifestyle.\n\nReal tip: when someone says 'the price is too high', ask 'compared to what? Brie?'`,
  `CHZ/PCBA hit 2.4 on Tuesday. Analysts say: ferry delays, a sudden Gouda craze, and a collective failure to buy local. The PCBA stayed flat. Stoic.`,
  `Cheese platter at PCBA prices: one wedge = one board. Two wedges = a panel. Three wedges = your bank manager's cough.`],
 [`The cheese is a Veblen good. The PCBA is a Giffen good. I am a poor good.`,`I swear the wedge is the BOM line that does the most work.`,`Imported cheese: tariff? Ferry? Feelings?`,`Cheese index above 3? Time to sell the board and buy the cheese.`,`I'd short the Brie. I'd long the PCBA. I'd eat the cheese.`,`Gouda is the chip shortage nobody warned me about.`,`The price is the price. The wedge is the wedge.`,`Real tip: always compare the cheese to your own hourly rate.`,`'It's imported' is the new 'it has a datasheet'.`,`I put a wedge in my BOM. The CFO asked why. I said 'platform risk'.`],
 {chars:["Cheese_Clara","Sven_of_Shekou"],showSpecial:true});

sub("baoanfactory","🏭","#6c757d","Bao'an 宝安: where your product actually gets made. Shajing, Fuyong, Songgang. Every factory is 'near the airport'. Most are 2 hours from the airport. Bring snacks and a power bank.",
 ["Every claim of 'near the airport' must include the travel time.","Night-shift stories welcome.","No real factory names.","Be nice to the ghosts of line 3."],
 ["Near airport","SMT","Night shift","Ghost","Traffic"],
 [`Factory is 'near the airport'. Airport is {n:1-3} hours away. Plane is closer than the factory`,
  `Shajing, Fuyong, Songgang: three words for 'bring a book'`,
  `Bao'an is where your product actually gets made. The sales office is in Futian. The tea is in both`,
  `Visited {n:3-9} factories today. All were 'near the airport'. We saw the airport once, from a bridge`,
  `Night shift on line 3: Fong waved from a reflow oven. It was the oven. It was Fong`,
  `The SMT hall is the only place where you can hear a feeder think`,
  `Your 'airport factory' is closer to Dongguan than to the airport. Both are far`,
  `Factory tour: 20 min tour, 3 h of traffic, 40 min of tea, 2 min of 'OK, deal'`,
  `New building next to the factory: a bigger factory. Next to that: a still bigger factory. The airport: a rumour`,
  `Hot take: Bao'an is the engine room of Shenzhen. The rest is the bridge and the bar`,
  `The factory says 'airport is close, cargo is fast'. The cargo is on the third floor`,
  `Ordered a taxi from the factory to the airport. Driver: 'To which airport?' Me: 'The one near the factory.'`],
 [`Every Bao'an factory describes its location as 'near the airport'. The airport is a big thing in the distance, like a rumour with wings. The commute is {n:1-3} hours. The tea is on arrival.\n\nReal tip: ask for the address in a map pin. Then ask for the pin in traffic.`,
  `Line 3 at 03:00. Fong is on the feeders. The reflow oven hums. The ghost of a missed deadline sips tea. A reel of 0402s arrives that has no label.\n\nThis is how your gadget is born. Be grateful. Bring snacks.`,
  `There are 3 kinds of 'near': near the airport (2 h), near the metro (1.5 h), near the old factory (the old factory is also 'near the airport').`],
 [`Near the airport, in the sense that planes fly over it at 11,000 m.`,`I was at Fuyong. I saw the airport. A plane saw me.`,`The 'airport' in the factory's name is a state of mind.`,`I love Bao'an. I love it from the safety of a taxi.`,`Real tip: sleep before. The way back is long and honest.`,`Songgang: where the tea is hot and the exits are numbered.`,`The line never stops. The ghosts take turns.`,`Real factory tip: visit on a weekday. The ghosts take weekends.`,`I carry two power banks and a deep sense of resignation.`,`'It's only 10 km.' ({n:3-8} hours later.)`],
 {chars:["Airport_Adam","Factory_Ghost_Fong","Boss_Wang"],showSpecial:true});

sub("expohall","🏟️","#8338ec","The giant expo centre in Bao'an. 18 halls, one visa-grade walk. Count your steps, collect your lanyards, buy nothing. Bring water. Bring shoes. Bring a second pair of shoes.",
 ["Post your step count.","Lanyards are currency.","Hall numbers are real. Distances are legends.","'Bought nothing' is a respected achievement."],
 ["Steps","Hall 9","Lanyard","Water","Visa"],
 [`Walked from hall 1 to hall 18. {n:28-34}k steps. Bought nothing. Acquired {n:8-60} lanyards`,
  `Hall 9 to hall 10 requires a visa. I had none. A nice man gave me a stamp`,
  `Expo Day 2: legs 0, lanyards {n:30-300}, tote bags {n:6-20}. I'm a moving billboard`,
  `The water station at hall 12 is a religious site`,
  `Is hall 6 inside hall 5? Hall 5 doesn't know`,
  `Saw {n:40-300} stalls selling the same {noun}. All with 'world premiere' on the sign`,
  `Pro tip: the lanyard with the red ribbon has a better coffee voucher. (There is no voucher.)`,
  `Hall 1 to hall 18: 3 km, 1 sunburn, 1 minor existential crisis`,
  `Tote-bag count: {n:5-30}. Brochures read: 0. Business cards received: {n:30-200}. Business cards sent: 'WeChat?'`,
  `The expo app says hall 7 is 4 minutes away. The expo app also said that about hall 14`],
 [`Shenzhen World: 18 halls, a corridor that curves like the end of a long project, and some of the best coffee between 11 and 11:12. The step counter says 32,000. The order book says 0.\n\nAchievement unlocked: 32k steps, bought nothing.`,
  `Expo rule: you will see everything on day 1 and nothing on day 2, because your legs have filed a ticket.\n\nBring: 2 pairs of shoes, a sense of humour, and a bag. The bag will be full by hall 4. Not of samples. Of other people's bags.`,
  `On the visa between hall 9 and hall 10: the officer asked 'purpose of visit?' I said 'to find hall 10'. He stamped me twice.`],
 [`32k steps and a lanyard. A fair trade.`,`Hall 9 is a corridor. Hall 10 is a corridor with a view.`,`Bring water, shoes, and a third lung.`,`The step counter is the only honest exhibitor.`,`I bought nothing and I'm proud.`,`Real tip: map the halls the day before. Then ignore the map.`,`Every exhibitor said 'premiere'. All were reruns.`,`The lanyard collection is my retirement plan.`,`My Fitbit sent me a medal. I sent it a complaint.`,`Real tip: only walk what you need. Sit when you can. Drink water.`],
 {chars:["Expo_Edwin","Trolley_Uncle"],showSpecial:true});

sub("exit47","🚇","#2a9d8f","The metro station with 47 exits. None are yours. 'Five minutes from the metro' means 'five minutes from one of the 47 exits, which one is up to fate'.",
 ["Report your exit letter+number.","'It's five minutes from the metro' is a lie with a map pin.","Exit F is a mall.","Do not trust exit signs. They trust each other."],
 ["Exit","Wrong exit","Mall","Five minutes","Escalator"],
 [`'It's 5 minutes from the metro.' Which exit? 'The correct one.' How many exits? '47.'`,
  `Took exit {n:2-47}. Ended up in a mall's basement. The mall has a different mall in it`,
  `Exit B1 leads to B2. B2 leads to a Starbucks. The Starbucks leads to 'the correct way'`,
  `Walked {n:12-35} minutes underground to get to a place that was 4 minutes from where I started`,
  `Exit F: a mall. Exit G: a different mall. Exit H: a field. Exit J: your meeting (closed)`,
  `The 47-exit station has a lost-and-found for people. It has a very good record`,
  `Google Maps said 'exit C'. The exit said 'C?'. The exit was a stairs. The stairs was a mall`,
  `My supplier said 'we're 5 minutes from the metro exit'. They didn't say whose metro`,
  `Hot tip: pick an exit at random. You'll end up somewhere just as correct`,
  `The escalator at exit E has been going up for {n:3-9} years. I'm still on it`],
 [`Imagine a place with 47 exits and a map that says 'you are here'. Where? 'Here.' Which exit? 'Yes.'\n\nThat's the experience of every laowai who has ever tried to find a supplier 'five minutes from the metro'. The five minutes begin on the right exit. The right exit is a rumour.`,
  `Exit roulette: close your eyes, pick a letter and a number, go up. You will be in a different universe. It might have a good dumpling place.\n\nTry it. (There's a tool at #/exit47.)`,
  `Real tip for meetings: send the exit number AND a photo of the exit. Also the colour of the escalator. Also what you'll see first. Also a prayer.`],
 [`I took exit D3 and ended up in D1. I don't know what D2 is. I fear it.`,`The 47 exits are 47 chances to be late.`,`Exit F is a mall. It's always a mall.`,`'Five minutes' is the time it takes to find the sign.`,`I measured it: the walk from the right exit is 4 min. The walk from the exit you pick is 40.`,`I now believe in fate. And in underground malls.`,`Real tip: when in doubt, take the exit with the best smell.`,`Exit signs are decorative, like most things.`,`The station is a city. I live there now.`,`Always screenshot your exit. It might not come back.`],
 {chars:["Exit_F_of_47","Driver_Li"],showSpecial:true});

sub("cocopark","🍻","#ff006e","Coco Park 福田. 'Just one drink.' It's 19:00. It is always 19:00. At 04:00 you'll be in a surge-priced Didi with a 09:00 supplier meeting. Play the #/cocopark story. Please hydrate.",
 ["Just one. (We believe you.)","Do not do first-article inspection hungover.","No real bar names. The stool is fictional and wise.","Be kind: someone is also in the Didi."],
 ["Just one","04:00","Didi","Meeting","Hangover"],
 [`'Just one drink at Coco Park.' It is {n:2-4}:{n:10-59} a.m. I am in a Didi. The Didi is {n:2-5}x surge`,
  `09:00 supplier meeting in {n:3-6} hours. Currently at a karaoke bar in a hat`,
  `Coco Park Hangover Index says the first-article inspection will fail. The inspector agrees`,
  `Who lost my {noun}? I had it at 19:30`,
  `Told the supplier I'd be there at 09:00. I'm saying hello at 09:{n:10-55}`,
  `Wrote 'will review' on {n:5-20} documents between 01:00 and 03:00. I do not remember`,
  `The bar stool has heard 'just one drink' {n:2-9} times today. The stool says 'sure'`,
  `Hot take: nobody has ever had just one drink at Coco Park. The statistics are very consistent`,
  `Survived a 09:00 meeting after 04:00. The supplier had a hangover too. We shook hands. It was the best deal ever`,
  `I know every lamppost between Coco Park and my hotel. I did not need to`,
  `Midnight ramen at Coco Park: 'only a bite'. Two bowls. A cat. A friend`,
  `The 22:00 'I'm going home' ending is a legend. Nobody has seen it. I have a rumour`],
 [`Coco Park rule: 'just one drink' is the lie that makes the evening happen. Every founder says it. Every supplier says it back. Every Didi driver knows.\n\nAt 04:00, the Didi is surge-priced, the 09:00 meeting is immovable, and you are on your phone wearing someone else's jacket.`,
  `For anyone with a 09:00 supplier meeting: take the 'went home at 22:00' ending. You won't. But think about it.\n\nThe Coco Park Hangover Index says the quality drops {n:20-60}% on mornings after.`,
  `QC tip, from experience: do NOT do first-article inspection hungover. You will pass a thing you shouldn't, and fail a thing you should. Both are the same thing, in a different light.`],
 [`Just one. (That was 4 drinks ago.)`,`The 09:00 meeting is a rumour I started.`,`I took the Didi. The Didi took my dignity. I tipped.`,`I haven't seen the 22:00 ending. I've heard it exists.`,`Real tip: schedule the supplier meeting at 14:00. Then still go to Coco Park. Wisely.`,`The bar stool and I have an understanding.`,`Hydrate. Eat. Don't sign anything.`,`'I'll be fine by morning.' (Famous last words.)`,`The best deals are done at 02:00. The worst deals are signed at 02:01.`,`I'm fine. I'm very fine. I'm so fine I'm reading a datasheet upside down.`],
 {chars:["Barstool_Coco","RedPen_QC_Zhang","Driver_Li"],showSpecial:true});

sub("dafenvillage","🎨","#e9c46a","Dafen oil-painting village 大芬. 1,000 Van Goghs a day. 'Our ID was trained in Dafen: 100% accurate copy, slightly different ear.' Toy: #/dafen — Dafen Your Logo.",
 ["Respect the painters. They are very good.","No real artist names except the dead, famous ones.","Report ear differences.","Logo requests go in the toy, not in the comments."],
 ["Ear","Sunflowers","Logo","Swirls","Commission"],
 [`Ordered my logo in oil from Dafen. It arrived. The ear is different. It's fine. We don't have an ear`,
  `Dafen: {n:600-1400} Van Goghs a day. Quality control: 'Does it have an ear? Yes. Which one? Don't ask.'`,
  `Our industrial design was trained in Dafen: 100% accurate copy, slightly different ear`,
  `Painting {n:4-40} sunflowers at once is a production line. The line has a 0.4% ear defect`,
  `Commissioned a portrait of my cat in the style of Starry Night. The cat is now a star. The cat approves`,
  `A very good Dafen painter will do your product render in oil by Thursday. The oil dries by 2031`,
  `The ear is how the master knows it was us`,
  `Real tip: if you want 100% identical, don't go to an artist. If you want a good painting, do`,
  `Dafen painter vs. generative AI: 40 Van Goghs vs 40,000 Van Goghs. The painter wins on swirl quality`,
  `Spotted: a Mona Lisa with a QR code. Mona is on WeChat. Mona is smiling`],
 [`Dafen is a village where a thousand painters copy the masters, and one copies the copy. The ear is how you know it's authentic. In a good way. In a very Dafen way.\n\nDo not ask for a refund on the ear. The ear is the art.`,
  `If your product renders look flat, take them to Dafen. They will paint you a hero image with swirls. The firmware will not run on it. The mood will.\n\nI'm told the sunflowers are still drying from 2019.`,
  `The AI-generated image of my product has seven fingers. The Dafen painting has five and a signature. I trust the one with the signature.`],
 [`Starry Night, but the stars are my BOM.`,`The ear is a feature, not a bug.`,`Dafen: where 'copy' is a craft and 'original' is a mood.`,`I wanted my logo in oil. I got a swirl with a hint of Monday.`,`Order 10, get 11. The eleventh has the right ear.`,`I frame my invoices in Dafen now.`,`I commissioned a bananas still life. It became a banana saga.`,`The brush strokes are deliberate. The ear is a statement.`,`A 60x80 in 3 days. My PCBA takes 3 weeks. Why.`,`The Dafen way: perfect copy, tiny signature, big heart.`],
 {chars:["Dafen_Dai","Auntie_Mei"],showSpecial:true});

sub("luohutailors","🤵","#6a4c93","Luohu Commercial City tailors. A suit in 2 days. Better lead time than your supplier, your cert body and your mould shop combined. Measured in 90 seconds. Chart: #/tailor.",
 ["Compare lead times to the tailor.","Suits only. Do not ask about the PCBA.","The tailor is always right. About the lead time.","No real shop names."],
 ["Suit","Lead time","Fabric","Measure","Fit"],
 [`Suit: 2 days. PCBA: 6 weeks. Mould: 8 weeks. Certification: 12 weeks. The tailor is my best supplier`,
  `Tailor Tam measured me in 90 seconds. My supplier needed 90 days to measure my requirement`,
  `I ordered a suit on Monday. It was ready on Wednesday. I'm still waiting for my Gerber review`,
  `The tailor asked: 'Colour? Fabric? Collar?' My supplier asked: 'What do you want?'`,
  `Luohu tailor: 'Come back at 4.' I came back at 4. The suit was ready. I fell over`,
  `You can get a suit in 2 days. You can't get a prototype in 2 weeks. This is the way`,
  `The suit fits. The product doesn't. Both were made in Shenzhen`,
  `Every supplier should be forced to work at a tailor's for one week. Measure. Cut. Deliver`,
  `I told the tailor I'd be back in a week. He said 'No. 2 days. Then you pay.' I paid`,
  `Real tip: the tailor doesn't do 'sample, then production'. He does 'the suit'. Learn from him`],
 [`The suit is a product with a BOM of one fabric, one lining and some buttons. It has a tolerance of 'will fit'. It ships in 2 days, and it fits. Nobody asked for a DFM review.\n\nIt makes you think about every 6-week quote you've ever received.`,
  `Lead time comparison, Shenzhen edition: tailor 2 days, 3D print 2 days, PCBA 5 weeks, injection mould 7 weeks, certification 12 weeks, 'the supplier's friend who will do it' ∞.\n\nThe tailor wins. The tailor always wins.`,
  `If your supplier ever says 'our lead time is the industry standard', take them to a tailor and say 'this is the industry standard.'`],
 [`The tailor has Kanban and doesn't know it.`,`2 days. 2 DAYS.`,`Tailor Tam is the only one who stuck to a deadline.`,`Real tip: ask your supplier to make a suit first.`,`I wore the suit to a supplier call. They quoted me 6 weeks. I wore the suit back.`,`Measure twice, cut once, deliver Thursday.`,`If only a mould could be tailored.`,`I trust a man with a tape measure more than any Gantt chart.`,`Fit: perfect. Lead time: perfect. My project: not a suit.`,`The tailor's 'no' is a gift. The supplier's 'yes' is a loan.`],
 {chars:["Tailor_Tam","Tomorrow_Tao"],showSpecial:true});

sub("sznorth","🚄","#ef476f","Shenzhen North station. Arrive 40 minutes early, still miss the train: the walk is 3 km, the gate is on another level, the escalator is a myth. Arcade: Shenzhen North Sprint.",
 ["Report your walking distance.","Never trust 'the platform is right here'.","The wrong side of the gate is the right side of a different gate.","Do not run. (Run.)"],
 ["Gate","Escalator","Early","Missed it","Wrong side"],
 [`Arrived 40 min early. Missed the train by 90 seconds. The walk from gate to platform is a marathon with a lanyard`,
  `The 'wrong side' trap: you pass the gate, you're on the other side of the same platform, in a different city`,
  `Security line: {n:3-14} min. Ticket gate: {n:2-9} min. Escalator: {n:4-12} min. Train: left`,
  `Station layout: a spiral, a maze and a promise`,
  `Sprinted {n:600-2400} m with a suitcase, a laptop and a sandwich. Train doors closed. The train smiled`,
  `The announcement says 'Platform 12'. The sign says 'Platform 12 → ←'. I'm in the middle`,
  `Lost my ticket. Found it in my phone. It was in my other phone`,
  `The 3 km walk from entrance to gate is a very good place to think about your life choices`,
  `A man missed the train on purpose to see the station. He has no regrets. He has blisters`,
  `Shenzhen North Sprint: my high score is {n:300-1800}. My real score is 'next train'`,
  `Real tip: arrive 40 minutes early. Then run anyway`,
  `Every train station is a lesson in lead time. This one is a master class`],
 [`The thing about Shenzhen North is that it is a lovely, enormous, efficient station, and the distance from the entrance to your platform is a fact about the universe, not about the building.\n\nArrive 40 minutes early. You will arrive on the platform at 39 minutes. The train left at 38.`,
  `Trick: the 'wrong side' escalator actually takes you to the right side of the wrong gate. The right gate is behind a pillar. The pillar is behind a nice woman with a map.\n\nShe is wrong. She is lovely.`,
  `Shenzhen North Sprint is not just a game. It's a training exercise. You are the intern. The station is the supplier. The train is the PO.`],
 [`I heard a rumour that there's an escalator that actually works. I never found it.`,`Gate 7 is in the same city as gate 8. Barely.`,`40 minutes early. 41 minutes lost.`,`I ran. The train waited. Out of respect.`,`Wrong side, right escalator, weird feeling.`,`Real tip: take the stairs. The stairs have a short temper but a straight path.`,`The security guy was nicer than my supplier.`,`The platform is a rumour. The train is a plan.`,`I walked 3 km. I'm now fit enough to launch a product.`,`Take your ticket, your bag and your dignity. At least two of them will make it.`],
 {chars:["North_Nora","Trolley_Uncle","Scanner_Sue"],showSpecial:true});

sub("urbanvillage","🤝","#118ab2","城中村 urban villages and their 握手楼 handshake buildings, so close you can hand your neighbour a soldering iron through the window. 'This one will be a mall next month.' Mall countdown: #/urbanvillage.",
 ["Pass things politely.","The building will be a mall 'next month'. Next month is a state of mind.","Respect the neighbours. They respect your iron.","No real addresses."],
 ["Handshake","Window","Soldering iron","Mall","Neighbour"],
 [`Passed my neighbour a soldering iron through the window. It was hot. He was ready`,
  `This urban village will be a mall next month. (Reported {n:6-90} months in a row.)`,
  `The buildings are so close the handshake is the commute`,
  `I know every neighbour by their elbow, their wok and their Wi-Fi password`,
  `Handshake building rules: 1) don't lean. 2) don't drop. 3) say sorry for the spring roll`,
  `The corridor is a street. The street is a corridor. The window is a door`,
  `The rent is low, the wifi is shared, the soldering iron is rotating`,
  `Prototype lab on the 6th floor, 3D printer on the 5th, my desk on a nice windowsill`,
  `Meituan rider delivered an oscilloscope probe to my 7th-floor window by pole. Pole: 4 m. Rider: legend`,
  `Construction notice: 'Mall opens next month.' Has said that since 2019`,
  `Passed a bowl of dumplings across. Got a USB cable back. Fair`,
  `A lamp post is {n:30-80} cm from my window. I know its life story`],
 [`In a 握手楼 handshake building, the gap between buildings is so narrow you can shake hands with the neighbour. Hardware makers love it: the 3D-print guy is across the window, the PCB guy is next door, and the mall will arrive next month.\n\nThe mall has been arriving since 2018.`,
  `Typical day: wake up to a drill. Order a part. Neighbour passes it. Solder. Pass the iron. Lunch is on a rope.\n\nYes, there are rules. They are written in sauce.`,
  `Real tip: if a landlord says the building is 'about to be redeveloped', plan for a 3-month window. It might be 3 years. It might be tomorrow. Back up your data, not your hopes.`],
 [`Mall next month. I've said it with the straightest face for years.`,`The gap is 80 cm. The handshake is a negotiation.`,`The iron has more neighbours than I do.`,`My neighbour is my QA department.`,`I shake hands with a different person every morning. All through the window.`,`The mall arrives when the dumplings run out.`,`Cool: the building is a city. Not cool: the cables.`,`Window = tool library.`,`The rent is low because the ceiling is high. In theory.`,`I love my handshake building. I would also like to open my window more than 4 cm.`],
 {chars:["Handshake_Hui","Rider_Bao","Mould_Mia"],showSpecial:true});

sub("windowoftheworld","🗼","#06d6a0","Window of the World 世界之窗. Visited Paris, Egypt and the Taj Mahal before lunch. Still no samples. Gallery: #/windowoftheworld.",
 ["Post your 'I visited' photos. Captions only.","No politics, no real monuments' feelings.","The Eiffel Tower is 108 m and confident.","Lunch is not included in the tour."],
 ["Paris","Egypt","Taj Mahal","Selfie","Lunch"],
 [`Visited Paris, Egypt and the Taj Mahal before lunch. Still no samples. The samples were in Paris, which was in a theme park`,
  `The Eiffel is 108 m. It is confident. It has a gift shop`,
  `Pyramid at 9, canal at 11, Alps at 12. I was late for the supplier at 15. He was at a different theme park`,
  `I stood at the Taj Mahal and thought about lead times`,
  `Took a boat on the Nile. It was a pond. It was a very good pond`,
  `The 'Grand Canyon' at the Window of the World has a gift shop. I bought a magnet. The magnet is real`,
  `Tour group of {n:30-80} laowai trying to find the exit. We found the Alps`,
  `Rented a costume. Wore it to a supplier meeting. They didn't blink`,
  `Colosseum lunch: dumplings. Verdict: a very good Colosseum`,
  `The Window of the World is the only place where you can be late for a meeting in 7 continents at once`],
 [`If you want to visit the world's wonders in one afternoon without a visa, this is your place. You'll see the Eiffel Tower, a miniature Pyramid, a canal and a gift shop. Your samples will still be delayed.\n\nI took 300 photos. They all have a mild sense of wonder and a faint smell of hotpot.`,
  `At 11:00 I was in Paris. At 12:00 I was in Egypt. At 12:40 I was in the Alps. At 14:00 I realised I'd skipped lunch. At 14:01 I ate a pretzel in the shape of the Taj Mahal.\n\nThe samples are still in transit.`,
  `Hot take: the Window of the World is a great metaphor for a prototype: it looks like the real thing, it's at 1/3 scale, and everyone loves the photos.`],
 [`The best sunset in Egypt is at 18:00 in Shenzhen.`,`I did the pyramids in 7 minutes.`,`The Taj Mahal is a fountain. I'm in love with the fountain.`,`The Alps are heated.`,`Paris is 108 m tall and has a ticket office.`,`Every continent was beautiful. Every sample was delayed.`,`Real tip: the Nile has the best noodles.`,`I was in 4 countries and I still couldn't find the toilet.`,`I'm a seasoned traveller. I've been to 'a lot of places' in a day.`,`The gift shop sells a mini replica of the thing you're standing next to. Meta.`],
 {chars:["Eiffel_Ed","Expo_Edwin"],showSpecial:true});

sub("line1crush","🚇","#ffb703","Science Park, Line 1, 09:00. A crush so dense you exit with someone else's badge. r/line1crush. Random event: the badge swap.",
 ["Check the badge when you exit.","No swapped umbrellas.","Sandwiches are fair game. (They are not.)","Wrong badge = wrong day = different personality."],
 ["Badge","Crush","09:00","Umbrella","Lunch"],
 [`Exited Line 1 at Science Park with a badge that said 'CHEN WEI, R&D 3'. I am not Chen Wei. I am now Chen Wei`,
  `Line 1 at 09:00 is not a commute. It's a rite of passage`,
  `Had my bag and a strangers' lunch. The lunch was better. I'm not returning it`,
  `Found someone else's umbrella in my backpack. It's a very nice umbrella. I'm now someone else`,
  `Squished so tightly I read a stranger's phone. It was a DFM review. I agreed with it`,
  `My feet haven't touched the floor since Hi-Tech Park`,
  `Pro tip: if you wear a lanyard, it ends up on someone else. Tie it to yourself with a knot`,
  `Line 1 doesn't have a door. It has a feeling`,
  `Today I exited as a stranger. The security guard didn't notice. I now have access to R&D 3`,
  `Metro at 09:00: your elbow is not yours. Your opinions are somebody else's`],
 [`Every morning at Science Park the doors open and 400 people exit as 400 other people. Badges, lanyards, umbrellas, sandwiches. There's a swap economy. You come in as yourself and leave as a colleague's Tuesday.\n\nIf you find a badge that says 'Wang, QA', please return it. Or don't. QA needs a rest.`,
  `The 'badge swap' event is real. It happens site-wide when least expected. If your name changes for 30 seconds on this website, you've been on Line 1.`,
  `Official tips: 1) hold your lanyard. 2) hold your breath. 3) hold the door (you can't). 4) hold your lunch above your head.`],
 [`I'm not me. I'm 'Chen Wei, R&D 3'. It's great.`,`The lunch was a noodle thing. I ate it. I'm sorry, Wei.`,`Line 1 at 9:00 is the only place where privacy means 'my elbow'.`,`I have a collection of {n:4-12} badges. I use one per day.`,`Check your pockets: you might have a sandwich.`,`We should make badges that bite back.`,`I keep a spare lanyard for the swap.`,`Real tip: choose a colourful umbrella. It will come back.`,`Science Park: where we all exit as everyone else.`,`I'm a particle in a very stressed fluid.`],
 {chars:["Badge_Swap_Bo","Trolley_Uncle"],showSpecial:true});

sub("szbaypark","🏃","#0096c7","Shenzhen Bay Park 深圳湾公园. 10,000 joggers filming Hong Kong on selfie sticks. Everyone is running. Everyone is filming. Nobody is running.",
 ["Film responsibly.","Hong Kong is across the water. Yes, we can see it.","Golden hour is 40 minutes long and 4 hours of content.","No drones. (Yes drones.)"],
 ["Jogger","Selfie stick","Hong Kong","Golden hour","Bay"],
 [`Ran {n:1-3} km. Filmed {n:15-60} minutes. Posted {n:2-9} stories. Tomorrow I'll run again`,
  `10,000 joggers, 10,000 selfie sticks, 1 Hong Kong across the water. Hong Kong is aware`,
  `Golden hour is a 40-min unscheduled meeting with 800 people`,
  `Sunset at the bay: everyone stops. Everyone films. Everyone says 'wow' in {n:3-9} languages`,
  `I'm a founder. I came to think. I filmed the sunset instead. The ideas came later`,
  `Hong Kong looks very close. It's also very far. It's a metaphor for my shipping date`,
  `A jogger stopped, filmed, ran 5 m, stopped, filmed. His lap time is a rumour`,
  `Real tip: the best view of Hong Kong is not through your phone. It's slightly better through your phone`,
  `The bay has a great coffee stand with a very long queue. I stood in the queue. I also stood in the sunset`,
  `Spotted: a man running with a selfie stick on a selfie stick`],
 [`Shenzhen Bay Park: a place where you can run along the water, look at Hong Kong, and film everything. The ratio of running to filming is about 1:200. Nobody minds.\n\nI came with a problem. I left with 400 photos of a sunset. The problem remained. The photos are great.`,
  `At golden hour, 10,000 people raise their phones at the same time, like a very polite concert for the horizon.\n\nIt's beautiful. It's also a lot of battery drain. Bring a power bank.`,
  `A founder's guide to the bay: 1) run. 2) think. 3) film. 4) post. 5) forget the problem. 6) remember at 3 a.m.`],
 [`I filmed Hong Kong. Hong Kong filmed me back.`,`Golden hour: the most productive meeting I never took.`,`The bay is not for running. It's for contemplating running.`,`Real tip: go at 7 a.m. before the stories start.`,`The selfie stick has a lanyard, a ring light and a name.`,`My steps: 4,000. My photos: 4,000.`,`The sunset has a lot of fans.`,`Hong Kong looks like a very good idea at this distance.`,`There's a bench. It has a queue.`,`I love this bay. It loves my battery less.`],
 {chars:["Selfie_Stick_Sam","Ferry_Fiona"],showSpecial:true});

sub("metroscanner","🔍","#264653","The metro security scanner. X-rays 4 reels, a dev board and a thermos every morning. Nobody cares. Except for the egg. Toy: #/scanner.",
 ["Bag. Scan. Next.","No explosive jokes. The egg is not explosive. It's an egg.","Report what your bag contained.","The guard is professional. The guard is also tired."],
 ["Bag","Scan","Egg","Reels","Dev board"],
 [`The scanner saw 4 reels, a dev board, a thermos and a ferret. Nobody cared. The ferret did`,
  `My bag: a soldering iron, {n:3-9} Arduinos, a 3D-printed hand and a lunch box. 'Next.'`,
  `The scanner operator looks at me, then at the x-ray, then at me. 'Hardware person?' Yes. 'Next.'`,
  `I carried an egg through the scanner. The guard said '蛋?' The whole line stopped. Nobody breathed`,
  `Reels of resistors on the x-ray look like a spaceship. The guard waved it through`,
  `Real tip: the scanner doesn't care about electronics. It cares about liquids and eggs`,
  `The dev board is a scanner's best friend: it looks like a city`,
  `I got scanned {n:3-9} times today. I'm very clean now`,
  `Observed: man with a 40 cm battery pack wearing a hoodie that says 'IT'S FINE'`,
  `Scanner Sue's rule: 'bag, scan, next.' Not 'bag, scan, why'`],
 [`Every day {n:10000-40000} bags pass through the scanner. In one of them there is always a reel tower and a fan of cables. Nobody cares.\n\nThen, once, there was an egg. The guard froze. The queue froze. A pigeon froze. The egg was fine.`,
  `A guide to scanner behaviour: 1) laptop out. 2) bag in. 3) walk. 4) don't look at the guard. 5) look at the guard. 6) say 'hello'. 7) she says 'next'.`,
  `The scanner is the most honest part of the metro: it shows you what you carry. Reels. Dev board. Thermos. A banana. Sorry, a very specific banana.`],
 [`Bag. Scan. Next.`,`I like how unimpressed she is by my entire product line.`,`The egg incident taught me respect.`,`Real tip: if it's a surprise, it's an egg.`,`4 reels, 1 board, 1 iron: Tuesday.`,`She looked at my dev board and said 'Normal.' I felt seen.`,`I put a thermos on the belt. The thermos looked back.`,`The raccoon passed with a special pass.`,`I'm rarely stopped. I'm always checked.`,`Respect the scanner. It sees all.`],
 {chars:["Scanner_Sue","Auntie_Mei"],showSpecial:true});

/* ===== sprinkles into existing subs ===== */
(function(){
 const addC=(id,ids)=>{const s=SUBS[id];if(!s)return;s.chars=(s.chars||[]).concat(ids.filter(x=>!(s.chars||[]).includes(x)))};
 const add=(id,t,c,ch)=>{const s=SUBS[id];if(!s)return;s.titles.push(...(t||[]));s.comments.push(...(c||[]));if(ch)addC(id,ch)};
 if(CHARS.Boss_Wang&&CHARS.Boss_Wang.lines)CHARS.Boss_Wang.lines.push(`时间就是金钱,效率就是生命! (Lead time: when it's ready.)`,`Time is money. Tea is time. Sit.`,`Efficiency! Efficiency! ...Tea?`);
 add("bosswang",[`Boss Wang quotes 'time is money, efficiency is life' at the start of every call. He ends every call with 'tomorrow'`,`Boss Wang's new slogan: 'efficiency is life; lunch is longer'`],[`Boss Wang's lead time is a moving target. The slogan is a moving banner.`],["Tomorrow_Tao"]);
 add("huaqiangbei",[`Shopped at HQB at 10:00, Dafen at 13:00, Luohu tailor at 15:00. By 17:00 I had a gadget, a painting of the gadget and a suit for the demo`,`HQB stall guy: 'My factory is in Bao'an, near the airport.' It was 2 hours. It was lovely`],[`HQB is the front shop. Bao'an is the back room. Dafen is the portrait gallery.`],["Airport_Adam","Tailor_Tam"]);
 add("laowailife",[`Shekou Sven's guide: 'Never cross Nanhai. If you must, bring a sandwich'`,`I took Line 1 at 09:00. I'm not me. I'm 'Chen Wei, R&D 3'. It's fine. HR knows`,`The 'real Shenzhen' is 14 metro stops from Shekou. I've been to {n:2-9} of them`,`Went to the Window of the World for 'research'. Came back with a magnet and a tan`,`Dave: 'This station used to be a fishing pier.' (It was a different station.)`],[`The laowai life: metro, brunch, wrong exit, right dumpling.`,`Every laowai has a district. It's usually the one with the cheese.`],["Dave_Since_2012","Sven_of_Shekou"]);
 add("onlyonehourdrive",[`'Only 1 hour' to Songgang. In Songgang the factory is 'near the airport'. The airport is a mood`,`My Didi from Futian to Bao'an: 1 hr 40 min. My Didi back: 3 hrs 10 min. The surge was strong`],[`'Near the airport' is the new 'only 1 hour'.`],["Airport_Adam","Driver_Li"]);
 add("shenzhenspeedrun",[`Speedrun: Coco Park at 22:00, Didi at 04:00, factory at 09:00. Any%`,`Speedrun category: arrive at Shenzhen North, miss train, board next one. WR: 4 min`],[`Some speedrunners skip sleep. Some skip the exit.`],["Barstool_Coco","North_Nora"]);
 add("hongkongborder",[`Took the Shekou ferry. Skipped the border. Smug level: radiant`,`Waved at Hong Kong from the bay. Hong Kong waved at the selfie stick`],[`The ferry is the border's arch-rival. Politely.`],["Ferry_Fiona"]);
 add("visarun",[`Walked from hall 1 to hall 18 at the expo centre. It felt like a visa run with lanyards`],[`The expo has more checkpoints than the border. Fewer stamps.`],["Expo_Edwin"]);
 add("troublemaker",[`Meetup venue: Coco Park. Just one drink. (04:00 report to follow)`,`Troublemaker side quest: take a stranger to the Window of the World and make them guess the continent`],[`Troublemakers know all 47 exits.`],["Barstool_Coco","Exit_F_of_47"]);
 add("canteen1130",[`The canteen now serves a Shekou cheese platter at PCBA prices. The cheese is not local. The mood is`],[`Eat first. Then compare the cheese to your BOM.`],["Cheese_Clara"]);
 add("huinantian",[`Dafen paintings sweat during 回南天. The ear softens. Starry Night becomes Starry Soup`],[`Everything in March is a Dafen painting of itself.`],["Dafen_Dai"]);
 add("goldensample",[`Golden sample, but it's a suit from Luohu. Fits perfectly. Production fits... differently`],[`The tailor has a golden sample. It's called 'the suit'.`],["Tailor_Tam"]);
 add("samplesarrivedbroken",[`My sample was lost in Shenzhen North. It's still on a 3 km walk to platform 12`],[`Samples arrive faster than I do.`],["North_Nora"]);
 add("hqbcrazes",[`New craze: 'Window of the World' keychains, a mini Eiffel with a USB-C port`,`The selfie-stick craze came back, now with a drone attached`],[`Every craze lasts one season. The shoebox lasts forever.`],["Eiffel_Ed","Selfie_Stick_Sam"]);
 add("seg8thfloor",[`Theory: the 8th floor is an exit of a 47-exit metro station`],[`The 8th floor is connected to Exit F. Source: me, a minute ago.`],["Exit_F_of_47"]);
 add("mingtian",[`Tailor: 'Suit Thursday.' Everyone else: 'Tomorrow.' Both are right in different ways`],[`The tailor's tomorrow is a real tomorrow. A miracle.`],["Tailor_Tam"]);
})();

/* ===== global templates ===== */
TITLES.push(
 `Shekou, Futian, Bao'an: I don't know what district I'm in but I know the cheese price`,
 `Took the 47-exit metro station to a supplier 'five minutes from the metro'. Day 3`,
 `The ferry to Hong Kong airport skips the border queue. I now consider myself a duke`,
 `Time is money. Efficiency is life. Lead time is a rumour`,
 `Visited Paris, Egypt and the Taj Mahal before lunch. Still no samples`,
 `Suit in 2 days from Luohu. PCBA in 6 weeks. I would like to speak to the tailor's manager`,
 `Coco Park: 'just one drink.' Didi surge: {n:2-5}x. Supplier meeting: 09:00`,
 `Arrived at Shenzhen North 40 minutes early. Missed the train by 20 seconds. The walk is real`,
 `This urban village will be a mall next month (said {n:6-90} months ago)`,
 `Line 1 at 09:00. I exited with a stranger's badge, umbrella and lunch. The lunch was better`,
 `The scanner at the metro saw my 4 reels and a dev board and said 'next'. It would have stopped for an egg`,
 `The 'Dafen' version of our product render is 100% accurate. Slightly different ear`,
 `32k steps at the expo. Bought nothing. Acquired {n:10-80} lanyards`,
 `A ship that never sails, a sea that never stops, a lunch that never ends. Sea World`,
 `Factory 'near the airport': {n:1-3} hours. Airport: a rumour`,
 `Bao'an night shift: a reel of 0402s, a ghost named Fong, and the smell of flux and tea`,
 `Hong Kong across the bay: filmed {n:3-60} times today from {n:3-20} selfie sticks`,
 `Cheese index above PCBA again. The market is not rational. The market is Gouda`,
 `Handshake building: passed an oscilloscope probe through the window. Neighbour passed back a dumpling. Fair trade`,
 `Hot take: every district in Shenzhen is a different country with the same metro card`
);
COMMENTS.push(
 `The cheese is more expensive than the board. Sort your priorities.`,`Shekou is a bubble. Bao'an is the engine. Futian is the bar. Luohu is the tailor.`,`'Near the airport' is the new 'only 1 hour'.`,`I took the wrong exit and met the right person.`,`Time is money. The tea is also money.`,
 `The ear is a feature.`,`I love Shenzhen North. I love it like I love a long walk with a suitcase.`,`The ferry is the best commute.`,`The tailor has the best lead time in the city.`,`Coco Park: where good ideas go to lie down.`,
 `The scanner doesn't care. The egg does.`,`The expo is a corridor with a lanyard shop.`,`Everyone on Line 1 is someone else.`,`The mall is arriving next month.`,`Filming Hong Kong is the most Shenzhen thing you can do after eating hotpot.`,
 `Bag. Scan. Next.`,`Real tip: don't do first-article inspection hungover.`,`It's not a district. It's a mood.`,`The Minghua never sails. We should all be so confident.`,`Window of the World: 7 continents, 0 samples.`
);

/* ===== ads, ticker, BOTD ===== */
ADS.push(
 ["Luohu Tailor Express","Suit in 2 days, PCBA in 2 years. (Suit is serious.)","Get measured"],
 ["Shekou Bubble Realty","Everything within 400 m. Including the cheese. No Futian.","See the bubble"],
 ["The Minghua: Deck Dinner","Looks seaworthy. Never sails. The dumplings do.","Book a table (stationary)"],
 ["Exit F Realty","Mall with a metro station attached. Or the reverse. Come see.","Find me"],
 ["Dafen Your Logo™","100% accurate. Slightly different ear. Free swirl.","Paint it"],
 ["Near-The-Airport Logistics","Every factory is 40 min away. Real time: ask later.","Get a quote (in 2 h)"],
 ["Selfie-Stick of Hong Kong","Now with a ring light, a drone and a clip for your sandwich.","Film it"],
 ["Window of the World Shuttle","7 wonders, 1 afternoon, 0 samples.","Go before lunch"],
 ["Coco Park Hangover Kit","Hot water, electrolytes and an apology note for the supplier.","Pre-order"],
 ["Shenzhen North Sprint Insurance","If you miss it, we cover the walk. (Not the train.)","Run now"]
);
TICKER.push(
 "CHZ/PCBA index hits 2.4 as Brie outperforms the 4-layer sensor board; analysts cite 'ferry feelings'",
 "Minghua ship announces 'departure soon'; the ship has been announcing since before most users were born",
 "Shenzhen North: 40 minutes early still not enough, says a man with a suitcase and a sandwich",
 "Exit F to be renamed 'a different mall'; 46 other exits not consulted",
 "Boss Wang quotes 'time is money' at start of call; lead time doubles by end of call",
 "Coco Park: 'just one drink' recorded 6,412 times last night; 04:00 Didi surge at 3.1x",
 "Line 1 at 09:00: commuter exits with stranger's badge, umbrella and a better lunch",
 "Dafen painters announce 100% accurate copy of Mona Lisa; ear 'slightly different'",
 "Expo centre: man walks 32,000 steps, buys nothing, collects 61 lanyards, is happy",
 "Shenzhen Bay Park: 10,000 joggers film Hong Kong; Hong Kong files noise complaint (selfie sticks)",
 "Handshake building: soldering iron passed through window; neighbour says 'mind the gap'",
 "Scanner operator at metro: 'Bag. Scan. Next.' Then she sees the egg. Queue stops; pigeon faints",
 "Luohu tailor delivers suit in 2 days; supplier quotes 6 weeks for a button",
 "Window of the World: visitor completes 7 wonders before lunch; samples still missing",
 "Bao'an factory 'near the airport' now 1h 55m away; airport 'considering a move'"
);
BS5.push(
 "Bullshit of the Day: 'Just one drink at Coco Park.' (It was 04:00 and the Didi was 3x.)",
 "Bullshit of the Day: 'The factory is near the airport.' (The airport is a distant memory.)",
 "Bullshit of the Day: 'The metro exit is five minutes away.' (Which of the 47?)",
 "Bullshit of the Day: 'This urban village will be a mall next month.' (It said that last month.)",
 "Bullshit of the Day: 'Time is money.' (Boss Wang, with a 14-day lead time.)",
 "Bullshit of the Day: 'We're in Shenzhen.' (Said in Shekou, never having left it.)",
 "Bullshit of the Day: 'I'll make the train, I'm 40 minutes early.' (Shenzhen North.)",
 "Bullshit of the Day: 'This painting is 100% accurate.' (The ear is slightly different.)",
 "Bullshit of the Day: 'Cheese is cheaper than PCBA.' (Not in Shekou.)",
 "Bullshit of the Day: 'I'll hit all 18 halls in an hour.' (32,000 steps later.)"
);

/* ===== AMAs ===== */
Object.assign(SPECIAL,{
 "minghuaship.ama":{sub:"minghuaship",user:"Minghua_Never_Sails",title:`I am the Minghua ship, parked in Sea World. Looks seaworthy. Will never sail. AMA`,body:`I am a ship. I float. I have a restaurant. I have a view. I don't have a departure. Ask me anything. I'll answer when conditions are right.`,score:61200,comments:420,aw:"🚢⚓🏆",flair:"AMA",pinned:true,cm:[
  {u:"Sven_of_Shekou",t:`When do you sail?`,k:[{u:"Minghua_Never_Sails",t:`When conditions are right. They are not. They have never been. I'm very comfortable with that.`}]},
  {u:"Ferry_Fiona",t:`Do you envy the ferry?`,k:[{u:"Minghua_Never_Sails",t:`The ferry goes to Hong Kong and returns. I go nowhere and I return. We are equally punctual.`}]},
  {u:"Tomorrow_Tao",t:`Is that a plan?`,k:[{u:"Minghua_Never_Sails",t:`Yes. And a brunch.`}]},
  {u:"Boss_Wang",t:`Time is money. What is the ship's lead time?`,k:[{u:"Minghua_Never_Sails",t:`Lead time: infinite. Tea included.`}]}]},
 "exit47.ama":{sub:"exit47",user:"Exit_F_of_47",title:`I am Exit F of a 47-exit metro station. I lead to a different mall every day. AMA`,body:`I am an exit. I'm not the one you wanted. I'm the one you got. Ask me anything. I'll answer after you find the escalator.`,score:53800,comments:360,aw:"🚪🏬🏆",flair:"AMA",pinned:true,cm:[
  {u:"Driver_Li",t:`Where do you lead?`,k:[{u:"Exit_F_of_47",t:`Today? A mall. Tomorrow? A mall with a sea view. Thursday? A different mall.`}]},
  {u:"Scanner_Sue",t:`Do you have a scanner?`,k:[{u:"Exit_F_of_47",t:`I have a fate scanner. It says 'next'.`}]},
  {u:"North_Nora",t:`Can I be 40 minutes early?`,k:[{u:"Exit_F_of_47",t:`You can. You'll still be late. I'm very consistent.`}]},
  {u:"Dave_Since_2012",t:`I remember when you were a fishing pier.`,k:[{u:"Exit_F_of_47",t:`That was Exit B. I'm Exit F. Listen to me.`}]}]},
 "cocopark.ama":{sub:"cocopark",user:"Barstool_Coco",title:`I am a bar stool at Coco Park. I've heard 'just one drink' 23,114 times. AMA`,body:`I'm a stool. I can't judge. I have notes. Ask me anything. Please hydrate.`,score:58700,comments:410,aw:"🍺🪑🏆",flair:"AMA",pinned:true,cm:[
  {u:"RedPen_QC_Zhang",t:`What's the most common last sentence?`,k:[{u:"Barstool_Coco",t:`'I'll just have one more and then I'll go home.' (The next sentence is 'where's my phone'.)`}]},
  {u:"Driver_Li",t:`What time do people leave?`,k:[{u:"Barstool_Coco",t:`04:00. Sometimes 04:12. Once, 22:00. Nobody believes that one. It's been put on a plaque.`}]},
  {u:"Boss_Wang",t:`Do you take business cards?`,k:[{u:"Barstool_Coco",t:`I take 'cheers'. Cards fall off. I have a tray of them.`}]},
  {u:"Tailor_Tam",t:`Do you do 2-day lead times?`,k:[{u:"Barstool_Coco",t:`For hangovers, 2 days is the minimum.`}]}]}
});
AMA_SPECIALS.push("minghuaship.ama","exit47.ama","cocopark.ama");
