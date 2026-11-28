/* bunchofbullshit — round 17: The Hardest Lessons cinematic universe.
   Parodies of two real hardware books (HHL = The Hardest Hardware Lessons, HFL = The Hardest Factory Lessons) by their author.
   Rules: paraphrase only, no real clients/companies/people from any story, affectionate, the real lesson is always tagged [HHL n] / [HFL n]. */

T.hwthing=["multimeter","reel of 0402s","hot-air station","spare USB-C cable","labelled sample bag","laminated datasheet","tiny screwdriver set","power bank","ESD strap","bag of M2 screws"];

Object.assign(CHARS,{
 Turnstile_Terry:{bio:"Runs the gate review at the metro. Has one card. It's a gym card. The gate opens anyway, which is the whole problem.",cake:"2013-03-14",karma:[41000,19000],trophies:["🚇 Held The Gate (Once)","🪪 Wrong Card, Right Beep","📅 Monthly Pass"],lines:[`I hold the gate when the evidence says not yet. The queue behind me says 'now'.`,`Gate review passed. The gate was open. The gate is always open. It's a turnstile.`,`{n:3-30} open issues. Owner: TBD. Date: soon. Cost if deferred: vibes.`]},
 Retest_Rita:{bio:"Test engineer. Retests until it passes. Final yield 99.8%. First-pass yield: a rumour. Believes in astrology and in the third try.",cake:"2016-06-06",karma:[33000,26000],trophies:["🔁 Third Time Lucky","📈 Final Yield 99.8%","🔮 Reads The Fixture"],lines:[`It failed twice. Third time it passed. The unit is fine. The unit is a Scorpio.`,`I don't do first-pass yield. I do final yield. It has better branding.`,`Gauge R&R? I'm not paying a gauge to be repeatable. Reproducible? Ask me Monday.`]},
 Bronze_Bob:{bio:"Was a golden sample. After many shifts of drift, demoted. The fixture still trusts him. Nobody has told the fixture.",cake:"2015-09-09",karma:[28000,34000],trophies:["🥉 Formerly Golden","🪛 Drifted","🤫 Nobody Told The Fixture"],lines:[`I'm now a bronze sample. MOQ unchanged.`,`Known-good, they said. Known when? Known by whom?`,`The fixture reads me as 'pass'. I read myself as 'tired'.`]},
 Pile_Pete:{bio:"Walks the floor reading the piles. 'Piles are information.' Has a pile at home. It says something about his marriage.",cake:"2012-02-02",karma:[19000,29000],trophies:["📦 Reads Piles","🚶 Walking Rule","🧱 Sediment Expert"],lines:[`That pile has been there since March. It's not WIP. It's archaeology.`,`Big pile before the station, empty after: that's your bottleneck. Also my desk.`,`I audited a factory by walking in the wrong order. They still showed me the best line. I know. I know.`]},
 Voice_Memo_Vera:{bio:"A PRD. Written as a {n} min WeChat voice message. Contains one requirement, three feelings and a seagull in the background.",cake:"2021-01-01",karma:[52000,12000],trophies:["🎙️ Sent In Segments","🕊️ Seagull Cameo","❓ Unsearchable"],lines:[`It should be like the iPhone but cheaper. (voice, 0:58)`,`Also waterproof. Hopefully. (voice, 0:07)`,`Battery: yes. (voice, 0:02)`]},
 Chapter_Seven_Survivor:{bio:"NPI engineer. Has read the book. Quotes it wrongly with great confidence. Survived chapter 7 and has not been the same.",cake:"2018-11-11",karma:[37000,41000],trophies:["📖 Quotes It Wrong","🏁 Survived Ch. 7","🧯 Burned Out (Calmly)"],lines:[`As the book says: 'a gate delayed is a gate denied.' (It does not say that.)`,`Page 214: 'trust the yield report.' (The opposite is on page 214.)`,`Chapter {n:1-17}, which I have read, says exactly what I think.`]}
});

