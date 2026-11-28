/* round 15: TERRA HUAQIANGBEI — Nova et Accurata Tabula Mercatus Electronici.
   A stylised (NOT geographic) 16th-century-style atlas of a fantasy electronics market. Style inspired by a tutorial on 16th-century atlas maps.
   Fonts (SIL OFL, self-hosted): IM Fell English, UnifrakturMaguntia, Cinzel. No real map data. */
Object.assign(TROPHIES,{
 atlas_open:["🗺️","Cartographer's Apprentice","Unrolled the atlas of Terra Huaqiangbei."],
 atlas_route:["⛵","Days of Sail (Quoted)","Plotted a voyage of 3+ stops."],
 atlas_golden:["🥇","Golden Sample (Gold, Actually)","Found the tiny golden chip on Mons SEG."],
 atlas_egg:["🥚","Sea of Emptiness, 1 Egg","Found the egg in Mare Vacuum."],
 atlas_moq:["🐙","Hic Sunt MOQ","Read the Kraken's banner."],
 atlas_all:["🧭","Terra Cognita","Visited 20 places on the atlas."],
 atlas_png:["🖼️","Framed It","Downloaded the atlas as a PNG."],
 atlas_you:["🧍","You Were Here","Met the tiny figure in the stall."],
 atlas_cny:["🧧","Mare Vacuum Crossing","Plotted a voyage that hit Chinese New Year."]
});
R9_LINKS.push(["#/atlas","🗺️","Terra Huaqiangbei (Atlas)"]);
function atlasRoute(k){if(k==="atlas"){viewAtlas();return true}return false}

const AT_RSEG=[[[885,150],[850,240],[905,300],[850,385]],[[850,385],[795,470],[795,470],[855,545]],[[855,545],[915,620],[805,640],[780,705]],[[780,705],[755,770],[815,790],[800,870]]];
const atBez=(sg,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*sg[0][i]+3*u*u*t*sg[1][i]+3*u*t*t*sg[2][i]+t*t*t*sg[3][i])};
const AT_STYLE=`.at-reg{font-family:AtCinzel,Georgia,serif;font-weight:700;fill:#4a2f16}.at-min{font-family:AtFell,Georgia,serif;font-style:italic;fill:#3a2a1a}.at-fr{font-family:AtFraktur,AtFell,serif;fill:#3a2412}.at-zh{font-family:"Songti SC",STSong,"Noto Serif CJK SC","Source Han Serif SC",serif;fill:#6b2a1a}.at-pl text{paint-order:stroke;stroke:#ead9ac;stroke-width:3px;stroke-linejoin:round}.at-ring{fill:none;stroke:#a3321f;stroke-width:2;stroke-dasharray:4 3;opacity:0}`;
const AT_LBL={ /* id:[dx,dy,size,anchor] label offsets from the place */
 seg:[0,52,21],ming:[0,34,19],yuan:[0,34,19],via:[0,26,13],terra:[0,6,19],quint:[0,26,14],cista:[0,28,14],libra:[0,26,14],trolley:[0,22,13],wang:[0,26,14],dave:[0,28,14],didi:[0,26,13],resist:[0,28,14],led:[0,40,15],lacus:[0,6,14],cabula:[0,26,13],phone:[0,26,14],portA:[0,24,13],portC:[0,24,13],portD:[0,24,13],bananas:[0,28,14],genry:[0,30,14],vacuum:[0,0,0],kraken:[0,0,0],leviathan:[0,0,0],ebike:[0,0,0],typhoon:[0,0,0],navis:[0,0,0],flumen:[0,0,0]};
const AT_BIG={seg:1,ming:1,yuan:1,terra:1};

function atIcon(p,r){
 const x=p.x,y=p.y;
 switch(p.id){
  case"seg":return atFortress(x,y+34,56,r);
  case"ming":return atCastle(x,y+8,14);
  case"yuan":return atCastle(x,y+8,14);
  case"quint":return atTower(x,y+14,10);
  case"cista":case"dave":case"phone":return atTown(x,y+8,10);
  case"resist":return atHills(x,y+4);
  case"led":{let h="";for(let i=0;i<24;i++){const a=r()*6.28,rr=Math.sqrt(r())*40;const tx=x+Math.cos(a)*rr*1.35,ty=y-4+Math.sin(a)*rr*.7;if(atIn(tx,ty))h+=atTree(f1(tx),f1(ty),f1(5+r()*3),r()<.6)}return h}
  case"cabula":return atCave(x,y+8,20);
  case"libra":return atScaleFig(x,y+10,1.3)+atHouse(x+26,y+8,7);
  case"via":return atBarricade(x-34,y+4,8)+atBarricade(x,y+8,9)+atBarricade(x+36,y+2,8);
  case"trolley":return `<path d="M${x-14},${y-10}h26l-3,13h-20z" fill="#e0cd9a" ${atInk('stroke-width="1.3"')}/><circle cx="${x-8}" cy="${y+7}" r="3" fill="#f1e4bf" ${atInk('stroke-width="1.1"')}/><circle cx="${x+6}" cy="${y+7}" r="3" fill="#f1e4bf" ${atInk('stroke-width="1.1"')}/><path d="M${x-14},${y-10}l-8,-5" ${atInk('stroke-width="1.6" fill="none"')}/><circle cx="${x-5}" cy="${y-14}" r="4" fill="#e8d6a0" ${atInk('stroke-width="1"')}/><circle cx="${x+5}" cy="${y-14}" r="4" fill="#e8d6a0" ${atInk('stroke-width="1"')}/>`;
  case"wang":case"didi":return `<path d="M${x-12},${y-4}h24v6h-24z" fill="#c79a5a" ${atInk('stroke-width="1.2"')}/><path d="M${x-8},${y+2}v8M${x+8},${y+2}v8" ${atInk('stroke-width="1.3"')}/>`+atShip(x+(p.id==="wang"?-4:2),y+20,.38,p.id==="didi",1)+(p.id==="wang"?`<path d="M${x-30},${y-12}l9,-16h9l-3,6h8l-9,16" fill="#e9c24a" ${atInk('stroke-width="1"')} opacity=".0"/>`:"");
  case"portA":case"portC":case"portD":return `<path d="M${x-10},${y-6}h20v14h-20z" fill="#efe1b8" ${atInk('stroke-width="1.4"')}/><text x="${x}" y="${y+6}" text-anchor="middle" class="at-reg" font-size="13">${p.zh[0]}</text><path d="M${x-14},${y+8}v10M${x+14},${y+8}v10M${x-16},${y+13}h32" ${atInk('stroke-width="1.2" fill="none"')}/>`;
  case"genry":return `<path d="M${x-38},${y+8}q10,-24 38,-22q32,0 42,22q-30,9 -80,0z" fill="#e8d493" ${atInk('stroke-width="1.5"')}/><path d="M${x-20},${y-2}l8,8M${x-12},${y-2}l-8,8" stroke="#a8321f" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M${x+2},${y-4}h14v9h-14z" fill="#c79a5a" ${atInk('stroke-width="1.2"')}/><path d="M${x+2},${y-4}q7,-7 14,0" fill="#e0a800" ${atInk('stroke-width="1.2"')}/><path d="M${x+24},${y+2}v-30" ${atInk('stroke-width="1.4" fill="none"')}/><path d="M${x+24},${y-28}l-20,5l15,6z" fill="#2b2118" ${atInk('stroke-width="1"')}/><circle cx="${x+15}" cy="${y-22.5}" r="1.5" fill="#f1e4bf"/>`+atTree(x-30,y-4,5,false);
  case"bananas":return `<path d="M${x-40},${y+6}q8,-26 40,-24q34,0 44,24q-30,10 -84,0z" fill="#e8d493" ${atInk('stroke-width="1.5"')}/><path d="M${x-10},${y-10}q22,-18 34,2q-18,-8 -34,-2z" fill="#f0d54d" ${atInk('stroke-width="1.3"')}/><path d="M${x-14},${y-6}q12,14 40,8" fill="none" ${atInk('stroke-width="1.5"')}/>`+atTree(x+28,y-4,5,false)+atTree(x-26,y-2,5,false);
  default:return ""}}

