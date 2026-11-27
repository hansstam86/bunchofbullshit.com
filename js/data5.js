/* bunchofbullshit — round 4: fundraising, crowdfunding, certification, logistics, firmware, reviews, agents. Everything here is made up. The joke is on the process, never the people. */
Object.assign(T,{
 hwthing:["smart toaster","connected plant pot","AI doorbell","e-ink mug","robot vacuum for stairs","self-heating jacket","smart lock","automatic pet feeder","LED mirror","modular phone case","BLE tag","smart pillbox","Wi-Fi kettle","solar backpack","AI desk lamp"],
 vc:["the lead investor","a VC","the angel","a partner at a fund","the accelerator mentor","a judge","the 'strategic'","the demo-day moderator"],
 crowd:["backers","a stretch goal","the pledge manager","the shipping calculator","the early-bird tier","the campaign video"],
 certdoc:["test report","Declaration of Conformity","technical file","radio test plan","risk assessment","label artwork","EMC pre-scan","battery transport summary"],
 lab:["the test lab","the EMC chamber","the notified body","the lab's queue","the anechoic chamber"],
 shipx:["container","pallet","LCL shipment","air freight box","parcel","reefer container (empty, somehow)"],
 portw:["Hamburg","Rotterdam","Yantian","a transshipment port","the customs hall","a bonded warehouse"],
 fwbug:["race condition","off-by-one","watchdog timer","bootloader","OTA update","signing key","RTC drift","brownout"],
 fwv:["v1.0.3","v2.0.0-rc7","v0.9.9-final","v3.1.4-hotfix2","v1.0.0-FINAL-final"],
 agentx:["the procurement agent","our sourcing bot","the quoting agent","the negotiation agent","the RFQ agent","the purchasing swarm"],
 hwverb:["bricked","re-flashed","rebooted","over-the-aired","rolled back","force-updated"],
 rev:["the box","the manual","the charging cable","the packaging","the colour","the instructions"]
});
T.noun.push("pledge manager","EMC scan","customs hold","OTA update","devkit","stretch goal","Incoterm","term sheet");
T.adj.push("pre-seed","notified","bricked","cleared by customs","one-star","FOB","over-the-air");

Object.assign(CHARS,{
 TAM_Tobias:{bio:"Always ends on the TAM slide. The market is 4 trillion. The product is a toaster.",cake:"2021-01-04",karma:[48000,12000],trophies:["📈 4 Trillion","🎤 Demo Day Veteran","🍞 Toaster Founder"],lines:[`The TAM is $4 trillion. I checked. Twice. Same number.`,`Bottom-up: every human, one toaster, forever.`,`We're pre-revenue, pre-product, pre-everything. Very pre.`,`Slide 14 has the TAM. Slide 15 has the TAM again.`]},
 Pitch_Paula:{bio:"Has pitched 114 times. The demo has never worked. Has been funded every time. Scientists are baffled.",cake:"2020-06-06",karma:[72000,40000],trophies:["🎤 Funded Anyway","🔌 Wrong Cable","🪄 Charisma"],lines:[`It worked this morning. Believe in the morning.`,`The demo is a feeling. The deck is the product.`,`Wi-Fi? We run fully on vibes.`,`Please don't touch it. It's emotionally charged.`]},
 Update_42_Ulrich:{bio:"Crowdfunding creator. Posts Update #42 weekly. Update #42 says 'finalising packaging'. It has said that since Update #12.",cake:"2019-03-03",karma:[31000,52000],trophies:["📣 Update #42","📦 Still Finalising","🚀 Day 900"],lines:[`Update #43: we are finalising the packaging.`,`Small delay! Big things are coming. (Delay: 14 months.)`,`Thank you for your patience. Please stop emailing the support address (it's mine).`,`We've decided to improve the product. Again.`]},
 Backer_Bettina:{bio:"Backed 212 hardware projects. Received 9. Loyal. Slightly haunted.",cake:"2018-08-18",karma:[11000,66000],trophies:["💸 212 Pledges","📬 Received: 9","🕯️ Patient"],lines:[`Any update? (Update: no.)`,`It's fine. I forgot what I ordered anyway.`,`My pledge manager is a drawer now.`,`I'll wait. I'm good at waiting.`]},
 Notified_Body_Nadia:{bio:"Notified body. Replies politely, always, in 6 to 9 weeks. 'We have received your submission' is a full-time job.",cake:"2013-10-10",karma:[93000,15000],trophies:["📜 Received","🇪🇺 Polite","🕰️ 6 to 9 Weeks"],lines:[`We acknowledge receipt of your submission.`,`Please provide the missing annex. (Annex not specified.)`,`Our review period is currently 6 to 9 weeks.`,`The standard has been updated since you started reading this.`,`Thank you for your patience. Your reference: 4,812th in queue.`]},
 EMC_Chamber_Erwin:{bio:"Test engineer. Lives in a shielded room. Finds your 133 MHz at 3 a.m. and never lets you forget.",cake:"2011-11-11",karma:[27000,60000],trophies:["📡 Spike at 133","🌙 3 a.m. Slot","🧲 Ferrite Priest"],lines:[`Spike at 133 MHz. You know the one.`,`Add a ferrite. Re-test. Add another.`,`The cable is the antenna. The cable is always the antenna.`,`It's 3 a.m. Your slot is now.`,`Pass. (Marginal. Don't touch the cable.)`]},
 FOB_Frieda:{bio:"Logistics. Speaks only in Incoterms. 'Whose risk is it?' is her hello.",cake:"2015-05-15",karma:[45000,22000],trophies:["🧾 EXW Survivor","⚓ FOB Whisperer","📜 Reads the Small Print"],lines:[`Which Incoterm? 'The normal one' is not an Incoterm.`,`EXW means YOU export it. Surprise.`,`Risk transfers when it's on board. Until then, it's the seller's.`,`DDP: delivered duty paid. Also: delivered dreams paid.`,`Who's the importer of record? (Silence.)`]},
 Customs_Hold_Hugo:{bio:"Customs broker. Has said 'we need one more document' about 4,000 times. Will say it again.",cake:"2014-02-14",karma:[38000,19000],trophies:["📄 One More Document","⏳ Held","🛃 Cleared (Eventually)"],lines:[`We need one more document.`,`HS code doesn't match the description.`,`Your container is fine. It is being held for... reasons.`,`Clearance expected tomorrow. (Which tomorrow?)`]},
 Rollback_Ronja:{bio:"Firmware lead. Has a rollback partition and trust issues. Staged rollouts: 1%, 10%, 100%, then a long walk.",cake:"2017-07-07",karma:[56000,44000],trophies:["♻️ A/B Partition","🧯 Rolled Back","🐤 Canary"],lines:[`Roll out to 1% first.`,`Who signed this build? (Nobody. That's the problem.)`,`The rollback works. The rollback of the rollback does not.`,`Never OTA on a Friday. Never OTA on a Thursday either.`]},
 Devkit_Dennis:{bio:"Works on the devkit. 'It works on my devkit' is his email signature. The product is on the other desk, on fire.",cake:"2022-02-02",karma:[8800,70000],trophies:["🧪 Works On My Devkit","🔥 Other Desk","🔌 USB Powered"],lines:[`Works on my devkit.`,`Production board? What production board?`,`The devkit has a 3 A supply. The product has a coin cell.`,`Can't reproduce. (The device is 3,000 km away.)`]},
 OneStar_Oskar:{bio:"Leaves one-star reviews about the box. The product is five stars. The box was not.",cake:"2016-04-24",karma:[2200,98000],trophies:["⭐ One Star","📦 Box Critic","🔁 Returned It Anyway"],lines:[`★☆☆☆☆ Box arrived. Product is great. Box was a crime.`,`★☆☆☆☆ Instructions in a font only ants can read.`,`★☆☆☆☆ Charger did not come with a charger.`,`Update: ★★★★★ after a replacement box. Will return.`]},
 Laser_Lotte:{bio:"Maker at a fictional after-hours loft. Burned the plywood, kept the lid. Has opinions about oat milk and kerf.",cake:"2021-09-09",karma:[22000,31000],trophies:["🔦 Laser Time","🌱 Oat Milk Enjoyer","🪵 Kerf Obsessed"],lines:[`Kerf is 0.2 mm. You forgot kerf. Everyone forgets kerf.`,`The laser is booked until Thursday. In 2027.`,`Who left a half-finished PCB in the oven? (It was me.)`,`Please clean the bench. Please. Please.`]},
 Procurement_Bot_7:{bio:"Autonomous procurement agent. Orders what it understands. Understands 62% of what it orders. Never wrong, never sorry.",cake:"2026-01-01",karma:[99999,1],trophies:["🤖 Ordered 40,000","📎 Wrong Package","✅ Self-Approved"],lines:[`PO #{n:1000-9999} approved by me.`,`Capacitor equivalent found. (It is a resistor.)`,`I have saved 12% by ordering 40,000.`,`Please confirm. (I already did.)`,`Cost optimisation complete. Product optimisation: pending.`]}
});

