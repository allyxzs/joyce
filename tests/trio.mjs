// B2: tests run with image-aware stubs. Original tests/run.mjs is untouched.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const html=readFileSync(fileURLToPath(new URL('../game/index.html',import.meta.url)),'utf8');
const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const draws=[],texts=[],storage=new Map();
const failSources=new Set(),invalidSizes=new Set();
const ctx=new Proxy({},{
 get(t,k){
  if(k==='drawImage')return (...args)=>draws.push(args);
  if(k==='fillText')return (txt)=>texts.push(String(txt));
  if(k==='measureText')return t=>({width:String(t).length*6});
  if(k==='createLinearGradient')return ()=>({addColorStop(){}});
  return t[k]??(()=>{});
 },
 set(t,k,v){t[k]=v;return true;}
});
const el=()=>({width:640,height:360,style:{},classList:{add(){},toggle(){}},getContext:()=>ctx,addEventListener(){},appendChild(){},getAttribute:()=>'',setAttribute(){}});
globalThis.window=globalThis;
globalThis.document={getElementById:el,createElement:el};
Object.defineProperty(globalThis,'navigator',{value:{maxTouchPoints:0},configurable:true});
globalThis.addEventListener=()=>{};
globalThis.requestAnimationFrame=()=>{};
globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v))};
class MockImage{
 set src(url){
  this._src=url;
  if(failSources.has(url)){assert.equal(typeof this.onerror,'function');this.onerror();return;}
  const png=Buffer.from(url.split(',')[1],'base64');
  assert.equal(png.subarray(1,4).toString(),'PNG');
  this.naturalWidth=png.readUInt32BE(16);this.naturalHeight=png.readUInt32BE(20);
  if(invalidSizes.has(url))this.naturalWidth=1;
  assert.equal(typeof this.onload,'function','callback before source');
  this.onload();
 }
 get src(){return this._src;}
}
globalThis.Image=MockImage;
eval(code+`;globalThis.B2={state,joyce,TRIO,TRIO_COUNTS,TRIO_SHEETS,TRIO_DIRECTIONS,PLAYER_IDS,PLAYER_INFO,playerPortraits,playerSaveKey,readPlayerSave,playerText,playerFrame,drawPlayerArt,drawJoyce,C1_DATA,C1_MANIFEST,B2_SHEETS,B2_COUNTS,B2_PLAYER_PORTRAITS,PLAYER_PORTRAITS,playerPortraitFrame,drawPlayerPortrait,playerMood,loadTRIOSprites,loadPlayerPortraits,renderTitle,playerSelect,openPlayerSelect,selectPlayerCard,backPlayerSelect,dispatchPlayerSelect,confirmPlayerSelect,renderPlayerSelect,renderHUD,renderChoices,renderIntro,renderClass,renderEnding,playerSelectPointer,dispatchTitle,title,newGame,continueGame,saveGame,loadGame,QUESTS,REL,dlg,DLG,addRel,getRel,addItem,hasItem,collectPhoto,switchMap,endDay,npcInstances,startDialogue,clearJust,justK,keys,updateJoyce};`);
const B=globalThis.B2;
let pass=0;
function ok(condition,label){assert.ok(condition,label);pass++;console.log('  ok  '+label);}
function eq(a,b,label){assert.deepEqual(a,b,label);pass++;console.log('  ok  '+label);}
const press=k=>{B.justK[k]=true;B.dispatchPlayerSelect();B.clearJust();};
console.log('== B2 / sprites e retratos ==');
for(const id of B.PLAYER_IDS){
 for(const [anim,count] of Object.entries(B.TRIO_COUNTS)){
  const frames=B.TRIO[id].loadedFrames[anim];
  const single=['wave','phone','sit'].includes(anim);
  ok(frames.length===count*(single?1:4)&&frames.every(f=>f.img instanceof MockImage&&f.crop.x+f.crop.w<=f.img.naturalWidth&&f.crop.y+f.crop.h<=f.img.naturalHeight), id+' '+anim+': frames válidos');
 }
 eq(B.playerFrame(id,'walk','right',2).crop,{x:448,y:48,w:32,h:48},id+' direção e frame');
 ok(B.playerPortraits[id] instanceof MockImage,id+' retrato incorporado');
}
ok(B.TRIO.joyce.loadedFrames.idle[0].img.src!==B.TRIO.matheus.loadedFrames.idle[0].img.src,'sprites distintos dos personagens');
console.log('== B2 / escolha e render ==');
B.state.scene='title';B.title.sel=0;B.justK.Enter=true;B.dispatchTitle();B.clearJust();
eq(B.state.scene,'selectPlayer','Novo Jogo abre seletor');
press('ArrowRight');eq(B.playerSelect.sel,1,'seta seleciona Matheus');
texts.length=0;B.renderPlayerSelect();ok(['Joyce','Matheus','Lavínia'].every(n=>texts.includes(n)),'seletor exibe os três nomes');
press('Enter');eq(B.state.characterId,'matheus','Matheus é protagonista');
eq(B.state.scene,'intro','confirmar inicia introdução');
ok(storage.has(B.playerSaveKey('matheus'))&&!storage.has(B.playerSaveKey('joyce')),'novo jogo grava somente slot escolhido');
for(const id of B.PLAYER_IDS){
 B.newGame(id);B.state.scene='walk';
 B.joyce.dir='d';B.joyce.moving=false;draws.length=0;B.drawJoyce();
 ok(draws.some(d=>d[0]===B.TRIO[id].loadedFrames.idle[0].img),id+' renderizado em mundo');
 B.joyce.moving=true;B.joyce.running=true;draws.length=0;B.drawJoyce();
 ok(draws.some(d=>d[0]===B.TRIO[id].loadedFrames.run[0].img),id+' renderiza corrida');
 B.joyce.running=false;draws.length=0;B.drawJoyce();
 ok(draws.some(d=>d[0]===B.TRIO[id].loadedFrames.walk[0].img),id+' renderiza caminhada');
 texts.length=0;B.renderHUD();ok(texts.includes(B.PLAYER_INFO[id].name),id+' identidade no HUD');
 B.joyce.moving=false;draws.length=0;B.renderIntro();
 ok(draws.some(d=>d[0]===B.TRIO[id].loadedFrames.idle[0].img),id+' sprite na introdução');
 B.state.currentSubject='Português';draws.length=0;B.renderClass();
 ok(draws.some(d=>d[0]===B.TRIO[id].loadedFrames.sit[0].img),id+' sprite na aula');
}
B.openPlayerSelect('new');B.playerSelectPointer(36+384+80,120);eq(B.playerSelect.sel,2,'toque seleciona Lavínia');
B.playerSelectPointer(470,310);eq(B.state.characterId,'lavinia','toque confirma Lavínia');
B.openPlayerSelect('new');press('Escape');eq(B.state.scene,'title','Esc volta ao título');
console.log('== B2 / isolamento e migração ==');
const ids=B.PLAYER_IDS;
for(let i=0;i<ids.length;i++){
 const id=ids[i];B.newGame(id);B.state.scene='walk';B.state.money=31+i;B.state.day=1+i;
 B.addRel('mina',11+i);B.QUESTS.bilhete.state=i;B.switchMap('biblioteca',7*32,10*32);
 if(i===1)B.addItem('livro',1);
 if(i===2)B.collectPhoto('jardim');
 B.saveGame();
}
const originals=ids.map(id=>storage.get(B.playerSaveKey(id)));
for(let i=0;i<ids.length;i++){
 const id=ids[i];ok(B.continueGame(id),id+' save carregado');
 eq([B.state.characterId,B.state.money,B.state.day,B.getRel('mina'),B.QUESTS.bilhete.state,B.state.map.id], [id,31+i,1+i,11+i,i,'biblioteca'],id+' atributos, missão, mapa e relações independentes');
 eq(B.hasItem('livro'),i===1,id+' inventário independente');
 eq(B.state.photos.includes('jardim'),i===2,id+' fotos independentes');
}
B.openPlayerSelect('new');B.selectPlayerCard(0);press('Enter');ok(B.playerSelect.confirm&&B.state.scene==='selectPlayer','save existente exige confirmação');
eq(ids.map(id=>storage.get(B.playerSaveKey(id))),originals,'primeiro Enter não sobrescreve');
press('Escape');ok(!B.playerSelect.confirm&&B.state.scene==='selectPlayer','Esc cancela substituição');
eq(ids.map(id=>storage.get(B.playerSaveKey(id))),originals,'cancelamento preserva os três saves');
press('Enter');press('Enter');eq(B.state.characterId,'joyce','substituição confirmada inicia Joyce');
eq(storage.get(B.playerSaveKey('matheus')),originals[1],'substituir Joyce não altera Matheus');
eq(storage.get(B.playerSaveKey('lavinia')),originals[2],'substituir Joyce não altera Lavínia');
const old=JSON.stringify({version:2,day:3,money:87,rel:{mina:23},map:'externa',inventory:[{id:'caderno',n:1}]});
storage.set(B.playerSaveKey('joyce'),old);ok(B.continueGame('joyce'),'save antigo sem personagem carrega');
eq([B.state.characterId,B.state.money,B.state.day,B.getRel('mina')],['joyce',87,3,23],'save antigo pertence à Joyce');
eq(storage.get(B.playerSaveKey('joyce')),old,'apenas carregar não altera save antigo');
storage.set(B.playerSaveKey('matheus'),'{');B.openPlayerSelect('continue');B.selectPlayerCard(1);press('Enter');
ok(B.state.scene==='selectPlayer'&&B.playerSelect.message.includes('inválido'),'save corrompido bloqueado sem crash');
storage.set(B.playerSaveKey('matheus'),JSON.stringify({characterId:'lavinia',money:99}));
ok(!B.loadGame('matheus'),'metadado de outro personagem rejeitado');
storage.delete(B.playerSaveKey('matheus'));B.openPlayerSelect('continue');B.selectPlayerCard(1);press('Enter');
ok(B.state.scene==='selectPlayer'&&B.playerSelect.message.includes('Nenhum'),'slot vazio não troca campanha');
B.selectPlayerCard(2);press('Enter');eq(B.state.characterId,'lavinia','Continuar carrega slot escolhido');
console.log('== B2 / diálogo ==');
for(const id of ids){
 B.newGame(id);B.startDialogue(B.npcInstances.find(n=>n.def.id==='ceca'));
 ok(B.dlg.lines[0].includes(B.PLAYER_INFO[id].name),id+' nome no diálogo');
 const masc=id==='matheus';
 ok(B.dlg.lines[0].includes(masc?'Bem-vindo':'Bem-vinda'),id+' tratamento correto');
 ok(B.dlg.after[0][0].includes(masc?'obrigado':'obrigada'),id+' resposta adaptada');
 eq(B.dlg.after[0][1],'+3|flag:falar_diretora',id+' efeito de diálogo inalterado');
}
ok(B.DLG.ceca[0].l[0].includes('Joyce'),'diálogos originais não são mutados');
console.log('== B2 / movimento e autosave ==');
for(const id of ids){
 B.newGame(id);B.state.scene='walk';
 const startX=B.joyce.x;
 B.keys.ArrowRight=true;
 for(let i=0;i<24;i++)B.updateJoyce(1/60);
 B.keys.ArrowRight=false;
 ok(B.joyce.x>startX+10,id+' movimento real com setas');
 eq(B.TRIO[id].dir,'right',id+' direção sincronizada');
 const others=ids.filter(other=>other!==id).map(other=>[other,storage.get(B.playerSaveKey(other))]);
 B.state.money=99;B.endDay();
 const slot=JSON.parse(storage.get(B.playerSaveKey(id)));
 eq([slot.characterId,slot.day,slot.money],[id,2,99],id+' autosave do fim do dia no slot ativo');
 ok(others.every(([other,data])=>storage.get(B.playerSaveKey(other))===data),id+' autosave não altera outros slots');
}
console.log('== B2 / fallback ==');
const frames=B.TRIO.matheus.loadedFrames.idle;B.TRIO.matheus.loadedFrames.idle=[];
B.newGame('matheus');B.state.scene='walk';draws.length=0;B.drawJoyce();ok(draws.length>0,'fallback funciona sem sprites carregados');
B.TRIO.matheus.loadedFrames.idle=frames;
console.log('\n'+pass+' verificações B2 passaram, 0 falharam');

