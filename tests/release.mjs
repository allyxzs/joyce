// Integração 3.1.0. Usa a mesma simulação de DOM da suíte principal.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env=read('./run.mjs').split('// ---------- stubs ----------')[1].split('const expose =')[0];
const js=[...read('../game/index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
eval(env);
eval(js+'\n;globalThis.game={state,joyce,openPlayerSelect,previewImport,decodeSlot,encodeSlot,newGame,continueGame,justK,update,render,selectAt,PLAYER_IDS,PHONE_APPS,FESTIVAL,MAPS,NPCS,QUESTS,REL,saveGame,readPlayerSave,addItem,addRel,evaluateEndings,switchMap,nextStop,routeList,routePath,solidAt,interactTarget,endDay,renderHUD,settings,playerSaveKey,startMinigame,keys,PHOTOS,festivalPoint,npcInstances,get mg(){return mg},set route(i){routeIndex=i}}');
const G=globalThis.game,{state:S,joyce:P,MAPS,QUESTS}=G;
const press=k=>{G.justK[k]=true;G.update(1/60)};
const tap=(x,y)=>{G.selectAt(x,y);G.update(1/60)};
let count=0;
function ok(expr,label){assert.ok(expr,label);count++;console.log('  ok  '+label)}
// Percorre passos de 2 px pelo resolvedor real de colisões. Pressiona E diante das portas.
const dirs=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
function step(x,y){
 const k=x>P.x?3:x<P.x?2:y>P.y?1:0;
 const n=Math.ceil((Math.abs(P.x-x)+Math.abs(P.y-y))/2);
 G.keys[dirs[k]]=true;
 for(let t=0;t<n;t++)G.update(2/90);
 delete G.keys[dirs[k]];
 assert.deepEqual([P.x,P.y],[x,y],'bloqueio em '+S.map.id);
}
function go(i){
 G.route=i;
 for(let hop=0;hop<7;hop++){
  const p=G.nextStop(),path=G.routePath(),m=S.map;
  const cells=path.slice(1);
  if(!p.local&&cells.at(-1)?.[0]===p.x&&cells.at(-1)?.[1]===p.y)cells.pop();
  for(const [x,y] of cells)step(32*x+16,32*y+16);
  const dx=p.x-(P.x>>5),dy=p.y-(P.y>>5);
  assert(Math.abs(dx)+Math.abs(dy)<=1,JSON.stringify([p,m.id,P.x>>5,P.y>>5]));
  P.dir=dx>0?'r':dx<0?'l':dy>0?'d':'b';
  if(p.local)return;
  assert.equal(G.interactTarget().type,'door',m.id+' → '+p.label);
  press('e');
  assert.notEqual(S.map,m);
 }
 throw Error('ciclo na rota '+i);
}
ok(S.scene==='title','entrada pelo título');
tap(127,179);ok(S.scene==='selectPlayer','toque em Novo Jogo');
for(const [i,id] of G.PLAYER_IDS.entries()){
 if(i)G.newGame(id);else press('Enter');
 for(let j=0;j<4;j++)press('Enter');
 ok(S.scene==='walk'&&S.characterId===id,id+' inicia a campanha');
 press('m');tap(551,115);ok(G.nextStop().name===G.FESTIVAL[id].verb,id+' escolhe o destino do festival');
 press('m');go(1);press('e');ok(S.scene==='festival',id+' alcança o local caminhando desde o pátio');
 tap(275,202);ok(G.mg.kind===G.FESTIVAL[id].game,id+' inicia o desafio');
 press('Escape');ok(!S.flags.eventReady&&S.scene==='walk',id+' pode tentar novamente');
 press('e');press('Enter');const before=S.money;
 if(!i)for(let j=0;j<12;j++)tap(250+j%8*18,85+Math.floor(j/8)*18);
 if(i===1){for(let t=0;t<41;t++)G.update(1/60);tap(295,237)}
 if(i===2){const seq=G.mg.memSeq.slice();for(let t=0;t<194;t++)G.update(1/60);for(const note of seq)press(dirs[note])}
 ok(S.scene==='walk'&&S.flags.eventReady&&S.money===before+8,id+' ganha o desafio');
 ok(G.continueGame(id)&&S.flags.eventReady,id+' recupera a atividade salva');
 go(1);press('e');tap(280,i===1?200:245);
 const branch=i===1?'stage':'memory';
 ok(S.flags.eventChoice===branch&&!G.festivalPoint(),id+' desbloqueia o desfecho '+branch);
 ok(G.readPlayerSave(id).data.flags.eventChoice===branch,id+' gravou a decisão no slot próprio');
 G.render();
}
for(const id of G.PLAYER_IDS)ok(G.continueGame(id)&&S.characterId===id&&S.flags.eventChoice===(id==='matheus'?'stage':'memory'),id+' tem progresso independente');
for(let i=2;i<15;i++){
 G.newGame();S.scene='walk';go(i);G.render();
 ok(S.map.id===G.routeList()[i][1],'rota até '+G.routeList()[i][0]);
}
// História principal, sem teleportes. A jogadora sai da entrada e volta ao pátio.
G.newGame();S.scene='walk';
go(0);press('e');ok(S.scene==='dialog','recepção de Dona Ceça');
for(let j=0;j<4&&S.scene==='dialog';j++)press('Enter');
press('1');ok(QUESTS.primeiro_dia.state===2,'orientação para a sala 1B');
go(0);ok(QUESTS.primeiro_dia.done,'chegada na 1B');
for(const flag of ['leu_bilhete','chave_pegou','sala_antiga_aberta','respondeu_bilhete']){
 go(0);press('e');
 ok(S.flags[flag],'história de 1994 • '+flag);
}
ok(S.photos.includes('sala-antiga')&&QUESTS.sala_antiga.done,'foto da estante');
G.saveGame();G.continueGame('joyce');ok(!G.solidAt(MAPS.andar2,26,9),'porta permanece destrancada');
for(let i=0;i<9;i++){
 press('p');tap(187+(i%3)*104,75+Math.floor(i/3)*86);G.render();
 ok(S.phoneApp===G.PHONE_APPS[i],'JoyPhone • '+G.PHONE_APPS[i]);
 tap(200,321);tap(200,321);
}
S.energy=54;press('i');tap(135,80);tap(374,180);ok(S.energy===74,'mochila por toque');tap(105,319);
for(let day=1;day<=5;day++){
 S.time=1049.99;G.update(1/60);G.render();
 ok(S.scene===(day===5?'ending':'endday'),'campainha no dia '+day);
 press('Enter');
}
ok(G.continueGame('joyce')&&S.scene==='ending','epílogo recuperado');
const students=G.NPCS.filter(n=>['aluno','aluna'].includes(n.role));
for(const [ending,setup] of Object.entries({
 jornada(){},exemplar(){S.know=65;S.rep=61},amizades(){students.slice(0,3).forEach(n=>G.addRel(n.id,42))},
 artista(){S.creat=57},descoberta(){S.flags.sala_antiga_aberta=true;QUESTS.sala_antiga.done=true},
 popular(){students.slice(0,6).forEach(n=>G.addRel(n.id,23))},secret(){G.addItem('livro',1);S.flags.respondeu_bilhete=true;G.addRel('luna',52)}
})){
 G.newGame('matheus');setup();G.evaluateEndings();G.saveGame();ok(S.finalCho===ending,'final '+ending);
}
G.newGame('matheus');ok(S.unlockedEnds.length===7,'coleção de finais por protagonista');
const write=localStorage.setItem;localStorage.setItem=()=>{throw new Error('quota')};
ok(!G.saveGame()&&S.toast.txt.includes('salvar'),'falha de armazenamento informada');
localStorage.setItem=write;
const exported=G.encodeSlot('matheus');
G.openPlayerSelect('continue');G.previewImport(exported);press('Escape');
ok(S.scene==='selectPlayer'&&G.encodeSlot('matheus')===exported,'cancelar importação mantém campanha');
const data=JSON.parse(exported);
data.data.money=409;
G.previewImport(JSON.stringify(data));ok(G.encodeSlot('matheus')===exported,'arquivo aguarda confirmação');
press('Enter');ok(G.readPlayerSave('matheus').data.money===409,'importação confirmada');
for(const invalid of ['{}','null','{',JSON.stringify({...data.data,characterId:'outro'}),JSON.stringify({...data.data,map:'constructor'}),JSON.stringify({...data.data,inventory:[{id:'hack',n:2}]})]){
 assert.throws(()=>G.decodeSlot(invalid));ok(G.readPlayerSave('matheus').data.money===409,'arquivo inválido rejeitado');
}
G.newGame('lavinia');S.scene='walk';G.startMinigame('math');
for(const answer of ['56','54','27']){for(const k of answer)press(k);press('Enter')}
ok(S.scene==='walk'&&S.flags.grades.at(-1).grade===10,'nota no boletim');
G.saveGame();G.continueGame('lavinia');ok(S.flags.grades.at(-1).grade===10,'boletim persistido');
console.log(count+' verificações 3.1.0 passaram, 0 falharam');