function atlasSvg(){
 const r=atRng(21),land=atD(AT_COAST),P=Object.fromEntries(ATLAS_PLACES.map(p=>[p.id,p]));
 /* snap harbours to the coast */
 ["portA","portC","portD","didi","wang"].forEach(id=>{const p=P[id],s=atSnap(p.x,p.y);if(s){p.x=f1(s[0]);p.y=f1(s[1])}});
 /* extra exclusion for wave ticks */
 const EX=[[310,150,300],[1470,120,110],[1165,100,260],[1450,500,160],[230,810,140],[640,905,260],[1420,850,130],[190,535,60],[80,320,60],[1090,895,90],[1235,885,70],[232,340,50]];
 const defs=`<defs><style>${AT_STYLE}</style>
 <clipPath id="atLand"><path d="${land}"/></clipPath><clipPath id="atFrame"><rect x="34" y="34" width="1532" height="932"/></clipPath>
 <filter id="atWob" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="atWob2" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="atWash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".007 .01" numOctaves="3" seed="5" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="34" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="3.2"/></filter>
 <filter id="atInkF" x="-2%" y="-5%" width="104%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="atPaperF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="5" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .52  0 0 0 0 .34  0 0 0 0 .13  0 0 0 1.5 -.5"/></filter>
 <filter id="atGrainF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .2  0 0 0 0 .08  0 0 0 1.3 -.55"/></filter>
 <filter id="atFibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03 .6" numOctaves="2" seed="12"/><feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .36  0 0 0 0 .16  0 0 0 1.2 -.55"/></filter>
 <filter id="atB4"><feGaussianBlur stdDeviation="4"/></filter><filter id="atB14"><feGaussianBlur stdDeviation="14"/></filter><filter id="atB30"><feGaussianBlur stdDeviation="30"/></filter>
 <radialGradient id="atVig" cx=".5" cy=".5" r=".72"><stop offset=".5" stop-color="#6b4416" stop-opacity="0"/><stop offset=".86" stop-color="#5a3510" stop-opacity=".32"/><stop offset="1" stop-color="#3f2406" stop-opacity=".7"/></radialGradient>
 <path id="atRiver" d="M885,150C850,240 905,300 850,385S795,470 855,545S805,640 780,705S815,790 800,870"/>
 <path id="atArc1" d="M430,470Q800,330 1190,470"/><path id="atMV" d="M118,340Q210,540 112,740"/>
 </defs>`;
 let h=`<svg id="atsvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" role="img" aria-label="Terra Huaqiangbei, a stylised fantasy atlas of an electronics market. Not to scale, not a real map.">${defs}`;
 /* 1 paper + sea */
 h+=`<rect width="1600" height="1000" fill="${AT.PAPER}"/><g clip-path="url(#atFrame)"><rect x="30" y="30" width="1540" height="940" fill="${AT.SEA}"/>`;
 h+=`<g class="at-f" filter="url(#atWash)" opacity=".55"><ellipse cx="170" cy="520" rx="150" ry="300" fill="#d9c9a0"/><ellipse cx="1450" cy="300" rx="190" ry="220" fill="#8fb0a8"/><ellipse cx="1000" cy="930" rx="400" ry="90" fill="#8fb0a8"/><ellipse cx="500" cy="100" rx="300" ry="70" fill="#a9bfae"/></g>`;
 /* wave ticks */
 let wv="";for(let i=0;i<900&&wv.length<26000;i++){const x=60+r()*1480,y=50+r()*900;if(atIn(x,y)||atIn(x+30,y)||atIn(x-30,y)||atIn(x,y+30)||atIn(x,y-30))continue;if(EX.some(e=>(e[0]-x)**2+(e[1]-y)**2<e[2]*e[2]))continue;if(x>50&&x<570&&y<260)continue;wv+=`M${f1(x)},${f1(y)}q4,-4 8,0t8,0${r()<.5?"t8,0":""}`}
 h+=`<path class="at-f" filter="url(#atWob)" d="${wv}" fill="none" stroke="#5b6a52" stroke-width="1" stroke-linecap="round" opacity=".5"/>`;
 /* coast rings (engraved parallels) */
 h+=`<g class="at-f" filter="url(#atWob2)" stroke-linejoin="round" fill="none"><path d="${land}" stroke="${AT.INK}" stroke-width="36" opacity=".28"/><path d="${land}" stroke="${AT.SEA}" stroke-width="34.8"/><path d="${land}" stroke="${AT.INK}" stroke-width="25" opacity=".4"/><path d="${land}" stroke="${AT.SEA}" stroke-width="23.8"/><path d="${land}" stroke="${AT.INK}" stroke-width="15" opacity=".55"/><path d="${land}" stroke="${AT.SEA}" stroke-width="13.7"/><path d="${land}" stroke="${AT.INK}" stroke-width="6" /></g>`;
 /* land fill + washes */
 h+=`<g class="at-f" filter="url(#atWob2)"><path d="${land}" fill="${AT.LAND}"/></g>`;
 h+=`<g clip-path="url(#atLand)"><g class="at-f" filter="url(#atWash)">
  <rect x="300" y="150" width="1000" height="720" fill="#b9c78f" opacity=".32"/>
  <ellipse cx="690" cy="470" rx="190" ry="140" fill="#d6a948" opacity=".5"/><ellipse cx="1010" cy="440" rx="180" ry="150" fill="#d38a74" opacity=".45"/>
  <ellipse cx="520" cy="330" rx="190" ry="130" fill="#9db27a" opacity=".5"/><ellipse cx="820" cy="700" rx="360" ry="130" fill="#8aa4b6" opacity=".42"/>
  <ellipse cx="420" cy="500" rx="130" ry="190" fill="#b1a0bb" opacity=".4"/><ellipse cx="1180" cy="640" rx="140" ry="120" fill="#d9b86a" opacity=".4"/>
  <ellipse cx="1110" cy="250" rx="140" ry="90" fill="#7fa07a" opacity=".5"/>
  <path d="${land}" fill="none" stroke="#b7863a" stroke-width="30" opacity=".55"/></g>
  <g fill="none" stroke-width="3" stroke-dasharray="10 4 2 4" opacity=".75" class="at-f" filter="url(#atWob)"><ellipse cx="690" cy="470" rx="150" ry="108" stroke="#a9792a"/><ellipse cx="1010" cy="440" rx="150" ry="118" stroke="#b5503b"/><ellipse cx="1165" cy="318" rx="95" ry="70" stroke="#5a2d91" stroke-dasharray="2 5"/></g></g>`;
 /* rhumb lines */
 h+=`<g clip-path="url(#atFrame)">${atRhumb(1420,850,32)}${atRhumb(232,340,16,AT.INK)}</g>`;
 /* land features (ink) */
 let L="";
 /* roads */
 L+=atRoad([[470,520],[560,500],[690,462]])+atRoad([[690,462],[760,520],[840,560],[905,612]])+atRoad([[905,612],[990,640],[1075,668]])+atRoad([[1075,668],[1150,640],[1215,560]])+atRoad([[1010,438],[1100,500],[1215,560]])+atRoad([[610,650],[690,690],[765,715]])+atRoad([[392,392],[450,420],[510,430],[520,520]]);
 /* scatter forest + trees + hills */
 for(let i=0;i<46;i++){const x=340+r()*940,y=190+r()*620;const near=ATLAS_PLACES.some(p=>(p.x-x)**2+(p.y-y)**2<62**2);if(near||!atInland(x,y,26))continue;if(r()<.45)L+=atTree(f1(x),f1(y),f1(4.5+r()*2.5),false);else L+=atMount(f1(x),f1(y+8),f1(10+r()*9),r)}

 /* tiny market stalls along the river banks + woods */
 {const segs=AT_RSEG,bz=atBez;
  const pts=[];segs.forEach(sg=>{for(let k=0;k<22;k++)pts.push(bz(sg,k/22))});
  pts.forEach((q,i)=>{if(i<2||i>pts.length-2)return;const n=pts[i+1],pr=pts[i-1],dx=n[0]-pr[0],dy=n[1]-pr[1],Ln=Math.hypot(dx,dy)||1;
   [-1,1].forEach(sd=>{if(r()<.35)return;const x=q[0]-dy/Ln*sd*(21+r()*5),y=q[1]+dx/Ln*sd*(21+r()*5);if(!atInland(x,y,12)||ATLAS_PLACES.some(p=>p.kind!=="river"&&(p.x-x)**2+(p.y-y)**2<52**2))return;
    const c=["#b8503a","#d9b45f","#5f8a7a","#c9803a"][Math.floor(r()*4)];
    L+=`<path d="M${f1(x-4.5)},${f1(y+3)}h9v-4h-9zM${f1(x-5.5)},${f1(y-1)}l1.5,-4.5h8l1.5,4.5z" fill="${c}" fill-opacity=".75" ${atInk('stroke-width=".8"')}/>`})})}
 [[690,262,40],[985,705,46],[445,640,34],[1225,425,26],[880,300,26]].forEach(c=>{for(let i=0;i<9;i++){const a=r()*6.28,rr=Math.sqrt(r())*c[2],x=c[0]+Math.cos(a)*rr*1.3,y=c[1]+Math.sin(a)*rr*.8;if(atInland(x,y,18)&&!ATLAS_PLACES.some(p=>p.kind!=="river"&&(p.x-x)**2+(p.y-y)**2<48**2))L+=atTree(f1(x),f1(y),f1(4.5+r()*2.5),false)}});
 /* lake */
 L+=`<g class="at-f"><path d="M535,545q18,-22 50,-16t52,16q-8,26 -44,30t-58,-30z" fill="${AT.SEA}" ${atInk('stroke-width="1.8"')}/><path d="M548,552q22,-6 44,0M556,562q18,-5 38,0M570,543q14,-4 30,0" fill="none" ${atInk('stroke-width=".8"')} opacity=".8"/></g>`;
 /* terra incognita: fog */
 L+=`<g opacity=".95"><path d="M1075,318q4,-52 90,-58q86,6 92,58q-6,52 -92,58q-86,-6 -90,-58z" fill="${AT.LAND}" opacity=".9" stroke="${AT.INK}" stroke-width="1.4" stroke-dasharray="2 6" stroke-linecap="round"/>${atCloud(1105,296,26)}${atCloud(1215,350,30)}${atCloud(1160,372,22)}<text x="1165" y="338" text-anchor="middle" class="at-fr" font-size="64" opacity=".28">?</text></g>`;
 /* river (clipped to land) */
 L+=`<g clip-path="url(#atLand)"><g class="at-f" filter="url(#atWob)"><use href="#atRiver" fill="none" stroke="${AT.INK}" stroke-width="17" stroke-linecap="round"/><use href="#atRiver" fill="none" stroke="${AT.SEA}" stroke-width="14.2" stroke-linecap="round"/><use href="#atRiver" fill="none" stroke="#8fb0a8" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/><use href="#atRiver" fill="none" stroke="${AT.INK}" stroke-width=".9" stroke-dasharray="1 7" transform="translate(0,2)"/></g></g>`;
 h+=`<g class="at-f" filter="url(#atWob)">${L}</g>`;
 let ic="";ATLAS_PLACES.forEach(p=>{ic+=atIcon(p,r)});
 h+=`<g class="at-f" filter="url(#atWob)">${ic}</g>`;
 /* hidden golden sample on Mons SEG */
 h+=`<g id="atGold" class="at-pl" tabindex="0" role="button" aria-label="a tiny shiny chip"><circle cx="548" cy="338" r="12" fill="transparent"/><rect x="544.5" y="334.5" width="7" height="7" fill="#d9b428" stroke="#6b4e08" stroke-width=".8"/><path d="M543,336h-2M543,340h-2M553,336h2M553,340h2" stroke="#6b4e08" stroke-width=".8"/></g>`;
 /* sea creatures & ships */
 let S="";
 S+=atKraken(190,770,.82,r)+atBanner(96,880,196,"HIC SUNT MOQ","(quantity: 5,000. yours: 3.)");
 S+=atLeviathan(1476,448,.88);
 [[905,98,150,1,0],[1010,128,120,1,1.5],[1120,92,170,1,3],[1190,132,100,1,4.5],[965,64,100,-1,2.2]].forEach(e=>S+=atEbike(e[0],e[1],e[2],e[3],e[4]));
 S+=atShip(1090,900,1.0,false,1)+atScaleFig(1090,880,1.15);
 S+=atShip(1355,625,.62,true,1)+atShip(1330,300,.5,false,0)+atShip(215,665,.7,false,1)+`<path d="M178,664q18,-6 36,0" fill="none" ${atInk('stroke-width="1.4"')}/>`;
 /* mare vacuum */
 S+=`<g><text class="at-reg" font-size="40" letter-spacing="15" style="fill:#4a2f16" opacity=".85"><textPath href="#atMV" startOffset="6%">MARE VACUUM</textPath></text><text x="206" y="560" class="at-min" font-size="16" text-anchor="middle" transform="rotate(-8 206 560)">fabricis clausis</text><text x="206" y="580" class="at-zh" font-size="19" text-anchor="middle" transform="rotate(-8 206 580)">春节 · 全部关门</text>
  <path d="M262,512v-34M262,481h22v14h-22z" fill="${AT.RED}" ${atInk('stroke-width="1.4"')}/><text x="273" y="492" text-anchor="middle" class="at-zh" font-size="11" style="fill:#f1e4bf">封</text><path d="M244,512q18,6 36,0" fill="none" ${atInk('stroke-width="1.2"')}/></g>`;
 S+=atRose(232,340,36,null,true);
 S+=`<g id="atEgg" class="at-pl" tabindex="0" role="button" aria-label="a small egg"><circle cx="86" cy="602" r="14" fill="transparent"/><ellipse cx="86" cy="602" rx="5" ry="6.4" fill="#f4ead0" stroke="${AT.INK}" stroke-width=".8" opacity=".85"/><path d="M82.5,600q3.5,-3 7,0" fill="none" stroke="${AT.INK}" stroke-width=".5" opacity=".6"/></g>`;
 /* sea big letters */
 S+=`<text x="400" y="908" class="at-reg" font-size="28" letter-spacing="13" opacity=".62" transform="rotate(-1 400 908)">MARE ELECTRONICUM</text><text x="1290" y="590" class="at-reg" font-size="24" letter-spacing="10" opacity=".55" transform="rotate(88 1290 590)" text-anchor="middle">OCEANUS PEDUM</text><text x="800" y="132" class="at-reg" font-size="22" letter-spacing="9" opacity=".55" text-anchor="middle">SINUS TURBARUM</text>`;
 /* wind heads */
 const wp=[[700,66,.58,6],[1556,720,.55,170],[64,925,.52,-8],[62,300,.55,-6],[1100,945,.5,-4],[560,945,.5,6]];
 S+=atWindHead(1465,150,1.0,-4,"VIII","八号风球",true);
 wp.forEach((w,i)=>S+=atWindHead(w[0],w[1],w[2],w[3],ATLAS_WINDS[i][0],ATLAS_WINDS[i][1]));
 h+=`<g class="at-f" filter="url(#atWob)">${S}</g>`;
 /* cartouche */
 h+=`<g class="at-f" filter="url(#atWob)">${atScroll(58,52,520,206)}<g class="at-ink"><text x="318" y="124" text-anchor="middle" class="at-fr" font-size="68">Terra Huaqiangbei</text><text x="318" y="152" text-anchor="middle" class="at-reg" font-size="13.5" letter-spacing="3.2" style="fill:${AT.RED}">NOVA ET ACCURATA TABULA</text><text x="318" y="171" text-anchor="middle" class="at-reg" font-size="13.5" letter-spacing="3.2" style="fill:${AT.RED}">MERCATUS ELECTRONICI</text><path d="M170,184h296" ${atInk('stroke-width="1" fill="none"')}/><text x="318" y="204" text-anchor="middle" class="at-min" font-size="15">Delineata a Cartographo Anonymo, cum privilegio</text><text x="318" y="222" text-anchor="middle" class="at-min" font-size="15">Auntae Librae · Anno Domini MMXXVI · 华强北</text></g></g>`;
 /* scale bar */
 let sb=`<g class="at-f" filter="url(#atWob)" transform="translate(345,950)"><text x="0" y="-14" class="at-min" font-size="14">Scala Mercatus · x stalls = 1 reel (circa)</text>`;
 for(let i=0;i<4;i++)sb+=`<rect x="${i*52}" y="-8" width="52" height="7" fill="${i%2?"#efe1b8":AT.INK}" ${atInk('stroke-width="1"')}/>`;
 sb+=`<text x="0" y="12" class="at-reg" font-size="10">0</text><text x="104" y="12" class="at-reg" font-size="10" text-anchor="middle">10 STALLS</text><text x="208" y="12" class="at-reg" font-size="10" text-anchor="end">1 REEL</text></g>`;
 h+=sb;
 /* compass rose big */
 h+=`<g class="at-f" filter="url(#atWob)">${atRose(1420,850,78,["LEAD TIME","MOQ","PRICE","SAMPLES","(two more weeks)"])}</g>`;
 /* labels (ink-press filter) */
 let T=`<path d="" />`;
  T+=`<text class="at-min" font-size="12.5" letter-spacing="4"><textPath href="#atRiver" startOffset="17%" style="fill:#3a4a45">FLUMEN HUAQIANG SEPTENTRIONALIS</textPath></text><text class="at-zh" font-size="12"><textPath href="#atRiver" startOffset="40%">华强北路 · 货如轮转</textPath></text>`;
 h+=`<g class="at-f" filter="url(#atInkF)">${T}</g>`;
 /* hotspots + labels */
 let H="";
 ATLAS_PLACES.forEach(p=>{
  const lb=AT_LBL[p.id]||[0,26,13];const big=AT_BIG[p.id],mon=["vacuum","kraken","leviathan","ebike","typhoon","navis"].includes(p.id);
  let hit="";
  if(p.id==="flumen")hit=`<use href="#atRiver" fill="none" stroke="transparent" stroke-width="30" pointer-events="stroke"/>`;
  else{const R=mon?(p.id==="vacuum"?70:60):34;hit=`<circle cx="${p.x}" cy="${p.y}" r="${R}" fill="transparent"/><circle class="at-ring" cx="${p.x}" cy="${p.y}" r="${R*.8}"/>`}
  let lt="";
  if(lb[2]){const s=lb[2];lt=`<text x="${p.x+lb[0]}" y="${p.y+lb[1]}" text-anchor="middle" class="${big?"at-reg":"at-min"}" font-size="${s}" ${big?`letter-spacing="3" style="fill:#4a2f16"`:""} ${p.kind==="harbour"?'':'' }>${big?p.la.toUpperCase():p.la}</text><text x="${p.x+lb[0]}" y="${p.y+lb[1]+s*.95}" text-anchor="middle" class="at-min" font-size="${Math.max(10,s*.7)}" style="fill:#6b4a2a">${p.sub} · <tspan class="at-zh" style="fill:#8a3a1f">${p.zh}</tspan></text>`}
  H+=`<g class="at-pl" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.la}">${hit}${lt}</g>`});
 h+=`<g class="at-f" filter="url(#atInkF)" id="atHot">${H}</g><g id="atRoute"></g><g id="atFigure"></g>`;
 /* ageing overlays */
 h+=`<g pointer-events="none" clip-path="url(#atFrame)"><rect width="1600" height="1000" filter="url(#atPaperF)" opacity=".55"/><rect width="1600" height="1000" filter="url(#atFibre)" opacity=".18"/><rect width="1600" height="1000" filter="url(#atGrainF)" opacity=".38"/></g>`;
 /* frame */
 h+=`</g><g pointer-events="none"><path d="M0,0H1600V1000H0Z M34,34V966H1566V34Z" fill="${AT.PAPER}" fill-rule="evenodd"/>
 <rect x="26" y="26" width="1548" height="948" fill="none" stroke="${AT.INK}" stroke-width="10" stroke-dasharray="24 24"/><rect x="26" y="26" width="1548" height="948" fill="none" stroke="#efe1b8" stroke-width="10" stroke-dasharray="24 24" stroke-dashoffset="24"/>
 <rect x="20.5" y="20.5" width="1559" height="959" fill="none" stroke="${AT.INK}" stroke-width="2.2"/><rect x="31.5" y="31.5" width="1537" height="937" fill="none" stroke="${AT.INK}" stroke-width="1.6"/>
 ${[[20,20],[1580,20],[20,980],[1580,980]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="9" fill="#efe1b8" ${atInk('stroke-width="2"')}/><path d="M${c[0]-6},${c[1]}h12M${c[0]},${c[1]-6}v12" stroke="${AT.RED}" stroke-width="1.6"/>`).join("")}</g>`;
 /* paper edge ageing */
 h+=`<g pointer-events="none"><rect width="1600" height="1000" fill="url(#atVig)"/><path d="M800,0V1000M0,500H1600" stroke="#fff6dc" stroke-width="2.5" opacity=".28"/><path d="M802,0V1000M0,502H1600" stroke="#5a3a10" stroke-width="1.2" opacity=".18"/>`;
 [[330,260,60],[1240,740,80],[700,860,44],[1380,330,50],[170,170,40]].forEach(s=>h+=`<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}" fill="#8a5a1a" opacity=".1" filter="url(#atB14)"/>`);
 const rr=atRng(77);for(let i=0;i<70;i++){const x=rr()*1600,y=rr()*1000;h+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.6+rr()*2.2)}" fill="#8f5a1f" opacity="${f1(.12+rr()*.22)}"/>`}
 h+=`<path d="M0,1000L0,880Q18,900 4,930Q24,960 0,1000Z M1600,0L1600,120Q1580,100 1596,70Q1572,40 1600,0Z" fill="#5a3510" opacity=".25" filter="url(#atB4)"/></g>`;
 return h+`</svg>`}