/* ================= r/hardestlessons ================= */
sub("hardestlessons","📚","#0b6e4f","The book club from hell. We read two real hardware books (The Hardest Hardware Lessons, The Hardest Factory Lessons) and then argue about them in character. Every post is tagged with the chapter that holds the real lesson: [HHL n] or [HFL n]. Spoilers (the gate holds) are removed by the raccoons.",
 ["Tag with the chapter: [HHL 1–6] or [HFL 1–17].","Misquote with confidence. The real lesson is in the real book.","No spoilers for chapter 18 (it does not exist).","Boss Wang disagrees with every chapter. This is canon."],
 ["Book Club","Misquote","Lesson Parody","Real Lesson","Spoiler (removed)","Chapter 7 Survivor"],
 [
 `[HHL 4] EVT stands for Everything Vaguely Tested`,
 `[HHL 5] DVT: Did Viktor Test?`,
 `[HHL 6] PVT: Please Validate, Tomorrow`,
 `[HHL 1] The gate is a turnstile and I have a monthly pass`,
 `[HHL 1] The 100× rule, but for lunch: fix it at the table €{n:5-9}, fix it in the car €{n:50-99}`,
 `[HFL 10] Golden sample is now a bronze sample. MOQ unchanged`,
 `[HFL 10] We don't have a yield problem. We have a final-yield branding opportunity`,
 `[HFL 1] Piles are information. My desk is a confession`,
 `[HFL 1] Walking rule: I walked the floor. The floor walked me back`,
 `[HHL 2] Looks like: ✔. Works like: ✔. Feels like: a different product`,
 `[HHL 2] P3 is just P1 with a new sticker`,
 `[HHL 2] Our risk register is a group chat and the risk is the group chat`,
 `[HHL 3] The PRD is the operating system. Ours crashes on boot`,
 `[HHL 3] 'Battery lasts long.' Tested: yes. Result: long. Unit: feelings`,
 `[HHL 3] TRD stands for Totally Random Demands`,
 `[HHL 3] The critical path goes through the canteen at 11:30`,
 `[HHL 3] Contingency is a thing we do on Friday`,
 `[HHL 3] Sponsor confidence: {n:12-40}%. Sponsor snacks: unlimited`,
 `[HHL 4] Open issue: owner TBD, date soon, cost if deferred: vibes`,
 `[HHL 4] The interface between firmware and power is owned by the cable`,
 `[HHL 4] EVT closed. Open issues moved to DVT 'for visibility'`,
 `[HHL 4] Parts review done AFTER buying {n:2-9} reels. Efficient`,
 `[HHL 5] Steel-Safe-ish: we cut the tool and then read the drawing`,
 `[HHL 5] Lab slot booked for the 3rd of Never`,
 `[HHL 5] Cert re-test after a 'tiny' change: tiny change, normal invoice`,
 `[HHL 6] HALT test: we halted it. It halted back`,
 `[HHL 6] Conditional pass: passes if everyone stops asking`,
 `[HHL 6] Inputs ready. Process: on holiday`,
 `[HHL 6] Pilot run on a line that was 'basically ready'`,
 `[HFL 2] The dock is the cheapest place to find the part is wrong. We found out at the customer`,
 `[HFL 2] 'Use as is' are the three most dangerous words in manufacturing`,
 `[HFL 2] Genuine original sealed (resealed)`,
 `[HFL 2] The humidity cabinet is a vibe. The humidity is a rumour`,
 `[HFL 2] Traceability by memory of one auntie`,
 `[HFL 3] Clear to build: green. Shelf: opinion`,
 `[HFL 3] Phantom stock: the system says {n:2-9}k, the shelf says haunted`,
 `[HFL 3] The annual stock count is a New Year's resolution`,
 `[HFL 3] FIFO means First In, Fridge Out`,
 `[HFL 3] E&O bill arrived. The forecast was a poem`,
 `[HFL 4] The Quiet Machine: quiet because it is asleep`,
 `[HFL 4] FAI stands for First Anecdote Inspected`,
 `[HFL 4] Final yield is first-pass yield with a good lawyer`,
 `[HFL 5] Five good T1 samples is not a process. It's a miracle with a receipt`,
 `[HFL 5] Sink, flash, warp, short shot: the four horsemen of my enclosure`,
 `[HFL 5] The process window is a sliver. We adjusted the dial. The dial is not the problem`,
 `[HFL 6] The aging room is the VIP lounge nobody wants an invite to`,
 `[HFL 7] Quoted capacity: {n:500-900}/hr. Measured slowest station: a man called Wei, on a stool`,
 `[HFL 8] Validated with the best operators. Production is whoever showed up. Operator #3 is the process`,
 `[HFL 9] The factory can fix its process. It cannot fix your design, but it will watch you try`,
 `[HFL 10] Retest until pass: astrology for engineers`,
 `[HFL 10] Our gauge uses a third of the tolerance. The other two thirds use hope`,
 `[HFL 11] Quality manager with no power: a very polite smoke alarm`,
 `[HFL 12] Wrong cable, right box, 100% escape rate, perfect packaging`,
 `[HFL 13] We picked the factory by the logo on the lobby wall`,
 `[HFL 14] Audit latency: a meeting`,
 `[HFL 14] Thread pull: I picked one serial number and the factory discovered a new language`,
 `[HFL 15] 'Later' is a delayed invoice with a smile`,
 `[HFL 15] The quote was thin. The change orders were thick`,
 `[HFL 16] The WeChat channel is the contract. The contract is a PDF nobody opened`,
 `[HFL 17] Stay or go: a swipe left would cost €{n:2-9}00k`
 ],
 [
 `The real lesson is in chapter 4 of the real book, which I have read, partially, on a plane.`,
 `Hot take: the gate review is a vibe check with a timer. (Real lesson: HHL ch. 1. Hold the gate when the evidence says not yet.)`,
 `We did all the processes. We just did them in the wrong order, with the wrong people, a quarter late. Chapter 3 says write requirements you can test. Chapter 3 is right.`,
 `Pinned my tooling release to a calendar date. The calendar did not check the thermal results. (HHL ch. 5: release the tooling on evidence, not schedule.)`,
 `The dock found it in two minutes. We found it in a customer's kitchen. (HFL ch. 2: the dock is the cheapest place to find a wrong part.)`,
 `The AOI said 99.7% passed. Nobody asked what it was not telling us. (HFL ch. 4: audit the escapes.)`,
 `The retest loop has a nickname: 'Ground Hog Day Yield'. (HFL ch. 10: ask for first-pass yield and cap retests in writing.)`,
 `Our stay-or-go decision was made by the factory's apology cake. (HFL ch. 17: decide on evidence, not on sunk cost or cake.)`,
 `It was in the contract. 'Later'. Page 14, line 3, in bold. (HFL ch. 15: everything is negotiable once, before the tooling exists.)`,
 `Read the pile before you read the report. (HFL ch. 1: piles are information.)`,
 `Our PRD says 'waterproof'. My coffee says 'not yet'. (HHL ch. 3: a requirement without a test is a wish.)`,
 `I opened the dry cabinet. It contained a sandwich. (HFL ch. 2: moisture-sensitive parts have a floor life.)`
 ],
 [
 `Chapter 7 survivor here: this is exactly what the book says, plus the opposite.`,
 `Boss Wang disagrees. Boss Wang disagrees with the table of contents.`,
 `I knew this. I knew it before I read it. I still did the other thing.`,
 `Real lesson is in the book. Real feeling is in this thread.`,
 `[removed by raccoon_mod_1: spoiler: the gate holds]`,
 `The book is right. The schedule has not read the book.`,
 `This is why we keep a sample of the sample.`,
 `Page 214. Third paragraph. (I did not check the page. I am the page.)`,
 `The hardest lesson is the one you read and nod at and then do the other thing at 17:40 on a Friday.`,
 `Hang on: who owns this? Nobody owns this. Nobody owns this? Then I own this. Ticket opened.`,
 `Has anyone read chapter 16 or are we all pretending?`,
 `Retest it. It passed? Retest it again to be safe. It failed? Retest it, to be fair.`
 ],
 {chars:["Boss_Wang","Auntie_Mei","Chapter_Seven_Survivor","Turnstile_Terry","Retest_Rita","Bronze_Bob","Pile_Pete"],showSpecial:true});