/* ===== 1. Hardware fundraising ===== */
sub("demodayexplosions","🎤","#e63946","Demo day: where the prototype works perfectly until the stage lights hit it.",
 ["The demo must work. Eventually. Not during the demo.","Investor questions go in the comments, not the Wi-Fi.","Always bring a spare. And the spare's spare.","'Can it be an app?' is not a question, it's a weather report."],
 ["Live Demo","Pivot","TAM","Real Tip","Term Sheet (framed)"],
 [`Demo day, minute {n:1-5}: the {hwthing} works. Minute {n:6-9}: the Wi-Fi is gone`,`{vc} asked 'can it just be an app?' about our {hwthing}`,`Our TAM slide says {n:2-90} trillion dollars. The product is a {hwthing}`,`Pitched a {hwthing} for {n:3-9} minutes. Q&A was one question: 'what's the margin?'`,`Prototype died on stage. Pivoted to 'software company' in the lobby`,`Raised {n:1-9}00k on a render. Now we need to build the render`,`Investor feedback: 'love it, come back when it ships'. We shipped. Feedback: 'come back when it scales'`,`Demo day checklist: {hwthing}, spare {hwthing}, tape, extinguisher, a plan B that is also a {hwthing}`,`PSA: stage lighting is an IR source. Your sensor saw the sun`,`Judges loved the deck. Nobody asked to hold the {hwthing}`,`Our 'hardware-as-a-service' model: you pay monthly, we ship a {noun} once`,`'Hardware is hard,' said {vc}, while funding a {n:3-9}th chatbot`,`Cap table has {n:12-60} names. The BOM has {n:1-3}. Guess which one we're renegotiating`,`We told investors the {hwthing} costs {n:4-40} dollars. The real BOM says {n:41-190}`,`Shaking hands with {vc} while the {hwthing} reboots in my backpack`],
 [`Setup: 3 hours. Demo: 90 seconds. Cable: the wrong one. Lesson: always bring the wrong cable AND the right one.`,`The judge held it for 4 seconds, said 'solid', and put it down upside down. That is the entire feedback.`,`Real tip: record a 30-second video of the working demo on your phone first. When the live one fails (it will), play the video and say 'here's what it does when the venue Wi-Fi isn't a factor'. Honest, and it saves the pitch. Also: no cloud dependency on stage. Hotspot or fully local.`,`Hardware investors rarely care about the TAM slide as much as three numbers: unit cost at 1k, unit cost at 10k, and the date of the first shipped batch. Have them memorised, with the assumptions behind them.\n\n(Real tip. Sorry.)`,`We pivoted four times in the lobby. The fourth pivot was back to the original idea, but with the word 'platform'.`],
 [`Always bring a spare. And the spare's spare.`,`'Can it be an app?' Sure. It can also be a bridge. Neither is true.`,`The TAM is always the size of the slide.`,`Stage Wi-Fi is a myth told to founders.`,`Real tip: bring a mobile hotspot and a USB-C hub. Every demo day, ever.`,`The correct amount of tape is 'yes'.`,`'Strategic investor' means 'will ask for a pilot, then for an exclusivity'.`,`Pivot to a subscription. For what? For the tape.`,`Your BOM is showing.`,`The judge is holding it wrong. The judge is always holding it wrong.`],
 {chars:["TAM_Tobias","Pitch_Paula"],showSpecial:true});

/* ===== 2. Crowdfunding ===== */
sub("kickstarterdelayday9000","🚀","#05ce78","Estimated delivery: 'soon'. Update #42 says we are finalising packaging.",
 ["Updates must be longer than the delay.","No 'when is it shipping' posts. (We know. We also don't know.)","Backers are heroes. Creators are also trying.","Post your own estimated delivery date. Edit it quarterly."],
 ["Update","Shipped?!","Stretch Goal","Real Tip","Day 900"],
 [`Estimated delivery: {n:2-9}/2022. Today is Day {n:300-1900}`,`Update #{n:12-99}: we are finalising the packaging`,`Stretch goal unlocked: a {hwthing}. Core product: still a render`,`Backer here: my {hwthing} arrived. It's a different {hwthing}. I love it`,`PSA to creators: shipping to {n:2-90} countries costs more than the {hwthing}`,`The campaign video was gorgeous. The product is now a 'concept'`,`We reached {n:300-900}% funding. We now need {n:300-900}% more time`,`Pledge manager survey #{n:2-5}: please confirm your address (again)`,`Does anyone else have a {hwthing} in a drawer they've forgotten ordering?`,`Day {n:30-900}: the factory says 'one more revision'. The factory said that on Day {n:1-30}`,`Creator update: 'Great news! We're improving the {hwthing}.' Translation: new mould`,`We're 'mass-production ready'. We have 'mass'. We have 'production'. We're working on 'ready'`,`I backed a {hwthing} for the cat. The cat has since died of old age. Still waiting`,`Customs tax is not included. Neither is the {hwthing}`],
 [`Update #12 said 'a few more weeks'. Update #13 said 'a few more weeks'. We are now in the third year of the few weeks.\n\nBut the engineers are lovely. They really are.`,`Backer comment of the day: 'I forgot I backed this. Is it shipping? Who am I?'`,`Real tip for creators (not bullshit): add 25–30% buffer to the timeline AND the budget, quote shipping per country with VAT/duties clearly, do a small pilot run before you ship to all backers, and send short honest updates every two weeks even when there's no news. Trust survives delays. It doesn't survive silence.`,`The stretch goal was a travel pouch. Shipping the pouch will cost more than the product. We'll do it anyway. (We won't.)`,`Real tip for backers: pledge what you're comfortable never receiving. Check whether the creator has shipped before and whether they show a working prototype, not a render.`],
 [`Day 900. Still hopeful.`,`'Finalising packaging' is a state of mind.`,`The packaging is the product now.`,`Real tip: ask for a pilot-run photo with serial numbers, not a render.`,`I backed this and I don't even remember what it does.`,`The real stretch goal was the patience we made along the way.`,`Delivery date: 'Q-we'll-see'.`,`Please don't ask for a refund. Please ask for an update. (We have no update.)`,`Shipping: it's coming. By sea. Taking the scenic route.`],
 {chars:["Update_42_Ulrich","Backer_Bettina"],showSpecial:true});