/* ============================ view ============================ */
function viewAtlas(){
 trophy("atlas_open");stat("atlas");document.title="Terra Huaqiangbei · an atlas · bunchofbullshit";
 document.body.classList.add("at-on");
 app.innerHTML=`<div class="crumb"><a href="#/">r/all</a> › 🗺️ Terra Huaqiangbei</div>
 <div class="at-ui"><button class="btn" id="atRt">⛵ Plot a voyage</button><button class="btn ghost" id="atPng">🖼️ Download PNG</button><button class="btn ghost" id="atPrint">🖨️ Print (A3)</button><button class="btn ghost" id="atFit">⤢ Whole sheet</button><a class="btn ghost" href="#/szmap" style="font-family:AtFell,serif;font-size:15px">🏙️ Shenzhen map</a><a class="btn ghost" href="#/hqb" style="font-family:AtFell,serif;font-size:15px">🏬 HQB Simulator</a></div>
 <div class="at-wrap"><div class="at-stage" id="atStage">${atlasSvg()}<div class="at-zoom"><button id="atZi" aria-label="Zoom in">+</button><button id="atZo" aria-label="Zoom out">−</button></div><div class="at-pop" id="atPop" role="dialog"></div><div class="at-hud" id="atHud" style="display:none"></div></div></div>
 <div class="at-log" id="atLog" style="display:none"></div>
 <div class="at-colo"><span class="at-np">Drag to sail, pinch or scroll to zoom, tap a place for its lore. </span>Stylised and not to scale: please do not navigate by it. Style inspired by a tutorial on 16th-century atlas maps; all drawing here is original. Fonts: IM Fell English, UnifrakturMaguntia, Cinzel (SIL Open Font License). Hic sunt MOQ.</div>`;
 setSide("huaqiangbei");
 atInit();
}
window.addEventListener("hashchange",()=>{if(!/^#\/atlas/.test(location.hash))document.body.classList.remove("at-on")});

function atInit(){
 const stage=$("#atStage"),svg=$("#atsvg"),pop=$("#atPop");
 const P=Object.fromEntries(ATLAS_PLACES.map(p=>[p.id,p]));
 let vb={x:0,y:0,w:1600,h:1000},A=1.6;
 const apply=()=>svg.setAttribute("viewBox",`${f1(vb.x)} ${f1(vb.y)} ${f1(vb.w)} ${f1(vb.h)}`);
 function clamp(){const maxW=Math.min(1600,1000*A);vb.w=Math.max(230,Math.min(maxW,vb.w));vb.h=vb.w/A;vb.x=Math.max(0,Math.min(1600-vb.w,vb.x));vb.y=Math.max(0,Math.min(1000-vb.h,vb.y))}
 function fit(){A=stage.clientWidth/Math.max(1,stage.clientHeight);const maxW=Math.min(1600,1000*A);vb.w=maxW;vb.h=maxW/A;vb.x=(1600-vb.w)/2+(A<1.2?60:0);vb.y=(1000-vb.h)/2;clamp();apply()}
 fit();{const m=location.hash.match(/vb=([\d.]+),([\d.]+),([\d.]+)/);if(m){vb.x=+m[1];vb.y=+m[2];vb.w=+m[3];clamp();apply()}}new ResizeObserver(()=>{const c=vb.x+vb.w/2,d=vb.y+vb.h/2,w=vb.w;A=stage.clientWidth/Math.max(1,stage.clientHeight);vb.w=w;vb.h=w/A;vb.x=c-vb.w/2;vb.y=d-vb.h/2;clamp();apply()}).observe(stage);
 let mvT=0;const moving=()=>{stage.classList.add("at-moving");clearTimeout(mvT);mvT=setTimeout(()=>stage.classList.remove("at-moving"),180)};
 const zoomAt=(sx,sy,f)=>{const rc=stage.getBoundingClientRect(),px=(sx-rc.left)/rc.width,py=(sy-rc.top)/rc.height;const nx=vb.x+px*vb.w,ny=vb.y+py*vb.h;vb.w*=f;clamp();vb.h=vb.w/A;vb.x=nx-px*vb.w;vb.y=ny-py*vb.h;clamp();apply();moving();hidePop()};
 const zc=f=>{const rc=stage.getBoundingClientRect();zoomAt(rc.left+rc.width/2,rc.top+rc.height/2,f)};
 $("#atZi").onclick=()=>zc(.7);$("#atZo").onclick=()=>zc(1.4);$("#atFit").onclick=()=>{fit();hidePop()};
 stage.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
 /* pointer: drag / pinch */
 const ptr=new Map();let drag=false,moved=0,pinch0=0,suppress=false;
 stage.addEventListener("pointerdown",e=>{if(e.target.closest(".at-zoom,.at-pop"))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(ptr.size===2){const a=[...ptr.values()];pinch0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
 stage.addEventListener("pointermove",e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o.x,dy=e.clientY-o.y;
  if(ptr.size===2){ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=[...ptr.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pinch0&&d){zoomAt((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,pinch0/d);pinch0=d}moved=99;return}
  moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){if(!drag){drag=true;stage.classList.add("drag");try{stage.setPointerCapture(e.pointerId)}catch(_){ }hidePop()}
   const k=vb.w/stage.clientWidth;vb.x-=dx*k;vb.y-=dy*k;clamp();apply();moving();ptr.set(e.pointerId,{x:e.clientX,y:e.clientY})}});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch0=0;if(drag&&!ptr.size){drag=false;stage.classList.remove("drag");suppress=true;setTimeout(()=>suppress=false,60)}};
 stage.addEventListener("pointerup",up);stage.addEventListener("pointercancel",up);
 /* popup */
 let cur=null,hoverT=0;
 const seen=LS.get("atlas_seen",{});
 function hidePop(){pop.classList.remove("show");cur=null}
 function place(p){const pt=svg.createSVGPoint();pt.x=p.x;pt.y=p.y;const s=pt.matrixTransform(svg.getScreenCTM()),rc=stage.getBoundingClientRect();let x=s.x-rc.left+22,y=s.y-rc.top-30;const w=Math.min(300,rc.width-20);if(x+w>rc.width-8)x=s.x-rc.left-w-22;x=Math.max(8,x);y=Math.max(8,Math.min(rc.height-pop.offsetHeight-8,y));pop.style.left=x+"px";pop.style.top=y+"px"}
 function show(id,pin){const p=P[id];if(!p)return;cur=id;
  const inRoute=route.length&&route[route.length-1]===id;
  pop.innerHTML=`<button class="x" aria-label="Close">×</button><h3>${esc(p.la)}</h3><div class="lat">${esc(p.sub)} · <span class="zh">${p.zh}</span></div><p>${esc(p.lore)}</p><p class="tip"><b>REAL HQB TIP</b><br>${esc(p.tip)}</p><div class="lk"><button data-add="${id}">⛵ ${inRoute?"Stop here (again)":"Add to voyage"}</button>${p.links.map(l=>`<a href="${l[0]}">${esc(l[1])}</a>`).join("")}</div>`;
  pop.classList.add("show");place(p);pop.querySelector(".x").onclick=hidePop;pop.querySelector("[data-add]").onclick=()=>{addStop(id)};
  if(!seen[id]){seen[id]=1;LS.set("atlas_seen",seen);if(Object.keys(seen).length>=20)trophy("atlas_all")}
  if(id==="kraken")trophy("atlas_moq");
  if(id==="portD")stat("atlas_d");
  JUICE&&JUICE.beep&&JUICE.beep(260+ATLAS_PLACES.indexOf(p)*18,.05,"triangle",.03)}
 const hot=$("#atHot");
 hot.addEventListener("click",e=>{if(suppress)return;const g=e.target.closest(".at-pl");if(!g)return;if(routing)addStop(g.dataset.id);else show(g.dataset.id,true)});
 hot.addEventListener("mouseover",e=>{if(drag||routing||matchMedia("(pointer:coarse)").matches)return;const g=e.target.closest(".at-pl");if(!g||!g.dataset.id)return;clearTimeout(hoverT);hoverT=setTimeout(()=>{if(cur!==g.dataset.id)show(g.dataset.id)},180)});
 hot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const g=e.target.closest(".at-pl");if(g){e.preventDefault();routing?addStop(g.dataset.id):show(g.dataset.id,true)}}});
 stage.addEventListener("mouseleave",()=>{clearTimeout(hoverT)});
 document.addEventListener("keydown",function esc_(e){if(!document.body.classList.contains("at-on")){document.removeEventListener("keydown",esc_);return}if(e.key==="Escape")hidePop()});
 /* eggs */
 $("#atGold").addEventListener("click",e=>{if(suppress)return;e.stopPropagation();trophy("atlas_golden");toast("🥇 A tiny golden chip. Gold-plated, claims the stall. You keep it as the golden sample.",3600);bananaRainSafe()});
 $("#atEgg").addEventListener("click",e=>{if(suppress)return;e.stopPropagation();trophy("atlas_egg");toast("🥚 蛋. Even the sea is closed. The egg is not.",3600)});
 const bananaRainSafe=()=>{try{if(typeof bananaRain==="function"&&!matchMedia("(prefers-reduced-motion:reduce)").matches)bananaRain(8)}catch(_){}};
 /* voyage log */
 let routing=false,route=[];
 const rt=$("#atRt"),log=$("#atLog");
 rt.onclick=()=>{routing=!routing;rt.classList.toggle("on",routing);rt.textContent=routing?"⛵ Voyage mode: tap places":"⛵ Plot a voyage";hidePop();stage.style.cursor=routing?"crosshair":"";if(routing&&!route.length){log.style.display="block";renderLog()}};
 function addStop(id){if(route[route.length-1]===id)return toast("You are already there. Quoted lead time: tomorrow.");route.push(id);hidePop();drawRoute();renderLog();log.style.display="block";if(!routing){}}
 const CNY={2026:"2026-02-17",2027:"2027-02-06",2028:"2028-01-26",2029:"2029-02-13"};
 const fmt=d=>d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
 function calc(){
  const legs=[];let sail=0,stops=0;
  for(let i=0;i<route.length;i++){const p=P[route[i]];stops+=p.stop;if(i){const q=P[route[i-1]],d=Math.hypot(p.x-q.x,p.y-q.y)/95;legs.push({a:q,b:p,d});sail+=d}}
  return{legs,sail,stops}}
 function renderLog(){
  if(!route.length){log.innerHTML=`<h3>Voyage log</h3><div>Tap places on the map to plot a route. Each stop costs time, every leg costs sail, and nobody's quoted lead time survives contact with the harbour.</div>`;return}
  const c=calc(),slip=c.legs.length*.35,total=c.sail+c.stops+slip,days=Math.max(1,Math.ceil(total));
  const t0=new Date();t0.setHours(12,0,0,0);let eta=new Date(+t0+days*864e5);
  let cnyHit=null;Object.values(CNY).forEach(s=>{const d=new Date(s+"T12:00:00");const a=new Date(+d-10*864e5),b=new Date(+d+14*864e5);if(t0<=b&&eta>=a&&!route.includes("vacuum"))cnyHit=d});
  let extra=0;if(cnyHit){extra=21;eta=new Date(+eta+extra*864e5);trophy("atlas_cny")}
  if(route.length>=3)trophy("atlas_route");
  log.innerHTML=`<h3>Voyage log</h3><ol>${route.map((id,i)=>{const p=P[id],l=i?c.legs[i-1]:null;return `<li><b>${esc(p.la)}</b>${l?` <span class="meta" style="color:#6b4a2a">— ${l.d.toFixed(1)} days of sail</span>`:" <span style=\"color:#6b4a2a\">— departure, with confidence</span>"}${p.stop?` · <i>${p.stop>=10?"everything is closed":"haggling, tea and a 'one moment' of "+p.stop+" day"+(p.stop===1?"":"s")}</i>`:""}</li>`}).join("")}</ol>
  <div class="tot">⛵ Sail: <b>${c.sail.toFixed(1)}</b> days · 🍵 Stops: <b>${c.stops.toFixed(1)}</b> days · 🐢 "Almost there" slip: <b>${slip.toFixed(1)}</b> days${cnyHit?` · 🧧 <b>Chinese New Year: +21 days</b> (crossing Mare Vacuum)`:""}</div>
  <div class="tot">Quoted by every vendor: <b>"tomorrow" (明天)</b><br>Actual arrival: <span class="big">${fmt(eta)}</span> <span class="meta" style="color:#6b4a2a">(${days+extra} days from today, confidence: moderate, weather: ${["fair, with a chance of typhoon signal 8","one cloud over Mons SEG","e-bikes on the pavement","the river flows toward dinner","a faint smell of solder"][(route.length*7+days)%5]})</span></div>
  <div class="at-ui" style="margin:8px 0 0"><button class="btn ghost" id="atUndo">↶ Undo last stop</button><button class="btn ghost" id="atClr">✕ New voyage</button></div>`;
  $("#atUndo").onclick=()=>{route.pop();drawRoute();renderLog()};$("#atClr").onclick=()=>{route=[];drawRoute();renderLog()}}
 function hud(){const h=$("#atHud");if(!route.length){h.style.display="none";return}const c=calc();h.style.display="block";h.innerHTML=`⛵ ${route.length} stop${route.length===1?"":"s"} · ${(c.sail+c.stops).toFixed(1)} days · quoted: tomorrow · <a href="#" id="atHl">log ↓</a>`;$("#atHl").onclick=e=>{e.preventDefault();log.scrollIntoView({behavior:"smooth",block:"nearest"})}}
 function drawRoute(){hud();
  const g=$("#atRoute");let d="",dots="",ship="";
  route.forEach((id,i)=>{const p=P[id];dots+=`<g><circle cx="${p.x}" cy="${p.y}" r="10" fill="${AT.RED}" stroke="#f1e4bf" stroke-width="2"/><text x="${p.x}" y="${p.y+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#f1e4bf" style="font-family:AtCinzel,serif">${i+1}</text></g>`;
   if(i){const q=P[route[i-1]],mx=(q.x+p.x)/2,my=(q.y+p.y)/2,dx=p.x-q.x,dy=p.y-q.y,L=Math.hypot(dx,dy)||1,o=Math.min(60,L*.18);d+=`M${q.x},${q.y}Q${f1(mx-dy/L*o)},${f1(my+dx/L*o)} ${p.x},${p.y}`}});
  if(route.length){const p=P[route[route.length-1]];ship=`<g class="at-anim">${atShip(p.x+18,p.y-18,.55,false,1)}</g>`}
  g.innerHTML=`<path d="${d}" fill="none" stroke="#f1e4bf" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="${d}" fill="none" stroke="${AT.RED}" stroke-width="2.8" stroke-dasharray="9 6" stroke-linecap="round"/>${dots}${ship}`}
 /* the tiny figure (uncanny, rare, dismissable by sanity mode; username only) */
 (async()=>{try{await BOB.ready}catch(_){}
  const sane=typeof UNC!=="undefined"&&UNC.sane&&UNC.sane(),force=/[?&]figure=1\b/.test(location.hash+location.search);
  if(!BOB||!BOB.me||sane)return;if(!force&&Math.random()>.07)return;
  const sg=AT_RSEG[1+Math.floor(Math.random()*3)],q0=atBez(sg,.15+Math.random()*.7),q1=atBez(sg,.18+Math.random()*.7),sd=Math.random()<.5?-1:1;const s=[q0[0]+sd*30,q0[1]+4];
  const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.setAttribute("class","at-fig at-pl");g.setAttribute("tabindex","0");
  g.innerHTML=`<circle cx="${s[0]}" cy="${s[1]-5.5}" r="2.4" fill="#3a2a1a"/><path d="M${s[0]},${s[1]-3}v6M${s[0]-2.6},${s[1]-1}l2.6,-1l2.6,1M${s[0]},${s[1]+3}l-2,4M${s[0]},${s[1]+3}l2,4" stroke="#3a2a1a" stroke-width="1.1" fill="none"/><text x="${s[0]}" y="${s[1]+14}" text-anchor="middle" class="at-min" font-size="7.5" style="fill:#5a3510">${esc(BOB.me.name)}</text><title>${esc(BOB.me.name)}, in a stall</title>`;
  g.addEventListener("click",e=>{e.stopPropagation();trophy("atlas_you");toast("🧍 That's you. You were here the whole time.",3200)});
  $("#atFigure").appendChild(g)})();
 /* PNG + print */
 $("#atPng").onclick=()=>atExportPng();
 $("#atPrint").onclick=()=>window.print();
 let saved=null;window.addEventListener("beforeprint",()=>{if(!document.body.classList.contains("at-on"))return;saved={...vb};vb={x:0,y:0,w:1600,h:1000};A=1.6;apply();hidePop()});
 window.addEventListener("afterprint",()=>{if(saved){vb=saved;saved=null;fit()}});
}

async function atExportPng(){
 const src=$("#atsvg");if(!src)return;toast("🖼️ Inking the sheet… (a few seconds)",4000);
 try{
  const b64=async f=>{const r=await fetch("fonts/"+f);const buf=new Uint8Array(await r.arrayBuffer());let s="";for(let i=0;i<buf.length;i+=8192)s+=String.fromCharCode.apply(null,buf.subarray(i,i+8192));return btoa(s)};
  const [a,b,c,d]=await Promise.all([b64("fell.woff2"),b64("fell-italic.woff2"),b64("unifraktur.woff2"),b64("cinzel.woff2")]);
  const ff=`@font-face{font-family:AtFell;font-style:normal;src:url(data:font/woff2;base64,${a}) format("woff2")}@font-face{font-family:AtFell;font-style:italic;src:url(data:font/woff2;base64,${b}) format("woff2")}@font-face{font-family:AtFraktur;src:url(data:font/woff2;base64,${c}) format("woff2")}@font-face{font-family:AtCinzel;font-weight:400 900;src:url(data:font/woff2;base64,${d}) format("woff2")}`;
  const cl=src.cloneNode(true);cl.setAttribute("viewBox","0 0 1600 1000");cl.setAttribute("width","3200");cl.setAttribute("height","2000");
  cl.querySelectorAll("#atFigure,.at-ring").forEach(n=>n.remove());
  const st=document.createElementNS("http://www.w3.org/2000/svg","style");st.textContent=ff;cl.querySelector("defs").prepend(st);
  const xml=new XMLSerializer().serializeToString(cl);
  const img=new Image();const url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(xml);
  await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});
  await new Promise(r=>setTimeout(r,250));
  const cv=document.createElement("canvas");cv.width=3200;cv.height=2000;cv.getContext("2d").drawImage(img,0,0,3200,2000);
  cv.toBlob(bl=>{const u=URL.createObjectURL(bl),a2=document.createElement("a");a2.href=u;a2.download="terra-huaqiangbei.png";document.body.appendChild(a2);a2.click();a2.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);trophy("atlas_png");toast("🖼️ Saved: terra-huaqiangbei.png",3000)},"image/png")
 }catch(e){toast("The ink ran out. Try the Print button (save as PDF) instead.",4000)}}