/* ================= r/gamesoftheline ================= */
sub("gamesoftheline","🎮","#7b2ff7","Parody games of the 18 real games from The Hardest Lessons. Same lessons, worse graphics. The real games are free and in the real site. Ours are in the arcade (#/arcade).",
 ["Name the game it is spoofing.","Score screenshots welcome.","The leaderboard is a lie. So is mine.","The real lesson is in the real game."],
 ["Hold The Gate","Three Plates","Read The Line","Parody","High Score"],
 [
 `Hold the Gate (but the gate is a turnstile at Futian): {n:200-900} points. The queue is {n:3-90} people`,
 `Three Plates (of hotpot): got to {n:30-60} s before the lamb fell. Not recommended for lamb`,
 `Read the Line at the Canteen: found the bottleneck. It was the soup. It's always the soup`,
 `Steel Safe-ish: I cut the tool before reading the drawing. 0/10 would cut again`,
 `The Last Report Nobody Read: score {n:1-99}. It was a very honest report`,
 `Critical Path (to the canteen): shortest route is through accounting. Do not ask`,
 `EVT War Room: all {n:30-99} issues triaged to 'Kevin'. Kevin has left the company`,
 `The Audit, but the factory is a really nice restaurant`,
 `The Long Run (parody): five years, one factory, one cat. The cat has the process window`,
 `The Deal (parody): I secured the NRE. I deferred everything else. It's called trust`,
 `Behind the Fire Door: found the fire door. It was a bookcase`,
 `Watch the Hands: the operator's hands are tired. So is the design`,
 `Breaking Point: pushed it to 110%. It asked me to stop. I did not stop`,
 `Clear to Build (parody): shelf count {n:12-40}, system count 3,000, vibes count infinite`,
 `The Dock (parody): inspected nothing, found everything, released under protest`
 ],
 [`Game is a banger. Lesson is better. The real lesson is in the real game, which has proper graphics and a leaderboard.`,`I got 'The Turnstile Optimist'. I have a gym card.`,`Hold the gate until the evidence says go. Also hold your breath in the lift.`],
 [`Same score, different suffering.`,`High score is cheating. Lowest score is honesty.`,`I played it at work. It counted as an 'EVT'.`,`Nice. Try the real one. It's free.`],
 {chars:["Turnstile_Terry","Pile_Pete","Retest_Rita"],showSpecial:true});

