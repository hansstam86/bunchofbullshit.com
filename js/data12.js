/* bunchofbullshit — round 12: Point-and-Pray pocket-guide pack. Affectionate; the joke is on the laowai and their pronunciation, never on Chinese people.
   Inspired by a legendary pocket guide every HQB veteran owns (unnamed on purpose). No real people/companies. */

Object.assign(CHARS,{
 Dogeared_Dora:{bio:"A pocket guide. Survived 14 Huaqiangbei trips, 3 coffees, 1 monsoon and an auntie's thumb. The spine says 'rugged'. The spine is lying, but bravely.",cake:"2016-03-03",karma:[61000,22000],trophies:["📕 14 HQB Trips","☕ Coffee Survivor","👍 Auntie-Thumb Certified"],lines:[`I have a coffee stain on every page. It's called 'provenance'.`,`Page {n:20-120}: 'Do you have stock?' Still correct.`,`Dog-ears are my bookmarks. I have {n:40-90}.`,`Please do not show me to the wrong auntie again.`]},
 Laminated_Lars:{bio:"Laminated every phrase card he owns. Laminated the laminator manual. Cannot be reasoned with, but is very waterproof.",cake:"2014-09-09",karma:[22000,31000],trophies:["🧴 Fully Laminated","📇 Card Shark","🌧️ Rain-Ready"],lines:[`I laminated my boarding pass. It was a boarding pass. It was fine.`,`If it isn't laminated, it isn't a spec.`,`Real tip: carry the datasheet on paper. Phones die at 4%.`,`I showed the right card to the right auntie. Once. I've told the story {n:3-30} times.`]},
 Wrong_Card_Walt:{bio:"Always shows the right card to the wrong auntie. Last week he asked a noodle stall for MOQ. The noodle auntie quoted 100 bowls.",cake:"2018-07-07",karma:[38000,17000],trophies:["🃏 Wrong Card","🍜 MOQ: 100 Bowls","🙈 Flipped Upside Down"],lines:[`It said 'Do you have stock?' She said 'soup'.`,`I held the card upside down. She read it anyway. Respect.`,`I asked for a datasheet. She gave me a menu. It had specs.`,`Wrong card, right vibe.`]},
 Weigh_Wendy:{bio:"A kitchen scale at a stall. Counts resistors by weight. Within ±3 pcs per 1,000. Has opinions about your tolerance.",cake:"2015-05-05",karma:[29000,12000],trophies:["⚖️ ±3 Pieces","🔢 Counts By Weight","🧂 Also Weighs Salt"],lines:[`9,970? Close enough. I'm a scale, not a lawyer.`,`Please stop watching me. I get nervous.`,`Real tip: count a small sample, weigh the rest. Do the maths. Check the reel.`]},
 Stall_Number_Sven:{bio:"Takes a photo of every stall number and adds every vendor on WeChat. His phone has 11,214 photos. 11,200 are numbers on poles.",cake:"2019-10-10",karma:[17000,27000],trophies:["📸 Pole Photographer","🧭 Found It Twice","💬 11k Contacts"],lines:[`Floor 3, aisle F, stall 17, left of the aunt with the cat. I have the photo.`,`Real tip: photo the stall number AND add them on WeChat. Next week you'll thank me.`,`I found it again. Once. It's a record.`]}
});