/* ---- cross-links from the other HQB / SZ pages ---- */
(function(){
 const strip=`<div class="pcard"><a href="#/atlas">🗺️ <b>Terra Huaqiangbei</b> — the whole market as a 16th-century atlas, with sea monsters →</a></div>`;
 const wrap=(name,fn)=>{if(typeof fn!=="function"||fn._at)return;const w=function(){const r=fn.apply(this,arguments);try{app.insertAdjacentHTML("beforeend",strip)}catch(_){}return r};w._at=1;return w};
 if(typeof viewSzMap==="function"){const o=viewSzMap;viewSzMap=function(){o.apply(this,arguments);app.insertAdjacentHTML("beforeend",`<div class="pcard">🗺️ <b>The glowing dot in Futian?</b> <a href="#/atlas">Zoom in: Terra Huaqiangbei, an atlas →</a></div>`)}}
 if(typeof viewMktMap==="function"){const o=viewMktMap;viewMktMap=function(){o.apply(this,arguments);app.insertAdjacentHTML("beforeend",strip)}}
 if(typeof viewHqb==="function"){const o=viewHqb;viewHqb=function(){o.apply(this,arguments);app.insertAdjacentHTML("beforeend",strip)}}
 if(typeof sideHtml==="function"){const o=sideHtml;sideHtml=function(sub){let h=o.apply(this,arguments);if(["huaqiangbei","floor6stairs","seg8thfloor","reelorbag","countedbyweight"].includes(sub))h=`<div class="box"><h3 style="background:#a3321f;color:#f1e4bf">🗺️ Terra Huaqiangbei</h3><div>The market as an old atlas. Sea monsters, a river of e-bikes, a summit nobody has seen.<br><br><a class="btn" href="#/atlas">Unroll the map →</a></div></div>`+h;return h}}
 document.addEventListener("click",e=>{const d=e.target.closest&&e.target.closest("#hqbdot,.hqpulse");if(d&&/^#\/szmap/.test(location.hash)){e.stopPropagation();go("/atlas")}},true);
})();