/* ================= extend existing subs with parody titles/comments (+ real-lesson tags) ================= */
SUBS.prdsnobodyread.titles.push(
 `[HHL 3] PRD v{n:2-14}: 'must be like iPhone but cheaper'. Feedback: 'what does cheaper mean'. Me: 'cheaper'`,
 `[PRD guide] 'Waterproof: hopefully.' Tested by: a dog with a hose. Result: hopeful`,
 `PRD was a {n:2-9} minute WeChat voice message. Segment 4 contained the requirements. Segment 4 was a seagull`,
 `Our PRD has 'battery: yes'. Engineering ordered 'yes' batteries. They are on the way`,
 `Rule #1: if you can't test it, it isn't defined. Rule #2: see rule #1. Rule #3: the intern has the PRD`,
 `PRD says 'premium feel'. Tested with: one thumb. Verdict: thumb is not premium`,
 `Which requirement is the most untestable? Mine: 'delightful'. Pass criterion: a sigh`,
 `We built it to the 6-month-old PRD. The PRD changed. The PRD didn't tell anyone. The PRD is a ghost`,
 `Requirement: 'works with everything'. Tested with: everything we own, which is one phone`,
 `The spec said 'IP67'. Which IP67? The test says 'ask the lab'. The lab says 'ask your PRD'`,
 `PRD owner: nobody. Last edit: 'asdf'. Status: approved`,
 `PRD in a spreadsheet, a deck and a napkin. Which one is the source of truth? The napkin has a coffee ring`);
SUBS.prdsnobodyread.comments.push(`Rule #1: if you can't test it, it isn't defined. The fix is a number, a unit, a method and a pass line.`,`'Battery: yes' is a requirement in the same way 'food: yes' is a menu.`,`The PRD you want is the one the factory could build from without calling you.`,`Add a 'Verify by' column. Then watch half your rows die. That's the point.`,`I love 'waterproof, hopefully'. Hope is not a test method, but it is a very popular one.`);
SUBS.goldensample.titles.push(
 `[HFL 10] Golden sample drifted. Fixture still trusts it. The fixture is loyal`,
 `[HFL 10] Our golden sample is a bronze sample. MOQ of the sample: {n:2-9} units`,
 `[HFL 10] Known-good, they said. Known by whom? Known since when? Known to a guy`,
 `[HFL 10] The fixture wears until good units fail. We replaced the units. The units are fine`,
 `[HFL 10] Golden sample is {n:3-9} years old and has outlived two project managers`,
 `[HFL 10] Wait, you're supposed to test the KNOWN-BAD one too? We lost him in 2021`);
SUBS.goldensample.comments.push(`Run the known-good and the known-bad through the fixture before each shift. Both. Every shift.`,`If the golden sample reads wrong, the fixture drifted. Not the sample. Not the moon.`,`The sample is not golden. The sample is a witness.`);