sub("pointandpray","🫵","#e63946","The Point-and-Pray Phrasebook. Big hanzi, pinyin and English, to be SHOWN to a stall auntie. About one card in three is genuinely useful (✅ REAL). The rest are what you wish you could say. Tool: #/pointbook.",
 ["Hanzi must be correct. Joke on the laowai, never on the auntie.","Mark real cards ✅ REAL.","No real stalls or people.","Show, don't shout."],
 ["Phrase","Real","Absurd","Auntie","Show"],
 [`I held up '{n:1-9}' cards. The auntie picked a different one`,
  `Showed the 'MOQ?' card. She quoted {n:2-90} bowls. It was a noodle stall`,
  `The phrasebook says 'blink twice if remarked'. She blinked. I'm not sure what that meant`,
  `Real tip: the 'datasheet?' card works about {n:60-95}% of the time. The other times, bring a printout`,
  `I mixed up 'cheaper' and 'this is a baby'. The auntie said both are fine`,
  `Most useful card of 2026: '最少买多少?'. Second: '谢谢'. Third: nothing, I just stood there`,
  `Who put the 'baby in the reel tower' card in my pocket guide?`,
  `The 'please stop weighing my resistors' card has {n:2-9}k upvotes. The scale is offended`,
  `I showed the invoice card first. She showed me the stall number. Fair`,
  `Pocket etiquette: show the card, wait for the nod, then say 谢谢. It's a ritual`],
 [`Point-and-pray is a legitimate negotiation method. Card up, eyes on the auntie, wait for the nod. About one card in three is real. The others are for morale.\n\nReal tip: ✅ REAL cards are the ones to learn first: stock, MOQ, datasheet, invoice, test, WeChat.`,
  `Which phrase is your top card? Mine is '有现货吗?'. It has a coffee stain and a pen mark. It is perfectly valid.`,
  `A card is not a conversation. It's a handshake with a laminate. Be nice. Say 谢谢.`],
 [`I only learned the invoice card. It's carried me to five stalls and one cousin's wedding.`,`The auntie's reaction card is better than the phrase cards.`,`Real tip: show the card, then smile. The smile is also a card.`,`I showed the MOQ card and the auntie held up fingers. I don't know what she meant but I bought three.`,`Hanzi up, pinyin small. Never the other way round.`,`The 'is the 8th floor real?' card has no real use. I carry it anyway.`,`I need a card for 'your price is fine, I just want to look at the shoebox'.`,`My laminated card survived a monsoon. I did not.`,`Dave-2012 here: I used to just point and say 'same'. It still works.`,`The card that says 'I am not an English teacher' is for the market AND for LinkedIn.`],
 {chars:["Wrong_Card_Walt","Auntie_Scale","Shoebox_Chen"],showSpecial:true});

sub("auntieheardwhat","🗣️","#ff9f1c","What the auntie actually heard. Chinese component names, ranked by how wrong your pronunciation is. The joke is on the laowai's tones. Tool: #/partnames.",
 ["Pinyin with tones please.","The joke is on your pronunciation, not on the auntie.","Real tip allowed.","Tones are not optional."],
 ["Tones","Pinyin","Heard","Sorry","Again"],
 [`I said '二极管'. She brought me a rumour about a pipe`,
  `Attempted '单片机'. Got an egg sandwich (dàn, not dān)`,
  `'保险丝' means fuse. I said it wrong and a very nice man sold me insurance`,
  `Tonal challenge: '电感' vs '电敢'. One is an inductor. One is a dare`,
  `I asked for a '场效应管'. She pointed at a karaoke bar (chàng, not chǎng)`,
  `Real tip: write the part number on paper and show it. Pronunciation is optional, digits are universal`,
  `My '电阻' was so bad that she brought a lamppost. The lamppost was very helpful`,
  `'晶振' vs '惊震': my crystal oscillator came out as 'startled earthquake'`,
  `Level up: I can say '电容' with the right tone. Nobody has noticed`,
  `I said '连接器' and she heard 'lotus root'. We had soup`],
 [`Component names in Chinese, ranked by how wrong you'll say them. The joke is on you. Tones matter: 2nd, 3rd and 4th tone are three different words.\n\nReal tip: write the part number and package (0402, SOT-23) on paper. Digits do not have tones.`,
  `Today's ranking: easiest 开关 (switch), hardest 场效应管 (MOSFET, five syllables, four tones that hate you).`,
  `If all else fails, point at the part and say 'this'. 这个.`],
 [`I said the right thing. She heard the wrong thing. I'm fine with it.`,`Pinyin without tones is a vibe, not a language.`,`I've now ordered 3 fuses and 1 insurance. Net positive.`,`Real tip: type the part number in the translator; show the screen; point.`,`Tones: the only spec nobody puts in the PRD.`,`I said 电阻 and the auntie corrected me gently, then sold me 100. Win.`,`Dave-2012: 'I'm very good at 电容. I only say it once a year.'`,`My tone chart is laminated.`,`She heard 'lotus', I heard 'soup'. We both won.`,`The MCU is also called a 'single chip machine'. It's a better name than MCU.`],
 {chars:["Wrong_Card_Walt","Auntie_Mei","Laminated_Lars"]});