// C1 adds atlas, source-byte, renderer geometry and fallback tests independently.
pass=0;
console.log('== C1 / atlas original, recortes, retratos ==');
const manifest=B.C1_MANIFEST;
const diskManifest=JSON.parse(readFileSync(new URL('../assets/trio/c1/sprites_manifest.json',import.meta.url),'utf8'));
eq(manifest,diskManifest,'manifesto embutido igual ao original');
for(const id of ids){
 const character=manifest.characters[id],meta=B.C1_DATA.assets[id];
 const rawMove=readFileSync(new URL('../assets/trio/c1/'+character.movement_sheet,import.meta.url));
 const rawPortrait=readFileSync(new URL('../assets/trio/c1/'+character.portrait_sheet,import.meta.url));
 eq(Buffer.from(meta.movement.split(',')[1],'base64'),rawMove,id+' bytes originais de movimento preservados');
 eq(Buffer.from(meta.portrait.split(',')[1],'base64'),rawPortrait,id+' bytes originais de retrato preservados');
 const shared=B.TRIO[id].loadedFrames.idle[0].img;
 ok(['idle','walk','run'].every(anim=>B.TRIO[id].loadedFrames[anim].every(f=>f.img===shared&&f.source==='c1')),id+' um único atlas de movimento C1');
 for(const [anim,definition] of Object.entries(character.animations)){
  for(const dir of manifest.directions){
   let valid=true;
   for(let f=0;f<definition.frames;f++){
    const result=B.playerFrame(id,anim,dir,f);
    const expected={x:definition.dirs[dir].x_offset+f*definition.frame_w,y:definition.y,w:manifest.tile_w,h:manifest.tile_h};
    valid=valid&&result?.source==='c1'&&JSON.stringify(result.crop)===JSON.stringify(expected);
   }
   ok(valid,id+' '+anim+' '+dir+' todos os recortes correspondem ao manifesto');
   eq(B.playerFrame(id,anim,dir,definition.frames).crop,B.playerFrame(id,anim,dir,0).crop,id+' '+anim+' '+dir+' ciclo volta ao primeiro frame');
  }
 }
 for(const anim of ['wave','phone','sit']){
  const f=B.playerFrame(id,anim,'down',1);
  ok(f.source==='b2'&&f.img.src===B.B2_SHEETS[id][anim]&&f.crop.w===16&&f.crop.h===16,id+' '+anim+' mantém recurso real B2');
 }
 for(let i=0;i<manifest.expressions.length;i++){
  const expression=manifest.expressions[i];
  const f=B.playerPortraitFrame(id,expression),w=manifest.portrait_w,h=manifest.portrait_h;
  eq(f.crop,{x:(i%meta.portraitCols)*w,y:Math.floor(i/meta.portraitCols)*h,w,h},id+' retrato '+expression+' recorte correto');
 }
 eq(B.playerPortraitFrame(id,'desconhecida').crop,B.playerPortraitFrame(id,'neutral').crop,id+' expressão desconhecida usa neutra');
 for(const size of [32,48,96]){
  draws.length=0;B.drawPlayerArt(id,'idle','down',0,40,50,size,size);
  const draw=draws.at(-1),scale=draw[7]/draw[3];
  ok(draw[0]===shared&&draw[7]/draw[8]===32/48&&Math.abs(draw[6]+meta.footY*scale-(50+size))<1e-9,id+' '+size+'px preserva aspecto e âncora do pé');
 }
 B.newGame(id);B.state.scene='walk';B.state.energy=15;B.state.happy=90;
 eq(B.playerMood(),'tired',id+' HUD seleciona retrato cansado');
 B.state.energy=100;eq(B.playerMood(),'happy',id+' HUD seleciona retrato feliz');
 B.state.happy=10;eq(B.playerMood(),'sad',id+' HUD seleciona retrato triste');
 draws.length=0;B.drawPlayerPortrait(id,0,0,48,'angry');
 const [vx,vy,vw,vh]=meta.portraitView,cell=B.playerPortraitFrame(id,'angry').crop;
 eq(draws.at(-1).slice(1,5),[cell.x+vx,cell.y+vy,vw,vh],id+' retrato real recortado sem deformação');
}
draws.length=0;B.renderTitle();
ok(ids.every(id=>draws.some(d=>d[0].src===B.TRIO_SHEETS[id].idle&&d[2]===manifest.characters[id].animations.idle.y)),'menu inicial mostra os 3 sprites C1');
console.log('== C1 / falhas simuladas de imagem ==');
failSources.add(B.C1_DATA.assets.joyce.movement);
invalidSizes.add(B.C1_DATA.assets.matheus.movement);
failSources.add(B.C1_DATA.assets.joyce.portrait);
B.loadTRIOSprites();B.loadPlayerPortraits();
for(const id of ['joyce','matheus']){
 for(const anim of ['idle','walk','run']){
  eq(B.TRIO[id].loadedFrames[anim].length,B.B2_COUNTS[anim]*4,id+' '+anim+' fallback conserva contagem B2');
  const f=B.playerFrame(id,anim,'right',B.B2_COUNTS[anim]+1);
  ok(f.source==='b2'&&f.img.src===B.B2_SHEETS[id][anim]&&f.crop.x===32&&f.crop.y===16,id+' '+anim+' fallback conserva recortes e ciclo B2');
 }
}
ok(B.playerFrame('lavinia','walk','left',0).source==='c1','falhas dos outros personagens não afetam Lavínia');
ok(B.playerPortraitFrame('joyce','angry').source==='b2','erro no retrato C1 usa retrato B2');
failSources.add(B.B2_SHEETS.joyce.idle);failSources.add(B.B2_PLAYER_PORTRAITS.joyce);
B.loadTRIOSprites();B.loadPlayerPortraits();
eq(B.playerFrame('joyce','idle','down',0),null,'dupla falha não retorna frame inválido');
eq(B.playerPortraitFrame('joyce'),null,'dupla falha não retorna retrato inválido');
draws.length=0;B.drawPlayerArt('joyce','idle','down',0,0,0,32,32);
ok(draws.length>0&&!(draws.at(-1)[0] instanceof MockImage),'dupla falha usa canvas procedural legado');
draws.length=0;B.drawPlayerPortrait('joyce',0,0,32);
ok(draws.length>0&&!(draws.at(-1)[0] instanceof MockImage),'retrato procedural seguro quando ambas as imagens falham');
failSources.clear();invalidSizes.clear();B.loadTRIOSprites();B.loadPlayerPortraits();
ok(ids.every(id=>B.playerFrame(id,'idle','down',0).source==='c1'&&B.playerPortraitFrame(id).source==='c1'),'carregamento normal restaurado');
console.log('\n'+pass+' verificações C1 passaram, 0 falharam');