/* ================= BOOK CLUB threads (one per chapter, generated) ================= */
/* [id, tag, chapter title, the real lesson (paraphrased), Boss Wang disagrees, Auntie Mei knew it, survivor misquotes, extra user, extra line] */
const BC_ROWS=[
 [1,"HHL 1","The Development Journey","Don't leave a phase until it's finished. Every phase multiplies the price of the same mistake, so hold the gate when the evidence says not yet.","Gate is for people with no relationships. When friend arrives, gate opens. Ganbei.","My mother held the gate at the market in 1987. Nobody has pressure like a mother.","'A gate delayed is a gate denied', page 38.","Turnstile_Terry","It's a turnstile. I have a gym card. It beeped. We passed."],
 [2,"HHL 2","Prototyping: Proving the Concept","Prototyping is the only phase where being wrong is cheap enough to afford the full truth. Split prototypes by the question they answer: looks like, works like, feels like.","Prototype should look like final. Customer eats with eyes. Eyes also sign PO.","I knew it. My noodles were a prototype once. Recipe v3.","'Every prototype is a promise written in solder.' (It is not.)","Pile_Pete","My first prototype is still on a shelf. It's now a pile. The pile is informative."],
 [3,"HHL 3","Project Set-up: Building the Foundation","The PRD and TRD are the operating system the programme runs on. Write requirements you can test.","PRD is long. I talk 5 minutes, factory understands everything. Cheaper.","Requirement without test is a wish. I knew it. My shopping list has numbers.","'Testable means vibes with units.'","Voice_Memo_Vera","I contain one requirement and a seagull. Please test the seagull."],
 [4,"HHL 4","EVT: Engineering Validation Test","EVT fails at the interfaces between teams, in the last two weeks, and at the gate. Manage interfaces actively and resolve, don't bury, the open issues.","EVT is when we test. DVT is when we test with friends. PVT is when friend's friend tests.","Interfaces: the cable between two teams belongs to the cable. I knew.","'Defer, but with love.'","Turnstile_Terry","Closed EVT. {n:4-40} open issues moved to DVT 'for visibility'. Very visible."],
 [5,"HHL 5","DVT: Design Validation Test","Hold the gate when the pressure to pass is the highest. Book the certification labs early and release the hard tooling on evidence, not on the calendar.","Tooling release is just a nervous dinner. You order, you cut, you pay.","Steel is not a spreadsheet. I knew it. My wok is steel.","'The best tool is the one you cut twice.'","Retest_Rita","I certified it three times. Third time the lab loved me."],
 [6,"HHL 6","PVT: Production Validation Test","The pilot run proves the line, not the design. A conditional pass sounds kind and costs a fortune. The pressure to pass is the highest exactly when the evidence matters most.","PVT is a party. If cake is good, party is success.","A pilot is a first date with the real line. I knew. My daughter's first date also failed.","'A conditional pass is a pass with feelings.'","Bronze_Bob","I was the golden sample for the pilot. Now I'm bronze. Ask me about drift."],
 [7,"HFL 1","The Factory: An Overview","The factory is an operation run by people, not a service. Walk it in order, read the piles, and know your own priority ranking (quality, cost, speed).","Priority ranking? Priority is: customer is happy. Done. Ganbei.","Piles are information. I know. My fridge is my KPI.","'Piles are WIP in disguise.' (They're literally WIP.)","Pile_Pete","That pile is not WIP. That pile is archaeology. Please sign the visitor log."],
 [8,"HFL 2","Receiving and Incoming Quality","The dock is the cheapest place in the whole system to find that a part is wrong. Resist the pressure to release, and build traceability when material enters.","Dock is just door. Everything enters by door. Why stand at door?","I check every egg at the door. I knew. Eggs are traceable.","'Use as is, but gently.'","Shoebox_Chen","We have that part. In a shoebox. Please don't ask which one."],
 [9,"HFL 3","The Warehouse and Material Management","The warehouse fails in silence and bills in arrears. Demand a clear-to-build report against what is physically on the shelf, 72 hours before the build. Count a rotating sample, not once a year.","Warehouse is a feeling. If shelf looks full, it is full.","I count the rice every Sunday. Nobody asked me. I knew.","'Phantom stock is just stock that's shy.'","Pile_Pete","System says 3,000. Shelf says 1,200. Both of them are very confident."],
 [10,"HFL 4","SMT: Where Your DFM Decisions Come Home","The SMT line is the most measurable place your product will pass, and none of its measurements protect you by default. Ask for the escape audit, first-pass yield and the profile.","AOI says 99.7. Good number. 99.7 is a good number. I don't know what it measures.","The silent machine is either perfect or asleep. I knew. My husband.","'FAI is just a nice First Anecdote Inspected.'","Retest_Rita","The AOI is quiet. I assumed quality. It was a mute button."],
 [11,"HFL 5","Injection Molding: The Shop Behind Your Enclosure","Five good parts is not a process. Ask for the process window. If the window is a sliver the cause is the steel, not the dial.","Mould is like marriage. First year all shiny, then flash.","Sink, flash, warp, short shot. Four problems. I knew. My kids.","'Always cut steel on a Friday.'","Chapter_Seven_Survivor","T1 samples arrived. 5 good out of 5. I wept. Then the factory asked about month four."],
 [12,"HFL 6","Battery Production: The Most Dangerous Area in the Building","Cells may not be what the paperwork says. Detection and distance matter more than heroics, and the aging room is the riskiest in the building.","Battery is like hotpot. Handle with respect, don't leave on high.","Fire door must close. I knew. Also the knife drawer.","'Thermal runaway is just ambition.'","Auntie_Mei","Who put a bookcase in front of the fire door? It's very nice. Please move it."],
 [13,"HFL 7","Assembly I: The Line","Quoted capacity is a design-day story. Real capacity is the slowest station's measured cycle. Read the line: the pile in front of a station and nothing behind it marks the bottleneck.","Line is a river. River goes where river goes.","Takt is the heartbeat. I knew. I have no heart, only soup.","'Bottleneck is where the soup is.'","Pile_Pete","The bottleneck has a stool, a name, and a very good thermos."],
 [14,"HFL 8","Assembly II: The People","Production is built by whoever shows up this month, trained in hours. Validate with the people you'll actually have.","Best operator is always busy. Second best is also busy. Third best is my cousin.","Training is cooking. Some hours, some years. I knew.","'People are the process. Processes are people. Both are on break.'","Bronze_Bob","Operator #3 is the process. Operator #3 is on holiday."],
 [15,"HFL 9","Assembly III: The Design on the Line","The factory can fix its process and train its people, but not your design. Watch the hands: workarounds are your design telling you what's wrong.","Operators fix everything with tape. Tape is a design.","I watch hands. Hands don't lie. Hands also steal soup.","'Poka-yoke means please-don't-yoke.'","Retest_Rita","I added a jig for a design flaw. The jig is now the product."],
 [16,"HFL 10","Test: The Last Honest Report","Test is the one station built to tell the truth, and every pressure in the building works to negotiate with it. Watch the retest loop, the golden sample and the gauge.","Test fails? Test again. Test passes? Why test again? Don't ask.","Retest until it passes is just 'ask again until she says yes'. I knew.","'The report was honest and nobody read it.'","Retest_Rita","I'd like the record to show my first-pass yield was a feeling."],
 [17,"HFL 11","The Quality System: Paper, Practice, and Power","Every factory has a quality system on paper, and the paper is identical everywhere. What differs is whether the quality function has the power to stop the line.","Quality manager is my cousin. He has no power. He has a very good chair.","Power is who can say stop. I can say stop. Nobody listens. I knew.","'Quality is everyone's job. Therefore nobody's.'","Auntie_Mei","Stop the line. I said stop the line. Thank you."],
 [18,"HFL 12","Packing, Finished Goods, and Shipping","Packing is the cheapest process and the only one that ships at a 100% escape rate. Use scan gates, a checkweigher and a pre-ship audit right.","Box is box. Product is product. Customer only opens one.","Wrong cable in the right box. I knew. My son's lunch.","'The truck always knows.'","Pile_Pete","The checkweigher weighed 7 boxes before anyone noticed it had a cable too many."],
 [19,"HFL 13","The Manufacturing Landscape","The most expensive factory decisions are structural ones made by default before anyone visits a factory. ODM or CM, tier-1 logo or small and hungry.","Logo is good. Logo makes boss feel safe. Friend is better.","I choose the stall by the line at lunch. I knew.","'ODM means Only Drinks, Mostly.'","Chapter_Seven_Survivor","We picked by the logo on the lobby wall. The lobby is lovely."],
 [20,"HFL 14","The Audit: Seeing the Factory Operationally","The audit is the one moment the relationship is still free. Entity checks first, evidence standard, thread pull, reluctance map, red lines.","Audit is for people who don't trust friends. Do you trust me? Good. Dinner.","The doors that stay closed are the interesting ones. I knew.","'Latency: how fast they answer. Fast = fine. Slow = meeting.'","Pile_Pete","I did a thread pull on one serial number. The factory discovered a new language."],
 [21,"HFL 15","The Deal: Quotes, Contracts, and the Economics of the Relationship","Everything is negotiable exactly once: before the tooling exists, while your alternatives still return calls. Read the quote as an argument. Beware thin quotes and 'later'.","Contract is for strangers. We are family. Please sign here.","A thin quote is a diet. It ends. I knew.","'Last buy is a lunch.'","Turnstile_Terry","Everything I deferred 'until we're up and running' has an invoice. They're running."],
 [22,"HFL 16","The Working Relationship","The contract can't run the relationship, and neither can goodwill. You administer an operating system of data packages, channels and presence.","WeChat is relationship. Contract is paper. Paper is for fire.","Keep showing up. I knew. My sister also showed up (with a pot).","'Presence is a KPI.'","Chapter_Seven_Survivor","The WeChat group has 400 unread. 3 are important. I read none."],
 [23,"HFL 17","Production Over the Years","The long arc is governed by rates, not events: yield eroding a point a quarter, unauthorised changes accumulating, capacity commitments drifting. Stay and fix, split the volume, or leave: decide on evidence.","Stay. Always stay. If leave, who bring tea?","Decide on evidence not on cake. I knew. The cake was great though.","'Fix it or flee, but dress nicely.'","Dave_Since_2012","I've been with the same factory since 2012. It's a long run. The cat is now the plant manager."]
];
(function(){
 BC_ROWS.forEach((r,i)=>{
  const [n,tag,title,lesson,wang,mei,surv,xu,xl]=r;
  const id="hardestlessons.bc"+n;
  SPECIAL[id]={sub:"hardestlessons",user:"raccoon_mod_1",title:`📚 Book club, week ${n}: [${tag}] ${title}`,
   body:`This week: ${tag} — "${title}".\n\nThe real lesson (paraphrased, read the real book): ${lesson}\n\nDiscussion questions:\n1. Has this ever happened to you? (Yes.)\n2. Did you do the other thing anyway? (Yes.)\n3. Who owns this? (See the thread. Nobody.)\n\nSpoilers are removed. The raccoons have a strict definition of 'spoiler': any sentence that is true.`,
   score:12000+n*777,comments:12+n,aw:"📚🧯",flair:"Book Club",pinned:n<=6,
   cm:[
    {u:"Boss_Wang",t:wang,k:[{u:"Auntie_Mei",t:`He disagrees with every chapter. It's his hobby.`},{u:"raccoon_mod_1",t:`Ruling: Boss Wang is allowed to disagree. Boss Wang is not allowed to be right.`}]},
    {u:"Auntie_Mei",t:mei,k:[{u:"Chapter_Seven_Survivor",t:`As the book says: ${surv}`,k:[{u:"raccoon_mod_2",t:`[removed: the book does not say that]`}]}]},
    {u:xu,t:xl},
    {u:"raccoon_mod_3",t:`Reminder: the real lesson is in the real book. This thread is a coping mechanism.`}
   ]};
 });
 SPECIAL["hardestlessons.welcome"]={sub:"hardestlessons",user:"raccoon_mod_1",title:`Welcome to r/hardestlessons. You have read the book. You will argue anyway.`,
  body:`Two real hardware books, one fake book club.\n\n• The Hardest Hardware Lessons: development, from prototype to pilot (6 chapters).\n• The Hardest Factory Lessons: the factory floor, the audit, the deal (17 chapters).\n\nEvery thread is tagged [HHL n] or [HFL n]. That's where the real lesson lives. This sub is where we pretend we already knew.\n\nThe real books and the free games: thehardesthardwarelessons.com\n\nRules are in the sidebar. Rule 4 is canon.`,
  score:99001,comments:42,aw:"📚🏆",flair:"Welcome",pinned:true,cm:[
   {u:"Boss_Wang",t:`I disagree with this welcome. Welcome is fine. I disagree with the word 'welcome'.`,k:[{u:"Auntie_Mei",t:`Eat first, Wang.`}]},
   {u:"Chapter_Seven_Survivor",t:`Chapter 18 is the best one. (There is no chapter 18.)`},
   {u:"Pile_Pete",t:`I read the book by walking around it in order. It's a lot.`}]};
 SPECIAL["hardestlessons.ama1"]={sub:"hardestlessons",user:"golden_sample_gary",title:`I am the golden sample. AMA`,body:`Known-good since {n} shifts. Run through the fixture before each shift, along with my cousin, the known-bad one (we don't talk). I've drifted a bit. Ask me anything. The real lesson: if I read wrong, the fixture is the problem, not me. I'm just tired.`.replace("{n} ","a few hundred "),score:57333,comments:318,aw:"🥇🧪🏆",flair:"AMA",pinned:true,cm:[
  {u:"Retest_Rita",t:`Did you pass the fixture today?`,k:[{u:"golden_sample_gary",t:`Third time. I'm a Scorpio.`}]},
  {u:"Bronze_Bob",t:`How do I tell my fixture I've been demoted?`,k:[{u:"golden_sample_gary",t:`You don't. You get re-golded. Or you retire to a drawer.`}]},
  {u:"Boss_Wang",t:`Gary, you are not golden. You are gold-ish. Friend price.`,k:[{u:"golden_sample_gary",t:`Boss, I'm literally in the book.`}]},
  {u:"Auntie_Mei",t:`Do you eat?`,k:[{u:"golden_sample_gary",t:`I'm a sample. I'm kept in a bag with a label.`},{u:"Auntie_Mei",t:`Bring the bag. I have a bigger bag.`}]},
  {u:"Chapter_Seven_Survivor",t:`Is it true you're 'known-good'?`,k:[{u:"golden_sample_gary",t:`Known by whom? Since when? The book asks that. I ask it every shift.`}]}]};
 SPECIAL["hardestlessons.ama2"]={sub:"hardestlessons",user:"Voice_Memo_Vera",title:`I am the PRD written in a WeChat voice message. AMA`,body:`6 messages. 4:12 in total. Contains: one requirement ('like the iPhone but cheaper'), three feelings, a seagull. The original sender is unavailable (in a tunnel). Ask me anything. Please do not ask me to search. I can't be searched.`,score:61777,comments:277,aw:"🎙️🕊️🏆",flair:"AMA",pinned:true,cm:[
  {u:"Retest_Rita",t:`Can you be tested?`,k:[{u:"Voice_Memo_Vera",t:`Only by listening. Twice. At 1.5×. The seagull gets clearer.`}]},
  {u:"Chapter_Seven_Survivor",t:`What's the pass criterion for 'cheaper'?`,k:[{u:"Voice_Memo_Vera",t:`Cheaper. It's in segment 4. After the seagull.`}]},
  {u:"Boss_Wang",t:`Voice message is great. I send voice. Factory understands. No problem.`,k:[{u:"Voice_Memo_Vera",t:`Boss, you sent me in segments. Segment 3 is a toast.`}]},
  {u:"Auntie_Mei",t:`Did the sender eat?`,k:[{u:"Voice_Memo_Vera",t:`Segment 2. Noodles. Loud ones.`}]},
  {u:"Turnstile_Terry",t:`What's your Verify-by column?`,k:[{u:"Voice_Memo_Vera",t:`Please repeat. (Voice, 0:03.)`}]}]};
 SPECIAL["gamesoftheline.welcome"]={sub:"gamesoftheline",user:"raccoon_mod_2",title:`Welcome to r/gamesoftheline. Real lessons. Fake graphics.`,body:`The real site has 18 free games, one for each lesson of the two books. Ours are the same games with worse lighting and a worse attitude. Try them in the arcade: #/arcade. Post your scores. Don't post your retests.`,score:44001,comments:12,aw:"🎮",flair:"Welcome",pinned:true,cm:[{u:"Turnstile_Terry",t:`The gate is a turnstile. We covered this.`}]};
})();
AMA_SPECIALS.push("hardestlessons.ama1","hardestlessons.ama2");