sub("reelorbag","🎞️","#118ab2","Reel, cut tape, tray, tube, bag, loose in a plastic cup, auntie's apron pocket, by the gram. When to buy which. Flowchart at #/packaging. Spoiler: just buy the reel, you'll need it in 2029.",
 ["Packaging terms must be correct.","Real tips welcome (MSL, moisture bags).","No brands.","Reels are forever."],
 ["Reel","Tape","Tray","Loose","Gram"],
 [`I bought '10 resistors'. They came in a plastic cup. The cup is now my best part`,
  `The reel is ¥{n:10-90}. The 50 pieces I wanted are ¥{n:15-80}. I bought the reel`,
  `Cut tape is a love language. The auntie cut it with kitchen scissors. It was lovely`,
  `Real tip: moisture-sensitive parts come in sealed bags for a reason. Don't leave the bag open for a week`,
  `Tray, tube, tape, reel: I now say all four to confuse the suppliers`,
  `Auntie's apron pocket is an official packaging format. Tested: ±5 pieces`,
  `I bought 5,000 0402 resistors by weight. It's 2029 now. I'm still using them`,
  `Loose in a bag from a mystery source: mine are 4% wrong, 100% interesting`,
  `The flowchart said 'just buy the reel'. I did. I used 12`,
  `Why is there a baby in the reel tower?`],
 [`Packaging taxonomy: reel (machine-ready), cut tape (a slice of a reel), tray (ICs, in a tray), tube (also ICs), bag (everything else), loose (hope), by the gram (faith).\n\nReal tip: for pick-and-place you want tape. For your bench, loose is fine. For anything moisture sensitive: sealed.`,
  `The decision tree at #/packaging ends in 'just buy the reel'. It is not wrong. It is also not cheap.`,
  `Loose parts in a cup are for prototypes. Reels are for production. A cup of reels is for a very specific kind of person.`],
 [`I keep a spare reel of everything. My wife says I have a problem. My reel says I'm prepared.`,`Cut tape: the great compromise.`,`Real tip: check the leader and trailer lengths if you run a machine.`,`I asked for 'five'. She gave me 'a reel'. The ratio is 1:1000.`,`The apron pocket sold me 3 LEDs and a hot-glue stick.`,`The best part about reels: they look like a CD. A tiny, heavy CD.`,`A tube of 25. Why 25. Nobody knows.`,`I use the reel as a doorstop. It is the most useful reel I own.`,`My supplier says 'bag', I say 'bag'. We mean different bags.`,`Tray: the only package that makes a part look dignified.`],
 {chars:["Reel_of_0402","Auntie_Scale","Weigh_Wendy"]});