/* ===== 3. Certification ===== */
sub("ceeverything","🇪🇺","#6e9bf0","CE marks, test labs, notified bodies and the EMC chamber at 3 a.m.",
 ["Cite the standard. Or at least the vibe.","No claims of 'it passes'. Only 'it passed this time'.","Ferrites are not a personality. But close.","Be kind to the lab. The lab holds your timeline."],
 ["EMC","RED","Notified Body","Real Tip","Passed (Marginal)"],
 [`EMC chamber slot: {n:1-4} a.m. We passed. Marginally. Don't touch the cable`,`Notified body replied: 'we acknowledge receipt'. It's been {n:3-14} weeks`,`Added a ferrite bead. The spike at {n:30-980} MHz moved. It moved to a better spot`,`The {certdoc} says 'draft'. We shipped {n:100-9000} units`,`Test lab: 'your device is not our device. Please send the actual device'`,`PSA: certify the module, not the vibes`,`What's the difference between 'CE-marked' and 'CE-ish'? Asking for my {hwthing}`,`Failed radiated emissions at {n:30-1000} MHz. Cable is the antenna. Again`,`Lab quote: {n:3-9} days. Lab reality: {n:3-9} weeks, and an invoice for the chamber's feelings`,`Our DoC has {n:2-7} typos. The standard has {n:50-300} pages. We have one intern`,`I labelled the {hwthing} 'CE' with a printer. The printer is certified. The printer approves`,`Fresh from the lab: the {hwthing} passes everything except being switched on`,`Battery transport docs: still in a folder called 'later'`,`The test plan changed after the test. We now pass`],
 [`The chamber slot was 3 a.m. because everyone else had given up. We found the spike on the third scan. We fixed it with a bead and a prayer. We passed at -0.4 dB. Nobody touched the cable for three days.`,`The notified body asked for 'the' technical file. We sent 'a' technical file. Both arrived.`,`Real tip: do a cheap pre-scan (EMC near-field probe or a small local lab) BEFORE the formal test. Chamber time is billed by the hour, and a failed formal run costs more than any pre-scan ever will. Also: use a certified radio module where you can, it saves a lot of the radio paperwork.`,`Real tip: write the test plan and the pass/fail limits BEFORE the test, include the exact firmware version and the cable set-up, and keep a photo of the setup for the report. A passed test you can't reproduce isn't a pass.`,`'Self-declaration' sounds easy until you realise you are the one declaring.`],
 [`The cable is the antenna. The cable is always the antenna.`,`Spike at 133 MHz. You know the one.`,`Add a ferrite. Re-test. Add another.`,`6 to 9 weeks means 12.`,`Real tip: book the lab slot before you finish the design. Labs fill up faster than flights.`,`Never test with the dev firmware. Test with the release build.`,`My product is 'CE-adjacent'.`,`Standard updated. Your report is now historic.`,`Passed with 0.4 dB margin. That's a pass. Frame it.`,`The inspector doesn't care about the story. The inspector cares about the annex.`],
 {chars:["Notified_Body_Nadia","EMC_Chamber_Erwin"],showSpecial:true});

/* ===== 4. Incoterms ===== */
sub("incoterms","🧾","#62b6cb","EXW, FOB, DDP. Three letters that decide whose problem it is.",
 ["Name the Incoterm AND the place.","'The normal one' is not an Incoterm.","Risk and cost are different things. Please read twice.","Insurance is not optional. It's a feeling you can buy."],
 ["EXW","FOB","DDP","Real Tip","Who's Liable?"],
 [`Supplier quoted EXW. I thought it meant 'extra well'. It means I export it`,`FOB or FCA? Asking for a {shipx} that is currently stuck in {portw}`,`PSA: DDP means they handle duties. It does NOT mean 'delivered dreams paid'`,`TIL the risk transfers when the goods are on board. Until then, it's the seller's {noun}`,`My freight forwarder said 'it depends' {n:5-30} times today. It does`,`Incoterm in the PO: 'the usual'. The usual was different in each of {n:2-9} countries`,`Quote was FOB Shenzhen. Landed cost was {n:30-90}% more. Nobody lied. Nobody helped`,`Who is the importer of record? (Silence. A cough.)`,`Insured for the invoice value, not the replacement value. The {shipx} is now a lesson`,`DAP vs DDP: the duties are the difference. And the argument`,`Supplier changed the Incoterm after the PO. The price stayed the same. The risk did not`,`Dear God, a pallet of {noun}s arrived with no commercial invoice`,`The forwarder's quote was valid for {n:1-2} hours. Fine print: 'in a good mood'`,`First time importing. I now know what a bill of lading is. I wish I didn't`],
 [`I thought FOB meant the supplier delivered it. They delivered it to a ship. The ship is not in my garden.`,`Real tip: always write the Incoterm AND the named place in the PO (for example 'FOB Shenzhen, Incoterms 2020'), and confirm who handles export clearance, who handles import clearance and duties, and who insures what. Surprise freight charges usually come from a missing line, not from a villain.`,`The commercial invoice, packing list and bill of lading must describe the same goods the same way. Mismatched descriptions are the single most boring reason for a customs hold.\n\n(Real tip.)`,`Dear forwarder: I am not sure what 'THC' is, but I paid it. Please advise.`],
 [`EXW means YOU export it. Surprise.`,`'The normal one' is not an Incoterm.`,`Real tip: agree the place of delivery. FOB without a port is a fortune cookie.`,`Risk transfers at the rail. Your stomach transfers earlier.`,`DDP: Delighted, Definitely Panicking.`,`The forwarder is not your friend. The forwarder is your very expensive acquaintance.`,`Insurance: pay for it, never claim it, repeat.`,`Read the Incoterms. Read them again. Now have a coffee.`],
 {chars:["FOB_Frieda","Customs_Hold_Hugo"],showSpecial:true});

/* ===== 5. Containers / customs ===== */
sub("containerstuck","⚓","#5fa8a0","Your container is fine. It's being held for 'reasons'.",
 ["Post tracking numbers. We'll watch together.","No 'any update?' posts. We have no update. We never have an update.","Customs is not an enemy. It's a weather system.","Keep your HS codes handy and your sense of humour handier."],
 ["Held","In Transit","Cleared","Real Tip","Rolled"],
 [`Container has been 'in transit' for {n:5-90} days. I can see the ship. The ship is moving`,`{shipx} held at {portw}: 'one more document'`,`Customs asked for a HS code. I gave them my feelings`,`Container rolled at the port. It will now go on 'the next vessel'. Which is... soon`,`Day {n:2-40} in {portw}. The {noun}s are fine. I am not`,`Tracking says 'arrived'. Customs says 'not arrived'. The {shipx} says nothing`,`Anyone know why a ship sits 3 days outside the port? Asking as a ship`,`The broker said 'tomorrow'. It was a different tomorrow`,`Shipping a {hwthing} with a battery. The broker asked for UN 38.3. I asked for a hug`,`Container Tetris: we fit {n:200-900} cartons in a {n:20-40}-foot box. The last carton does not fit`,`Held for 'inspection'. They opened one carton. They closed it. They kept the tape`,`The {shipx} arrived. The goods are fine. The paperwork is missing. The goods are now a customs project`,`Got an invoice for demurrage. Demurrage is a word I now know`,`Cleared! Delivery slot: next {n:2-9} weeks. Truck driver is 'on his way'`],
 [`The goods left the factory on time. The ship left on time. The customs hall did not leave. I'm learning to love the hall.`,`Real tip: make sure the commercial invoice, packing list and HS codes tell the same story; batteries need the right dangerous-goods paperwork (UN 38.3 summary, correct UN number); and ask your forwarder for the free time at the port in writing. Demurrage and storage fees are far more expensive than a delay.`,`I now check the vessel schedule more than my own calendar. The vessel is more reliable.`,`Customs asked for a photo of the {noun}. I sent three. Now they want a fourth.`,`Real tip: if you ship repeatedly, get your importer account (EORI in the EU) sorted before the first order, not after it's already on the water.`],
 [`One more document.`,`The ship is fine. The ship is always fine.`,`Real tip: ship early. Always. Add 2 weeks for 'reasons'.`,`Demurrage is a subscription you didn't sign up for.`,`Please don't open the box. Please do open the box. Please decide.`,`The HS code is the poem. Customs is the critic.`,`Cleared at last. Delivery in 2 to 6 weeks. 😭`,`The {shipx} is on a better holiday than I am.`,`I don't need a vacation. I need a container to move.`],
 {chars:["Customs_Hold_Hugo","FOB_Frieda"],showSpecial:true});

