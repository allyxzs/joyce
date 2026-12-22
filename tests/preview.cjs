const fs=require('node:fs'),{createCanvas,Image}=require('@napi-rs/canvas');
process.chdir(__dirname+'/..');
fs.mkdirSync('tests/browser-output',{recursive:true});
const cv=createCanvas(640,360),events={};cv.getAttribute=()=>'';cv.addEventListener=(k,cb)=>events[k]=cb;
const obj={classList:{add(){},toggle(){}},style:{},appendChild(){},addEventListener(){}};
const db=new Map(),imgs=[];
global.window=global;global.document={getElementById:id=>id==='cv'?cv:obj,createElement:tag=>tag==='canvas'?createCanvas(1,1):obj};
global.requestAnimationFrame=()=>{};global.addEventListener=(k,cb)=>events[k]=cb;
global.localStorage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
global.Image=class extends Image{set src(s){super.src=Buffer.from(s.split(',')[1],'base64');imgs.push(this.decode())}get src(){return super.src}};
const code=[...fs.readFileSync('game/index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
eval(code+`
;(async()=>{
 await Promise.all(imgs);await new Promise(r=>setTimeout(r,100));lastT=0;
 for(const id of PLAYER_IDS)if(TRIO[id].loadedFrames.idle?.[0]?.source!=='c1'||portraitVersions[id]!=='c1')throw Error('PNG indisponível '+id);
 const snap=(name)=>{render();require("node:fs").writeFileSync('tests/browser-output/'+name+'.png',cv.toBuffer('image/png'))};
 snap('title');openPlayerSelect('new');snap('select');confirmPlayerSelect();snap('intro');
 for(let i=0;i<4;i++){justK.Enter=true;update(.016)}
 state.transition=0;state.toast=null;snap('start');
 for(const [scene,name] of [['journal','journal'],['map','map'],['phone','phone'],['pause','pause'],['settings','settings'],['inv','inv']]){state.scene=scene;snap(name)}
 state.scene='walk';
 for(const m of Object.values(MAPS)){switchMap(m.id,...(m.id==='externa'?[19*32,21*32]:m.id.startsWith('andar')?[18*32,14*32]:[7*32,6*32]));state.transition=0;state.time=660;updateNPCs(.55);snap(m.id)}
 switchMap('externa',10*32,25*32);state.time=1020;state.transition=0;snap('quadra');state.weather='chuva';snap('rain');
 for(let k of MINIGAMES){startMinigame(k);update(.016);snap(k)}
 state.scene='festival';snap('festival');state.scene='ending';snap('end');
 startDialogue(npcInstances.find(n=>n.def.id==='ceca'));dlg.shown=190;snap('dialog');
 state.scene='choice';snap('choice');endDialogue();
 state.weather='sol';state.time=552;switchMap('sala1b',7*32,5*32);state.transition=0;
 interactTile('M',7,1);snap('aula');state.scene='walk';endDay();snap('day');
 openPlayerSelect('continue');snap('continue');continueGame('joyce');state.transition=0;
 settings.fontScale=1.3;state.toast=null;snap('large');settings.fontScale=1;
 for(const id of PLAYER_IDS){newGame(id);state.scene='walk';state.transition=0;
  const t=festivalPoint();switchMap(t.place,t.x*32,(t.y+1)*32);state.transition=0;startFestival();snap('festival-'+id);
  state.scene='walk';switchMap('externa',23*32,24*32);state.transition=0;state.flags.eventReady=true;
  state.flags.eventChoice=id==='joyce'?'memory':'stage';state.time=965;snap('party-'+id);
  for(const name of PHONE_APPS){state.scene='phone';state.phoneApp=name;state.phoneOffset=0;snap(name)}
 }
 console.log('PNG do trio decodificados. Cenas geradas em tests/browser-output.');
})().catch(e=>{console.error(e);process.exitCode=1})`);