sub("floor6stairs","🏢","#6a4c93","The Mega Market Tower, fictional. 1F phones, 2F LEDs, 3F passives, 4F solutions, 5F the guy, 6F you'll never find the stairs again, 7F maybe, 8F ???. Map: #/mktmap.",
 ["Fictional tower only.","No real stalls or companies.","Floor 8 is a rumour.","Don't take a photo of the guy."],
 ["Floor","Stairs","Lift","Aisle","8F"],
 [`I took the lift to 6. I took the stairs down. I'm on floor 4. Again`,
  `Floor 2 is LEDs. Floor 2 is also the exit for floor 5. Don't ask`,
  `Real tip: take a photo of the floor sign and the aisle number. You'll never find the stall again otherwise`,
  `I've been looking for the stairs on 6F for {n:2-9} hours. A vendor offered me tea. I stayed`,
  `Floor 8? I asked three aunties. All three said 'there is a floor 8'. None said where`,
  `Floor 5 'the guy' knows everything. He doesn't know where the stairs are`,
  `The stairs are at the end of the aisle with the cat. Which cat? There are {n:3-8}`,
  `The lift stops at 2, 5, 6 and 'sometimes'`,
  `Floor 3: every passive part ever made, plus a mysterious fan. 9/10`,
  `HQB simulator tip: floor 6 is where I lose 20 min. Real life agrees`],
 [`Floor map of the fictional Mega Market Tower: 1F phones & cases, 2F LEDs & displays, 3F passives, 4F modules & solutions, 5F the guy (who knows a guy), 6F you'll never find the stairs again, 7F maybe, 8F ???.\n\nReal tip: photograph the stall number, the aisle sign and the nearest landmark (cat).`,
  `How do you navigate a vertical market? You pick one floor and stay. Everything is on that floor. Mostly.`,
  `Floor 8 is real. Floor 8 is also a rumour. Both can be true.`],
 [`The cat on 3F has a QR code on its collar. I scanned it. It was a menu.`,`I wrote the stall numbers on my arm. The arm survived. The pen didn't.`,`Floor 6 is a state of mind.`,`Real tip: ask a vendor for a WeChat contact. They'll find you. You'll never find them.`,`The trolley uncle knows every shortcut. He won't share.`,`There's a stairwell where you can hear a reflow oven. I stayed an hour.`,`Floor 4 solutions: 'Everything is possible'. (The word 'possible' is carrying the weight.)`,`I bought a 3-meter cable on 2F. I needed 30 cm. It's a cable, you know.`,`My phone says I walked 21 km. I climbed 3 floors.`,`Dave-2012: 'There used to be a floor 9. It was a rumour then too.'`],
 {chars:["Solution_Guy_5F","Trolley_Uncle","Stall_Number_Sven"]});

sub("dogearedguide","📕","#c1121f","The pocket guide that survived. Dog-eared, coffee-stained, laminated, thumb-printed, rain-tested. Ruggedness arcade: #/arcade/rugged. AMA with the guide inside.",
 ["Respect the dog-ears.","Coffee stains are provenance.","No names, no brands.","Laminate responsibly."],
 ["Rugged","Guide","Stain","Rain","Thumb"],
 [`My pocket guide fell off a scooter. The scooter is fine. The guide has opinions`,
  `Coffee test: passed. Rain test: passed. Auntie-thumb test: still pending`,
  `The guide says 'rugged'. The guide is 30% tape now`,
  `Dog-ear count: {n:40-110}. I can find any page. I can't remember any page`,
  `Laminated my phrase cards. Laminated my laminated cards. Now I'm unstoppable`,
  `Real tip: keep the datasheet printouts in a zip bag, not just a phone. Batteries die. Paper doesn't`,
  `Rated for the market: a guide that has seen 14 trips and 3 monsoons`,
  `The pocket guide is the only guide that works in a crowd. It never loses signal`,
  `The thumb test: the auntie's thumb on 'MOQ?' means 'yes'. Probably`,
  `I dropped it, spilled tea, got rained on, and an auntie borrowed it. It's now smarter than me`],
 [`Ruggedness tests: drop, coffee, rain, thumb. Our lab says the guide scores 82/100, but only if it's laminated and the spine isn't loved too hard.\n\nReal tip: a paper guide is a backup for a phone. Bring both.`,
  `The pocket guide: more reliable than a signal, more fashionable than a lanyard.`,
  `A guide isn't finished until it has coffee on it.`],
 [`My guide has an auntie's fingerprint on page 41. Nobody can prove whose.`,`I tape mine. The tape has a story.`,`Real tip: write the useful phrases on the inside cover. It's faster.`,`Phones die. Paper doesn't. Paper is a battery with no cable.`,`My guide is older than my phone. It's also less buggy.`,`I once found a 50 RMB note in mine. Best guide ever.`,`'Rugged' in market terms means 'survives a trolley uncle'.`,`I use the guide as a coaster. It's a coaster that gives directions.`,`Dave-2012: 'I had the first edition. It had less coffee.'`,`The only guide that's been through a reflow oven. (The oven was fine.)`],
 {chars:["Dogeared_Dora","Laminated_Lars","Dave_Since_2012"],showSpecial:true});