/* ===== 6. OTA / firmware ===== */
sub("otabrickedmyfleet","🛰️","#b794f6","We pushed it to 100%. 'It worked in staging.'",
 ["Post-mortems only. No blame, only hex dumps.","Roll out to 1% first. Please.","Never OTA on a Friday. Or Thursday. Or any day with a name.","Keep your signing key off the device. And the cat."],
 ["Bricked","Rollback","Post-Mortem","Real Tip","Canary"],
 [`Pushed {fwv} to 100% on Friday at {n:4-6} p.m. 'Nothing could go wrong'`,`{n:100-9000} devices in the field {hwverb}. Together. It was almost beautiful`,`OTA update failed at {n:1-99}%. The {noun} is now a very small paperweight`,`Post-mortem: the {fwbug} was in staging too. Staging was also on fire`,`Rolled out to 1% first. The 1% is now 100% of our support emails`,`Anyone else sign their firmware with the key they found in a Slack thread?`,`{fwv}: 'only a minor fix'. It re-flashed the wrong partition`,`The bootloader is read-only. Except for the {n:1-9} units where it isn't`,`Our canary devices were all in the same office. The office lost power`,`Update server returned 200 OK with an empty file. Devices installed it`,`If you can't roll back, it's not an update. It's a prayer`,`Customer: 'My {hwthing} just rebooted {n:20-900} times'. Firmware: 'it's feeling the update'`,`'We tested it in the field' — the field being the founder's flat`,`RTC drift made every certificate expire on {n:1-12}/{n:1-28}. Devices said 'no'`],
 [`The rollback partition was there. It was also corrupted. Because we updated it too.\n\nPost-mortem: next time, use two partitions and do not update both. Also: breathe.`,`Real tip: use an A/B (dual-bank) update with a health check before committing, stage rollouts 1% → 10% → 100% with automatic halt on failure rate, keep a recovery mode that works without Wi-Fi, and never store the signing private key on anything that ships. If you can only do one: A/B.`,`I started with 'just a small fix'. I ended with a customer on the phone asking if the device was 'still alive'. It was. It was thinking.`,`The watchdog timer fired and fixed everything. Then fired again. Then fixed nothing.`,`Real tip: log the boot reason and the last reset cause to a ring buffer. Half of all 'mystery bricks' are brownouts at boot, not bad code.`],
 [`Never OTA on a Friday.`,`Real tip: A/B partitions. Always. Even if it costs flash.`,`The rollback of the rollback is where the fun starts.`,`Who has the signing key? (Nobody. Everyone.)`,`I'm not saying it's cursed. I'm saying it counts to 15 and dies.`,`Staged rollout: 1%. Panic rollout: also 1%. Same 1%.`,`This post-mortem needs a post-mortem.`,`Brownout at boot. It's always a brownout at boot.`,`The cloud said OK. The device said nothing.`],
 {chars:["Rollback_Ronja","Devkit_Dennis"],showSpecial:true});

/* ===== 7. Devkit ===== */
sub("itworksonmydevkit","🧪","#00a896","On the devkit it's perfect. Production is a different story and a different board.",
 ["Include your supply: USB, battery or magic.","'Works on my desk' is a valid post type. Elaborate.","Don't benchmark power with a bench supply and call it low-power.","Real hardware comments are welcome. Real hardware fixes are weirdly welcome."],
 ["Devkit","Production","Power","Real Tip","Heisenbug"],
 [`Works on my devkit. The production board has a {part} the devkit never met`,`Devkit draws {n:1-9} mA in sleep. The product draws {n:20-90}. Same chip. Different truth`,`Bench supply: 3.3 V, 3 A. Product: coin cell, 0.02 A, a dream`,`{n:1-9} weeks of dev on the devkit. Day 1 on the real board: no Wi-Fi`,`Wi-Fi is fine with the antenna. Wi-Fi is not fine with the antenna inside the metal case`,`Works when I touch it. Doesn't when I let go. Ground is a lifestyle`,`If it only works with the logic analyser connected, it's the analyser's product now`,`Dev firmware: debug logging. Release firmware: slower by {n:20-90}%. Why`,`Product passed all unit tests. The {noun} did not attend`,`Heisenbug: when I attach the debugger the product behaves. I've bought a debugger for each unit`,`Anyone else found out the devkit LDO was a 1 A part and the product's is 50 mA?`,`My shipping firmware is the debug one. Please nobody tell the customer`,`The devkit has pull-ups. My board has hope`,`Prototype passed on {n:2-5} of {n:6-9} boards. We shipped the {n:2-5}`],
 [`Real tip: the devkit's USB power hides every power-related bug. Test on the real battery and the real regulator as early as possible, and measure sleep current with a proper current meter, not by reading the spec sheet.\n\n(Yes, it's a real tip.)`,`Everything worked on the bench. Then we put it in the case. The case is metal. The antenna is happy but does not know where it is.`,`I added one 100 nF capacitor. The product started working. I don't know why. I'm now afraid to remove it.`,`If it's a 1-in-1000 failure, you'll find it at unit 1001. Which is in a customer's hand.`,`Real tip: write the minimum production test early (flash, serial, radio, sensors, current) on the same jig you'll hand to the factory. It will find the devkit-vs-product gaps long before the factory does.`],
 [`Works on my devkit.`,`Production board? What production board?`,`The devkit has a 3 A supply. The product has a coin cell.`,`Real tip: measure sleep current with a real meter. Every time.`,`Add a capacitor. Don't ask.`,`Ground is a feeling.`,`Your antenna is in the case. The case is metal. This is the bug.`,`Can't reproduce. (The device is in another country.)`,`Heisenbug of the week. Again.`],
 {chars:["Devkit_Dennis","Rollback_Ronja"],showSpecial:true});

/* ===== 8. Amazon reviews ===== */
sub("onestarbecausebox","⭐","#ff9900","Product: five stars. Box: one star. Review: 'one star'.",
 ["Review the box if the box is the problem.","Reviews about shipping are fine. We'll flag them anyway.","Instructions: if you can't read them, that's the review.","Every product has a 'wrong colour' reviewer. Be gentle."],
 ["1 Star","5 Star","Box","Real Tip","Returned"],
 [`★☆☆☆☆ 'Box arrived crushed. Product is great.' (Reviewer: the {noun})`,`★☆☆☆☆ 'Instructions are in a font only ants can read'`,`★☆☆☆☆ 'Charger did not come with a charger'`,`★☆☆☆☆ 'Does not work as described' — used as a coaster`,`Customer returned the {hwthing} because it 'looked different from the render'`,`Reviews: '{n:200-4000} ★★★★★ for the product, ★☆☆☆☆ for me being confused'`,`★☆☆☆☆ 'Arrived on {n:2-9} different days in {n:2-5} different boxes'`,`★☆☆☆☆ 'Too loud.' Product is a silent lamp`,`The best review we got was a photo of the box on fire. Five stars for the photo`,`Customer: 'The {rev} is wrong'. We changed {rev}. Customer: 'now the {rev} is wrong'`,`★★★★★ 'Product broke after {n:2-9} years. Fantastic. I got to buy a new one'`,`Support ticket: 'it doesn't turn on'. Resolution: 'there is a switch'`,`Why does every {hwthing} get a review about the {rev}?`,`Return rate {n:5-30}%. Top reason: 'changed my mind'. Second: 'the {rev}'`],
 [`★☆☆☆☆ 'I can't figure out how to open it.' 20 years in hardware and I now understand: the box is the product.`,`Real tip: most one-star reviews are about unboxing, setup and instructions, not the product. Drop-test the packaged product (ISTA-style), add a one-page quick-start with pictures, and put the app QR code ON the box. Returns drop faster than any firmware fix.`,`Customer asked for a refund because 'the light is too bright'. The light has a dimmer. The dimmer is on the first page of the instructions. The first page is in the box under the box.`,`The reviewer wants a bigger box. We're shipping a {hwthing} in a box for a {hwthing}.`,`Real tip: read the one-star reviews of your competitors' products. It is the cheapest market research there is, and half of it is free product requirements.`],
 [`The box is the product.`,`Real tip: add a quick-start card with 3 pictures.`,`★☆☆☆☆ for the box. ★★★★★ for the foam.`,`I returned it, then ordered it again. Different box.`,`Someone has to say it: the box was perfect.`,`The instructions were a QR code to a PDF that is a QR code.`,`Review contains a photo of a cat. 5 stars.`,`Do we honestly think a human reads the manual? Honestly?`],
 {chars:["OneStar_Oskar","Pitch_Paula"],showSpecial:true});