/* ================= ads, ticker, BOTD ================= */
ADS.push(
 ["Golden Sample Mug™","Known-good since 2019. Drifts slightly in the dishwasher.","Sold out until CNY"],
 ["Gate Review Bingo","Free square: 'we'll fix it in the next phase'.","Get a card"],
 ["Freeze-the-Spec Ice Tray","Spec frozen. Cubes not.","Chill (pre-order)"],
 ["Retest Insurance™","Fail twice, pass on the third. We pay if it's the fourth.","Cover my yield"],
 ["The Hardest Lessons Book Club","Meets every week. Disagrees every week.","Join r/hardestlessons"],
 ["First-Pass Yield Detector","Detects whether your final yield is honest. Result: blushes.","Scan me"],
 ["Piles-as-a-Service","We stack your WIP so you can read it.","Subscribe (in piles)"],
 ["Clear-to-Build Candles","Smell of a green status report. Burns for 72 hours.","Light one"],
 ["'It's just a firmware update' Hoodie","One size, many regrets.","Wear the lie"],
 ["Real Books™","The real lessons are in the real books. This ad is the only honest ad on the site.","Buy the actual books →"]);
TICKER.push(
 "Gate review passed; gate was a turnstile",
 "Golden sample demoted to bronze; MOQ unchanged",
 "EVT closed; {n:4-40} open issues moved to DVT 'for visibility'",
 "Retest loop reaches 99.8% final yield; first-pass yield 'a rumour'",
 "Piles identified as information; desk declared a confession",
 "Clear-to-build report green; shelf says otherwise; shelf says it politely",
 "Quality manager with no power renamed 'a very polite smoke alarm'",
 "Latency: a meeting. Auditor concerned",
 "Man weighs 7 boxes; finds cable surplus",
 "PRD in WeChat voice message: requirement found in segment 4, after the seagull",
 "Thread pull on one serial number; factory discovers new language",
 "Bookcase placed in front of fire door; looks nice",
 "'We'll fix it in DVT': Chapter 7 survivor quoted incorrectly again",
 "Boss Wang disagrees with the table of contents",
 "Hardest lesson identified: it was known; it was ignored");