sub("whatisthismarking","🔤","#2a9d8f","What is this SMD marking? 'A7W: a resistor, a capacitor or a cry for help.' Decoder toy: #/markcode. Real tip: use a marking-code book and the datasheet, not vibes.",
 ["Fake codes only in the toy.","Real tip: check the datasheet.","No brand names.","Cries for help welcome."],
 ["SMD","Marking","Code","Datasheet","Help"],
 [`Top marking '{n:1-9}K{n:1-9}': resistor, capacitor, or a cry for help?`,
  `The chip says 'A7W'. I looked it up. The internet said 'yes'`,
  `Real tip: SMD marking codes are not unique. Always confirm with the datasheet and the package`,
  `My marking decoder said 'cry for help'. Correct`,
  `The 0402 resistor says '103'. That's 10 kΩ. I only remember that one`,
  `I found an unmarked IC. I named it Kevin`,
  `The part has a laser-etched code and a sticker. They say different things`,
  `My multimeter says 4.7 kΩ. The reel says 10 kΩ. The auntie says 'same'`,
  `Marking code book is my favorite bedtime story`,
  `A3 or A8? A8 or A3? The font is the real BOM item`],
 [`Marking codes are short. Very short. A 3-character code can mean a diode, a transistor, or a regulator depending on the maker. Marking-code books exist for a reason.\n\nReal tip: always check the datasheet with the package, the pin count and the maker's logo.`,
  `The Decoder at #/markcode is fake on purpose. Every decode is a joke, with one real tip at the bottom.`,
  `'A7W' could be anything. That's the joke. That's also the problem.`],
 [`Real tip: measure it. If it doesn't match, it's not what the code says.`,`Marking code ≠ part number. Say it with me.`,`I printed a marking-code table. It has coffee on it. It's accurate.`,`The part has no marking. That's also a marking.`,`I asked the auntie. She said 'same'. I asked a different auntie. She said 'also same'.`,`Magnifier + datasheet + patience = identification. Or 'cry for help'.`,`The code was upside down. So was I.`,`SOT-23 has 3 legs. I counted. It had 3. I felt very smart.`,`If the code is too small to read, buy a loupe, not a new part.`,`Dave-2012: 'I decoded one in 2013. I'm still proud.'`],
 {chars:["Laminated_Lars","RedPen_QC_Zhang","Dave_Since_2012"]});

sub("gentlehaggle","🤝","#e9c46a","Gentle haggling. For parts, haggling is minimal. Relationships and repeat buys matter. Learn when not to haggle, when to ask for a better price politely, and when to buy the reel. Quiz: #/hagglequiz.",
 ["No aggressive haggling.","Be polite. Smile.","Real tips welcome.","No real stalls."],
 ["Haggle","Price","Repeat","Respect","Auntie"],
 [`I haggled on a ¥{n:1-4} resistor. The auntie looked at me for a long time. I bought the resistor`,
  `Real tip: for small parts, haggling is minimal. For volume and repeat buys, ask for a better price politely`,
  `The auntie gave me a discount because I came back. It's called repeat business and it's very real`,
  `Never start with 'half price'. Start with 'is there a price for {n:100-1000} pcs?'`,
  `I said 'can it be a bit cheaper?' with a smile. She gave me a bag for free. A good day`,
  `Don't haggle at 11:50. It's lunch time. The stall will close in your face, kindly`,
  `The best haggle is a repeat order and WeChat. Everything else is theatre`,
  `I haggled over {n:5-50} fen. It cost me my dignity. It cost her none`,
  `Pro tip: ask for the invoice price and the no-invoice price. The gap tells you a story`,
  `My haggling quiz result: 'Nice Person'. That's the best result`],
 [`In the parts market, haggling is mild. The price is mostly the price. The leverage is volume, repeat visits and a polite smile.\n\nReal tip: ask 'for N pieces, what's your best price?' — and be ready to buy N.`,
  `Gentle haggling checklist: greet, ask the price, ask for a price at your quantity, smile, accept the answer. Come back next week.`,
  `If you haggle on 3 resistors, the real discount is the story you'll tell at dinner.`],
 [`I now say '谢谢' first and the price second. It works.`,`Repeat customer: the strongest card in the deck.`,`Real tip: ask for the price at the quantity you'll actually buy, not the quantity you wish you'd buy.`,`She kept the price. I kept the dignity. We are even.`,`Boss Wang haggles with his own reflection. He loses.`,`A discount is also a relationship. Mind the relationship.`,`The auntie has seen 40,000 haggles. Yours is #40,001.`,`I got a 5% discount for buying the reel. It was already 20% off. We both won.`,`The best bargain I ever got was a tip on which stall was closing.`,`Dave-2012: 'I haggle only for friends. And nobody is my friend.'`],
 {chars:["Boss_Wang","Auntie_Scale","Shoebox_Chen"]});