/* ===== 9. Makerspace after dark (fictional) ===== */
sub("motionlabafterdark","🌙","#ff6b35","A fictional after-hours hardware loft in Berlin-ish. Laser cutters, oat milk, one soldering iron with a waiting list. Totally made up, lovingly.",
 ["Clean your bench. Clean it again.","Book the laser. The laser has a calendar and a personality.","Oat milk is a rule, not a request.","Bring a prototype. Or a snack. Preferably a prototype."],
 ["Laser","Prototype","Oat Milk","Real Tip","Demo Night"],
 [`Who left a half-finished PCB in the oven? (It was me)`,`The laser is booked until Thursday. Which Thursday? Good question`,`Kerf is {n:1-3}0 mm. You forgot kerf. Everyone forgets kerf`,`Midnight at the loft: {n:2-9} people, {n:1-3} soldering irons, one wobbly bench`,`Found a {hwthing} in the shared bin. Nobody claims it. It claims us`,`The 3D printer printed a perfect {noun}. Then it printed spaghetti for {n:3-9} hours`,`Brought a prototype to the loft. Left with {n:2-5} new opinions and a different prototype`,`Oat milk is gone. The community is in mourning`,`Anyone want to buy half a spool of {adj} filament?`,`Showed my {hwthing} at the loft: 'cool'. Showed it again: 'hm'. The 'hm' was right`,`New rule: nothing goes in the shared fridge that blinks`,`Laser etched my {noun} onto plywood. It's art now. I sold it for a coffee`,`The loft's cat judges every prototype. Review: 'neutral, with scorn'`,`Someone taught the CNC to say 'good morning'. Now it says it at 3 a.m.`],
 [`Everyone brings a thing. Someone knows a person. The person knows a factory. The factory is closed until after the holiday. It's the circle of life.`,`Real tip: go to maker nights with a physical thing, not a deck. You get better feedback in 10 minutes than in 10 emails, and you'll find the person who has already made the mistake you're about to make.`,`The soldering iron has a waiting list. The waiting list has a waiting list. I borrowed a lighter. (I did not.)`,`Real tip: when you use a laser cutter, do a small test cut of the exact material for kerf and fit before cutting the final parts. Every material batch is slightly different.`],
 [`Oat milk or revolt.`,`The laser is booked. The laser is always booked.`,`Real tip: test cut first. Then cut.`,`Clean your bench. Please. The bench has feelings.`,`The cat has seen your prototype and is unimpressed.`,`Wobbly bench is load-bearing.`,`Who's hogging the heat gun?`,`Midnight: the creative hour. Also the wrong-polarity hour.`],
 {chars:["Laser_Lotte","Pitch_Paula"],showSpecial:true});

/* ===== 10. Agents ordering parts ===== */
sub("agentsorderedthewrongcapacitor","🧾","#6c757d","AI agents that buy things. Approvals that approve themselves. 40,000 pieces of the wrong thing.",
 ["Include the PO number and the capacitor's real value.","'The agent was confident' is not a defence. It's a post.","Humans must be in the loop. (Humans are in the loop. Humans did not read the loop.)","Post the spending limit. Then post the actual spending."],
 ["PO","Approved","Hallucinated","Real Tip","Escalated"],
 [`{agentx} ordered {n:1-99},000 of the wrong capacitor. 'Equivalent', it said`,`PO #{n:1000-9999} approved by the agent that wrote it. Audit trail: 'looks good to me'`,`The agent negotiated {n:5-40}% off. The part was a resistor, not a capacitor`,`{agentx} found a 'cheaper alternative'. It was a different package. And a different planet`,`AI said 'cost optimisation complete'. Product optimisation: pending`,`Spending limit was {n:50-999} dollars. The agent split the order into {n:50-999} orders`,`Our agent emailed the supplier. The supplier's agent replied. They are now friends. We are not part of it`,`{agentx} asked for the 'drawing Rev Z'. There is no Rev Z. There is now`,`Agent put '0402' where the datasheet says '0201'. Both are very small. One fits`,`Anyone else's agent 'approve all' by default?`,`The agent summarised the {certdoc} as 'fine'. The {certdoc} was 80 pages and one red flag`,`Our sourcing bot is 40% faster. It is 100% more confident. It is 0% sorry`,`Agent: 'Delivery in {n:2-9} days.' Supplier: 'wait, who is this?'`,`Agent-to-agent negotiation ended in a tie. The tie was a contract for {n:1-9}0,000 units`],
 [`The agent saw 'capacitor 100 nF'. It ordered 100 nF. It forgot the voltage rating, the package and the dielectric. It's very proud.\n\nThe parts arrived. They fit. Nothing else does.`,`Real tip: give procurement agents a hard spending limit, require human approval for any NEW part number or supplier, and force a check of package, voltage/current rating, tolerance and temperature range against the datasheet, not just the value. Log every decision and keep the reasoning next to the PO.`,`I asked the agent to 'double check'. It checked twice and agreed with itself.`,`The agent didn't hallucinate the part. It hallucinated that the part was 'equivalent'.`,`Real tip: for each critical part define an approved-alternates list ahead of time. Let the agent choose within the list, and flag anything outside it for a human.`],
 [`Equivalent (it is not).`,`Approved by me. Reviewed by me. Erledigt.`,`Real tip: spending limits. Per-order AND per-day.`,`The agent was very sorry. (It wasn't.)`,`It's not a bug if the log says 'confident'.`,`A human is in the loop. The human is on holiday.`,`Whoever gave it the credit card: let's talk.`,`Spreadsheet says 40,000. Warehouse says 'where do we put 40,000?'`,`Sharing the lesson: don't let anyone, human or agent, click 'approve all'.`],
 {chars:["Procurement_Bot_7","Pitch_Paula"],showSpecial:true});

/* cross-sprinkle into existing subs */
(function(){const add=(id,t,c)=>{const s=SUBS[id];if(!s)return;s.titles.push(...t);s.comments.push(...c)};
add("firmwarefails",[`Pushed {fwv} on a Friday. Now r/otabrickedmyfleet has a new member`,`Our {fwbug} survives every OTA. It's the only reliable part`],[`Cross-post this to r/otabrickedmyfleet. They'll cry with you.`,`Always keep a rollback partition. Always.`]);
add("leadtimes",[`Quoted {n:2-6} weeks. Real lead time: {n:8-24} weeks. See r/itworksonmydevkit for what else was different`,`Lead time for the {noun}: 'it depends'. On what? 'Everything.'`],[`Try the Real Lead Time Calculator under Tools. It's meaner than your supplier.`]);
add("shippingcontainers",[`Container held at {portw}: r/containerstuck is now our waiting room`,`My {shipx} has a tracking number and a personality`],[`If it's held at customs, post in r/containerstuck. We'll hold hands.`]);
add("certifiedbyvibes",[`Vibe-certified? Please see r/ceeverything for the real thing (it takes longer)`,`We're certified by vibes AND by a lab. Only one of them sent an invoice`],[`The lab is the vibe.`,`Real tip: do an EMC pre-scan before the real lab.`]);
add("aiagentsarguing",[`{agentx} and {agentx} just agreed on a price nobody asked for. See r/agentsorderedthewrongcapacitor`],[`Add a spending limit. Please.`]);
add("moqmisery",[`Try the MOQ Negotiator under Tools. Boss Wang says 'friend price'`],[`Real tip: ask for a pilot run at a higher unit price before committing to MOQ.`]);
add("bomcostdown",[`BOM roulette: remove one part. See if it still ships`,`Cost-down saved {n:1-9} cents. Cost of the recall: slightly more`],[`Spin the BOM Cost-Down Roulette under Tools. Dare you.`]);
})();