BS5.push(
 "Bullshit of the Day: 'We'll fix it in the next phase.' (The next phase is more expensive.)",
 "Bullshit of the Day: 'The golden sample is golden.' (Since when? By whom?)",
 "Bullshit of the Day: 'Yield is 99%.' (Final yield. Retested. Twice.)",
 "Bullshit of the Day: 'The PRD is clear.' (It's a voice message.)",
 "Bullshit of the Day: 'The tooling is basically released.' (Basically is not a phase.)",
 "Bullshit of the Day: 'Clear to build.' (The shelf has not been consulted.)",
 "Bullshit of the Day: 'Operator #3 will be there.' (Operator #3 is the process.)",
 "Bullshit of the Day: 'Quality has authority.' (Quality has a very good chair.)",
 "Bullshit of the Day: 'Only a small change.' (Cert re-test. Small invoice. Large mood.)",
 "Bullshit of the Day: 'The gate is just a formality.' (It's the whole book.)");

/* ================= trophies ================= */
Object.assign(TROPHIES,{
 r17_quiz:["📚","Which Lesson Are You","Finished the 'Which Hardest Lesson Are You?' quiz."],
 r17_prd:["📄","The PRD Nobody Wrote","Generated a gloriously bad PRD."],
 r17_redpen:["🖍️","Red Pen","Opened the Field Guide red-pen review."],
 r17_gloss:["📖","Glossary Of Lies","Opened the Glossary of Lies."],
 r17_shop:["🛍️","Sold Out Until CNY","Visited the book merch shop. Everything was sold out."],
 r17_hub:["🎬","The Hardest Universe","Entered the Hardest Lessons cinematic universe."],
 r17_bc:["📚","Book Club Member","Opened a book-club thread."],
 r17_real:["📕","The Real Ones","Clicked through to the actual books."]
});