/* ===== ads, ticker, BOTD ===== */
ADS.push(
 ["Rugged Pocket Guide™","Dog-ears pre-installed. Coffee included. Thumb-tested.","Get one (laminated)"],
 ["Laminator for Everything","If it isn't laminated, it isn't a spec.","Laminate me"],
 ["Auntie Reaction Cards","Seven reactions. Zero translation needed.","Flip one"],
 ["Stall-Number Photo Service","We photograph your poles so you don't have to.","Subscribe (in cat)"],
 ["Reel Insurance","If you never use the reel, we pay you in 2029.","Cover my reel"]
);
TICKER.push(
 "Pocket guide survives 14th trip to Huaqiangbei; spine described as 'optimistic'",
 "Man shows 'MOQ?' card to noodle stall; receives quote for 100 bowls",
 "Floor 6 stairwell found by accident; discoverer refuses to disclose location",
 "Kitchen scale at stall counts resistors to ±3; scale 'a bit nervous'",
 "Marking decoder returns 'a cry for help'; accuracy rated 'high'"
);
BS5.push(
 "Bullshit of the Day: 'Just point at it, they'll understand.' (She understood. She also upsold you.)",
 "Bullshit of the Day: 'I'll find this stall again.' (You didn't take a photo.)",
 "Bullshit of the Day: 'Same same.' (Not the same. Not even the same same.)",
 "Bullshit of the Day: 'The reel is only ¥14.' (You need 50 pieces.)",
 "Bullshit of the Day: 'The auntie gave me a special price.' (It was the price.)"
);

/* ===== AMA ===== */
Object.assign(SPECIAL,{
 "dogearedguide.ama":{sub:"dogearedguide",user:"Dogeared_Dora",title:`I am a dog-eared pocket guide that survived 14 HQB trips. AMA`,body:`I've been dropped, soaked, thumbed, borrowed and used as a coaster. I'm rugged. I'm also mostly tape. Ask me anything. Real tip: bring a paper backup.`,score:57300,comments:430,aw:"📕☕🏆",flair:"AMA",pinned:true,cm:[
  {u:"Wrong_Card_Walt",t:`Why did the noodle auntie quote me 100 bowls?`,k:[{u:"Dogeared_Dora",t:`Because you showed the MOQ card. She's a professional. Page 12 is also 'noodles'. Check it.`}]},
  {u:"Laminated_Lars",t:`Should I laminate you?`,k:[{u:"Dogeared_Dora",t:`Yes. Please. And then laminate yourself. We both need it.`}]},
  {u:"Auntie_Scale",t:`Which page is the most used?`,k:[{u:"Dogeared_Dora",t:`'有现货吗?' and 'thank you'. The rest is decoration and a coffee ring.`}]},
  {u:"Dave_Since_2012",t:`Did you survive the monsoon?`,k:[{u:"Dogeared_Dora",t:`Pages 40–60 survived. The rest are now a very interesting texture.`}]}]}
});
AMA_SPECIALS.push("dogearedguide.ama");