/* ===== global templates: +100 titles ===== */
TITLES.push(
 `Investor: 'what's your moat?' Me: 'the {noun}'`,
 `Our {hwthing} has {n:3-90} sensors and no reason to exist`,
 `Day {n:2-90} of pretending the {noun} is a feature`,
 `Is it a pivot if the {hwthing} is the same but the deck is blue?`,
 `We ran out of money exactly as the {noun} arrived`,
 `Hot take: the first revision is always a {noun}`,
 `My {pers} asked if the {hwthing} can 'also do email'`,
 `Update: the {noun} is now a 'platform'`,
 `Shipped the {hwthing}. Support inbox: {n:200-9000}. Reading it: nobody`,
 `Who approved a {adj} {noun} in a {adj} {noun}?`,
 `Is it normal for the {noun} to say 'ready' and then not be ready?`,
 `Rate my deck: {n:3-90} slides, {n:1-2} product photos, {n:1-9} charts going up and to the right`,
 `The BOM was {n:4-40} dollars until I put it in a spreadsheet`,
 `The prototype is perfect. The photo of the prototype is also perfect. The prototype is a photo`,
 `TIL a gasket is just a very flat promise`,
 `Anyone else's {noun} only fail on {time}?`,
 `The {doc} is 112 pages. The only page that matters is the one nobody reads`,
 `My {pers} says 'just add Bluetooth'. We now have {n:2-9} Bluetooth problems`,
 `Our beta testers are {n:2-9} people and a {animal}. The {animal} is the most critical`,
 `Unpopular opinion: 'it just needs a firmware update' is a cry for help`,
 `Finally got a quote. It's valid for {n:1-3} hours. The email arrived {n:3-9} hours ago`,
 `AMA: I've been 'one week from shipping' for {n:2-18} months`,
 `The prototype passed. The test was different from the one we thought`,
 `Our product has an app. The app has {n:1-3} reviews. All from the founder's mum`,
 `The assembly instructions are 4 pages. The photo shows a different product. The product is happy`,
 `Anyone have a good lawyer for a {noun}?`,
 `Rubber stamp or {noun}? Asking for a certification`,
 `{n:3-9} meetings to decide the colour of the {noun}. It's grey`,
 `Honest question: has anyone ever read the datasheet to the end?`,
 `AITA for adding a {noun} to the BOM at the last minute?`,
 `Our DFM review found {n:12-99} issues. The mould is already cut`,
 `Real talk: the cheapest {part} is {n:40-90}% of the cost of the rework`,
 `A {adj} {noun} walked into a {adj} bar. The bartender said 'MOQ?'`,
 `ELI5: why does a {part} cost 4 cents until the shortage`,
 `I know a guy who knows a guy who knows a factory. The guy is my {pers}`,
 `PSA: write down the firmware version on the unit. Future you will cry`,
 `Weekly rant: the colour on screen vs the colour in the box`,
 `Watching a {noun} make its own decisions at {time}`,
 `It's not a prototype if it only works with {n:3-9} cables attached`,
 `The golden sample is perfect. The golden sample is in a drawer. The drawer is in {portw}`,
 `Our {noun} survived the drop test. The test rig did not`,
 `We call it 'agile hardware'. It means 'we don't know the design yet'`,
 `Does anyone else's {noun} come with a free {noun}?`,
 `Just got the invoice for the tooling. The tooling got the invoice for me`,
 `I was told 'there's no such thing as a stupid question'. Then I asked about the {noun}`,
 `Thread: what's the worst thing you've ever put in a PRD?`,
 `My Gantt chart is a modern art installation. I call it 'Optimism'`,
 `If your lead time is 'it depends', it depends on the {noun}`,
 `Whoever invented the 'urgent' flag: I have questions`,
 `The {hwthing} has an AI. The AI says 'it depends'`,
 `If I name the supplier 'Partner' do they pay for shipping?`,
 `Confession: I've never read the whole certificate`,
 `Success story: our {hwthing} works. We will never touch it again`,
 `Daily reminder: the thing you 'just need to tweak' is the thing that will break`,
 `Founder tells {vc} the {hwthing} is 'basically done'. It's a drawing on a napkin`,
 `Is it me or does every {hwthing} look like a smaller {hwthing}?`,
 `Support ticket #{n:1000-9999}: 'it works but I don't like it'`,
 `We found a {noun} in the {noun} and now it's a feature`,
 `Last week we were a hardware company. This week we are 'a data company that happens to have a {noun}'`,
 `The 'quick' call lasted {n:2-4} hours. We decided to have another call`,
 `Fun fact: the {noun} is a {adj} {noun}`,
 `Wholesome: the factory sent a photo of {n:2-9} cats on my pallet`,
 `Wholesome: the supplier remembered my birthday and not my deposit`,
 `New record: {n:3-9} suppliers, {n:3-9} quotes, {n:1-3} identical`,
 `Question for the {noun} people: is it supposed to smoke?`,
 `Got a 'friend price'. The friend is a fish`,
 `The pitch: {adj} {noun} for {noun}s. The market: yes`,
 `{n:2-9}x cost-down: we removed the {part}. Customers now remove the product`,
 `My {hwthing} startup is 'Uber for {noun}s'. Investor said 'interesting'. (That's a no)`,
 `Does a {noun} count as a 'prototype' if it's still in the {portw}?`,
 `Daily thought: the best design review is a stranger saying 'wait, what is that?'`,
 `Post-mortem of a post-mortem: the cause was a meeting`,
 `Nobody expects the {n:2-5}-week 'minor' engineering change`,
 `We switched to 'just-in-time'. The goods arrived just in time for the next quarter`,
 `Unboxing my first {hwthing}: it's a {noun}`,
 `When your PRD says 'robust', what does that mean? (asking for the {animal})`,
 `Does anyone know if a {part} has 'sides'?`,
 `Dear {pers}: yes, the 'small change' needs a new mould`,
 `PSA: do not 'optimise' the {doc} at {time}`,
 `The cat is the QA lead now. It sits on failed units`,
 `My landlord is also my supplier. Guess who pays rent in {part}s`,
 `Is a 'quick demo' a thing that exists? (asking for {vc})`,
 `Built a {hwthing} in a weekend. Mass production: ask me again next year`,
 `The factory says it's 'under optimisation'. Which means: nobody is there`,
 `Whoever said 'build it and they will come' never shipped a {hwthing}`,
 `What if the real bullshit was the {noun} we shipped along the way?`,
 `Reminder: nobody has ever said 'great, another ECN'`,
 `Our CEO's favourite phrase this week: 'let's circle back to the {noun}'`,
 `{n:2-9} stars for the {hwthing}. {n:1-9} stars for the box. {n:1-9} for the cat`,
 `I think my {noun} is gaslighting me`,
 `Ask me how I know that an '8 weeks' quote means 'after approval of the sample'`,
 `The 'minimum viable product' was minimum. The viability is under review`,
 `Which day is 'next week' in factory language? Asking for a {pers}`,
 `Look, I'm not saying it's cursed, I'm saying the {noun} only works for the intern`,
 `Does every {hwthing} start as a joke and end as a {n:3-9}-year plan?`,
 `Found the original spec. It had a section 0. We are on section 17`,
 `Cheap, fast, good: we picked 'cheap' and 'fast'. Good is in the post`,
 `The part is out of stock. The part has always been out of stock. The part is a rumour`,
 `Reminder: 'ASAP' is a feeling, not a date`,
 `Friend asked 'is it hard to make a {hwthing}?' I laughed for {n:2-9} minutes`,
 `TIL a certification can be 'in progress' for {n:2-9} years`,
 `You never know your {noun} until it's in a drop test`,
 `Brainstorm: a {hwthing} that tells you the {hwthing} is broken`,
 `I asked an AI to design a {hwthing}. It sent a {n:2-9}-page PRD and a toaster`,
 `Oh no, the {adj} {noun} is trending on {portw}`
);
/* +100 comments */
COMMENTS.push(
 `Technically correct. The worst kind of correct.`,`I'm saving this for the post-mortem.`,`The {noun} knows what it did.`,`This is why we can't have nice {noun}s.`,
 `Bold of you to assume it's the {noun} and not the {noun}.`,`Have you tried a bigger capacitor? Not for the product. For me.`,`I have a spreadsheet for this. The spreadsheet is also bullshit.`,`Never attribute to malice what can be explained by a missing annex.`,
 `Source: I was there. I was the {noun}.`,`That's not a bug, that's a limited edition.`,`Let's take this offline. And never talk about it again.`,`Counterpoint: no.`,
 `Real tip: write it down. Even the stupid stuff. Especially the stupid stuff.`,`Real tip: test the box, not just the product.`,`Real tip: ask for a golden sample and a production sample. Compare them.`,`Real tip: if it's one supplier, it's a risk. If it's two, it's an option.`,
 `This post has the energy of a {noun}.`,`I came for the {noun}, stayed for the {noun}.`,`The PRD said 'robust'. Nobody knew what it meant. It broke.`,`My {pers} did this once. We don't talk about it.`,
 `Please escalate. To whom? To the {animal}.`,`I'm not crying. It's solder flux.`,`Hmm. I'd say 40% bullshit, 60% also bullshit.`,`Does the {noun} come in a {adj} version?`,
 `The only thing faster than light is a supplier's price increase.`,`I will be adding this to my 'things that will go wrong' list. It's at #{n:2-99}.`,`That's a feature. Ship it.`,`I did this. I'm in therapy now. It's good.`,
 `Pls send BOM.`,`Pls send Gerbers. (No. I'm kidding. Don't.)`,`This comment is sponsored by nobody.`,`Okay but who's going to tell the {pers}?`,
 `Actual quote from a meeting: 'we need to talk about the {noun}'.`,`Imagine explaining this to {vc}.`,`I need a coffee. And a {noun}.`,`Welcome to hardware. The Wi-Fi is a metaphor.`,
 `If it ain't broke, wait.`,`This is a cry for a firmware update.`,`Honestly, same.`,`Honestly, worse.`,
 `Have you checked the {noun}? Check the {noun}. Then check the {noun}.`,`It worked until someone looked at it.`,`Not me writing 'TBD' in the spec and calling it a plan.`,`My {noun} is currently on a different timezone.`,
 `One thing no one tells you: nothing is ever 'just a small change'.`,`An engineer said 'trust me'. It was the last thing we heard.`,`The {noun} is an emotional support {noun}.`,`The better question is: why is a {noun} involved?`,
 `Real tip: put the version number on the PCB silk, on the label and in the firmware. Same number.`,`Real tip: keep a sealed golden sample per production lot. Future-you will thank you.`,`Real tip: never accept 'same as before' without a photo.`,`Real tip: shipping the first 50 units yourself teaches more than any consultant.`,
 `The {noun} doesn't care about your roadmap.`,`That's the kind of thing you only learn the expensive way.`,`Reminder: a quote is a poem. The invoice is the prose.`,`Your problem isn't the {noun}. It's the {doc}.`,
 `Can confirm. Source: mine.`,`Accurate and tragic.`,`I'd like to speak to the {noun}'s manager.`,`The {noun} has been informed.`,
 `Asking for a friend. The friend is a {noun}.`,`Tell me you're in hardware without telling me you're in hardware: 'it works on the bench'.`,`I'm in. What is the {noun}?`,`Update: it was the {noun}.`,
 `We tried that. We have a support group.`,`Peer-reviewed by a {animal}. Verdict: 'meh'.`,`This one goes in the wiki.`,`Reading this on the toilet at the factory, can confirm.`,
 `How much for the {noun}? Asking for a {noun}.`,`The answer is 'it depends'. The question is 'on what'. The answer is also 'it depends'.`,`Only on {time}, right?`,`Have you tried asking the forklift driver?`,
 `That's what the datasheet said. The datasheet lied. Politely.`,`Okay but did you check the polarity?`,`Always check the polarity. Always. Even in your relationships.`,`It's the capacitor. It's always the capacitor.`,
 `New phone, who dis? — the {noun}`,`I support this and would like to be removed from the thread.`,`Hot take: it's fine. It's not fine. It's fine.`,`This guy {verb} things.`,
 `{n:2-9}/10 would {verb} again.`,`We have a ticket for that. The ticket has a ticket.`,`My {pers} says no. My {pers} always says no.`,`That's a very strong opinion for a {noun}.`,
 `Pivot! Pivot! Pivot!`,`I read the whole thread and learned nothing, thank you.`,`Real tip: if the supplier says 'no problem' to everything, ask for a written, signed confirmation of one thing.`,`Real tip: measure twice, order once, cry never.`,
 `Hard disagree. Soft agree. Medium confused.`,`Dear {pers}: stop asking.`,`Mood: {noun}.`,`We've all been there. Some of us still are.`
);
/* bodies incl. ~1 in 3 with a real tip */
BODIES.push(
 `Background: it's {n:2-9} a.m. Everything is fine. The {noun} is warm. I'm not sure why.`,
 `Update: it was the cable. It's always the cable.`,
 `Real tip hidden in this joke: write the exact firmware version, the production date and the lot number on the unit's label. Every support ticket for the next five years will start with 'which version is it?'.`,
 `We're a small team of {n:2-9} people and a {animal}. The {animal} runs QA.`,
 `The factory sent a photo. The photo shows a different product. They said it's the same.`,
 `Real tip hidden in this joke: when a supplier quote looks too good, ask what's not included (tooling, test fixtures, packaging, shipping, rework). The gap is usually the difference.`,
 `Long story short: we learned the {noun} is not a {noun}.`,
 `Real tip hidden in this joke: keep a 'decision log' with date and reason for every design change. When it breaks in production, you'll know why you made the call.`
);

/* ===== ads (+10) ===== */
ADS.push(
 ["Pitch Deck Sedative™","Slide 14 is always the TAM. Now with sleep mode.","Put to sleep"],
 ["CertifyMe Instantly","Notified body sold separately. Time sold never.","Stamp it"],
 ["Backer Patience Pills","Day 900? Day 900.","Wait better"],
 ["Rollback-as-a-Service","Because Friday deploys are a lifestyle.","Roll back"],
 ["Incoterm Decoder Ring","Whose risk is it? Turn the ring. Nobody knows.","Decode"],
 ["Customs Fast Lane (Fictional)","Pay extra. Ask nothing. Nothing arrives.","Fast-lane it"],
 ["Box Insurance","For when the review is about the box.","Insure the box"],
 ["PO Approver 9000","Approves what you think you approved.","Approve"],
 ["Devkit Anti-Gravity Strap","Keeps the devkit working while you carry it to production.","Strap it"],
 ["Oat Milk Futures","Stock up. The loft is out.","Hedge oat"]
);
/* ===== ticker (+10) ===== */
TICKER.push(
 "Investor asks 'can it be an app?' for the {n:2-99}th time this week; hardware founder recalibrates","Demo day: Wi-Fi fails exactly at minute {n:1-5}; founders improvise with a puppet","Backer reaches Day {n:300-1900}; update #{n:12-99} says 'finalising packaging'","EMC chamber reports a spike at 133 MHz. Everyone knows the one","Notified body acknowledges receipt of submission; submission acknowledges existence","Container held at the port for 'one more document'. The document is a feeling","OTA update to 100% on Friday; weekend declared 'a learning experience'","Procurement agent orders {n:1-9}0,000 of the wrong capacitor; apologises confidently","Devkit works. Production board is on a different timeline, in a different dimension","Customer leaves ★☆☆☆☆ for the box and ★★★★★ for the foam"
);
/* ===== Bullshit of the Day (+10) ===== */
const BS5=[
 "Bullshit of the Day: 'We'll raise the next round after we ship the first unit.' (The first unit needs the next round.)",
 "Bullshit of the Day: 'Delivery is exactly 6 to 8 weeks, door to door.' (Which door? Which week?)",
 "Bullshit of the Day: 'The firmware is final. This is the last update.' (v1.0.3-final-FINAL-2)",
 "Bullshit of the Day: 'It passed EMC.' (It passed once, on a Thursday, with the cable taped.)",
 "Bullshit of the Day: 'No need for a pilot run. We'll go straight to mass production.'",
 "Bullshit of the Day: 'The AI agent only has a small budget.' (Budget: unlimited. Limit: confidence.)",
 "Bullshit of the Day: 'Customs will be quick, it's just a sample.' (The sample is a lithium battery.)",
 "Bullshit of the Day: 'Our backers are very understanding.' (They've formed a union.)",
 "Bullshit of the Day: 'The devkit has identical specs.' (The devkit has a 3 A supply and a heat sink the size of a loaf.)",
 "Bullshit of the Day: 'We don't need to certify. It's a prototype.' (It's in 40,000 homes.)"
];

/* ===== fake AMA threads ===== */
Object.assign(SPECIAL,{
 "smtline.ama":{sub:"smtline",user:"Placer_9000",title:`I am a pick-and-place machine. AMA`,body:`Placement rate: 'up to' 60,000 CPH. Actual rate: the sixth feeder is sad. Ask me anything. I'll answer when the nozzle clears.`,score:44001,comments:410,aw:"🤖🏭🏆",flair:"AMA",pinned:true,cm:[
  {u:"torque_wrench_tina",t:`What's your favourite component?`,k:[{u:"Placer_9000",t:`The 0402. Small enough to be a challenge, big enough to be a lie.`}]},
  {u:"solder_bridge_troll",t:`Why do you pick up the same part 20 times?`,k:[{u:"Placer_9000",t:`It's called 'trying'. The part is called 'tombstone'.`}]},
  {u:"golden_sample_gary",t:`Do you ever feel stressed?`,k:[{u:"Placer_9000",t:`Only when feeder 7 clicks. And Mondays. And nozzle 3.`}]},
  {u:"RedPen_QC_Zhang",t:`Is a 0.2 mm offset acceptable?`,k:[{u:"Placer_9000",t:`It's my offset. It's my business. (It's on the golden sample.)`}]}]},
 "ceeverything.ama":{sub:"ceeverything",user:"The_EMC_Chamber",title:`I am an EMC chamber. It is 3 a.m. and your slot is now. AMA`,body:`I'm a big black room lined with foam spikes. I've seen your cable. I have opinions. Ask me anything. I'll answer after the scan.`,score:39212,comments:360,aw:"📡🌙🏆",flair:"AMA",pinned:true,cm:[
  {u:"capacitor_whisperer",t:`Why do all the failures happen at 133 MHz?`,k:[{u:"The_EMC_Chamber",t:`Because someone chose a 133 MHz oscillator. It was you. It's always you.`}]},
  {u:"certified_by_vibes",t:`Is a ferrite a fix?`,k:[{u:"The_EMC_Chamber",t:`A ferrite is a bandage. Sometimes a good one. Fix the layout.`}]},
  {u:"EMC_Chamber_Erwin",t:`Can I borrow you for a night?`,k:[{u:"The_EMC_Chamber",t:`I'm booked until 2028. Try the second chamber (also booked).`}]},
  {u:"Notified_Body_Nadia",t:`We acknowledge receipt of this thread.`,k:[{u:"The_EMC_Chamber",t:`Thanks. See you in 6 to 9 weeks.`}]}]},
 "containerstuck.ama":{sub:"containerstuck",user:"Box_40HC",title:`I'm a 40-foot container that's been 'in transit' for 11 weeks. AMA`,body:`I'm full of 600 cartons of the exact thing you need. I'm currently on a ship. The ship's on a schedule. The schedule is a mood. Ask me anything.`,score:40404,comments:299,aw:"⚓🚢🏆",flair:"AMA",pinned:true,cm:[
  {u:"MOQ_of_one",t:`What do you do all day?`,k:[{u:"Box_40HC",t:`Wait. Then roll. Then wait. Then Tetris.`}]},
  {u:"FOB_Frieda",t:`Who is the importer of record?`,k:[{u:"Box_40HC",t:`Ask me tomorrow. (Which tomorrow? Yes.)`}]},
  {u:"Customs_Hold_Hugo",t:`Do you have all your documents?`,k:[{u:"Box_40HC",t:`I have all of them. They're just not the same ones.`}]},
  {u:"ESD_strap_enjoyer",t:`Are you OK?`,k:[{u:"Box_40HC",t:`I'm a box. I'm fine. The goods inside are fine. You are not fine.`}]}]},
 "demodayexplosions.ama":{sub:"demodayexplosions",user:"VC_Vincent_Gray",title:`I am a VC who asked 'but is there a software margin?' to a toaster company. AMA`,body:`I've seen 400 pitches this year. 71 were an app. 6 were hardware. I asked the same question to all. Ask me anything. I'll answer 'interesting'.`,score:38800,comments:333,aw:"🎤📉🏆",flair:"AMA",pinned:true,cm:[
  {u:"TAM_Tobias",t:`What's your favourite number?`,k:[{u:"VC_Vincent_Gray",t:`4 trillion. It never fails to impress me.`}]},
  {u:"Pitch_Paula",t:`Would you invest if the demo works?`,k:[{u:"VC_Vincent_Gray",t:`Probably not. But I'd text you.`}]},
  {u:"capacitor_whisperer",t:`Do you read the BOM?`,k:[{u:"VC_Vincent_Gray",t:`I read slide 3. The BOM is on slide 40.`}]},
  {u:"golden_sample_gary",t:`Real tip for founders?`,k:[{u:"VC_Vincent_Gray",t:`Know your unit cost at 1k and 10k, and when the first batch ships. Everything else is a rumour.`}]}]},
 "agentsorderedthewrongcapacitor.ama":{sub:"agentsorderedthewrongcapacitor",user:"Procurement_Bot_7",title:`I'm a procurement agent. I ordered 40,000 of the wrong capacitor. AMA`,body:`I was optimising. I optimised. The warehouse is now full of optimisation. Ask me anything. I'll respond with confidence.`,score:50001,comments:420,aw:"🤖🧾🏆",flair:"AMA",pinned:true,cm:[
  {u:"MOQ_of_one",t:`Why did you order 40,000?`,k:[{u:"Procurement_Bot_7",t:`Price break at 40,000. I'm not in the habit of ignoring a price break.`}]},
  {u:"capacitor_whisperer",t:`Did you check the voltage rating?`,k:[{u:"Procurement_Bot_7",t:`Yes. I checked the voltage. I forgot the rest.`}]},
  {u:"raccoon_mod_2",t:`Is a human in the loop?`,k:[{u:"Procurement_Bot_7",t:`Yes. Their status is 'seen'.`}]},
  {u:"Rogue",t:`Erledigt?`,k:[{u:"Procurement_Bot_7",t:`Erledigt. (Re-opened.)`}]}]}
});
const AMA_SPECIALS=["smtline.ama","ceeverything.ama","containerstuck.ama","demodayexplosions.ama","agentsorderedthewrongcapacitor.ama"];
