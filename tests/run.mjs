// Testes headless do JOYCE — carrega o script de game/index.html com stubs
// de DOM/Canvas e verifica jogabilidade real (alcance, save, efeitos, tempo).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'game/index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const code = scripts[scripts.length - 1];

// ---------- stubs ----------
function ctxStub() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(t, p) {
      if (p === 'measureText') return s => ({ width: String(s).length * 6 });
      if (p === 'createLinearGradient') return () => grad;
      if (p === 'canvas') return { width: 640, height: 360 };
      return typeof t[p] !== 'undefined' ? t[p] : () => {};
    },
    set(t, p, v) { t[p] = v; return true; },
  });
}
function elStub() {
  return {
    width: 640, height: 360, style: {}, classList: { add() {}, toggle() {} },
    getContext: () => ctxStub(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 120, height: 120 }),
    addEventListener() {}, appendChild() {}, textContent: '', className: '', title: '',
  };
}
const storeData = new Map();
globalThis.window = globalThis;
globalThis.document = { getElementById: () => elStub(), createElement: () => elStub() };
Object.defineProperty(globalThis, 'navigator', { value: { maxTouchPoints: 0 }, configurable: true });
globalThis.addEventListener = () => {};
globalThis.requestAnimationFrame = () => {};
globalThis.localStorage = {
  getItem: k => (storeData.has(k) ? storeData.get(k) : null),
  setItem: (k, v) => storeData.set(k, String(v)),
  removeItem: k => storeData.delete(k),
};

const expose = `;globalThis.__J={state,joyce,MAPS,QUESTS,NPCS,SCHEDULES,DLG,REL,dlg,arcade,
 buildAllMaps,spawnNPCs,switchMap,solidAt,saveGame,loadGame,newGame,continueGame,
 dlgEffect,chooseOption,startDialogue,interactTile,doInteract,useDoor,timeTick,endDay,
 evaluateEndings,hasItem,addItem,getRel,addRel,updateCamera,renderMap,startMinigame,
 updateMinigame,endMinigame,startArcade,updateArcade,questProgress,npcInstances,
 updateNPCs,keys,justK,clearJust,VERSION:(typeof VERSION!=='undefined'?VERSION:null),
 get camX(){return camX},get camY(){return camY},get mg(){return mg}};`;
eval(code + expose);
const J = globalThis.__J;

// ---------- mini framework ----------
let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FALHA ' + name); }
}
function bfs(map, sx, sy) {
  const seen = new Set([sx + ',' + sy]); const q = [[sx, sy]];
  while (q.length) {
    const [x, y] = q.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (!seen.has(k) && !J.solidAt(map, nx, ny)) { seen.add(k); q.push([nx, ny]); }
    }
  }
  return seen;
}
// tile alcançável ou adjacente alcançável (para interagir de frente)
function reachableOrAdjacent(seen, x, y) {
  return seen.has(x + ',' + y) || seen.has((x + 1) + ',' + y) || seen.has((x - 1) + ',' + y)
    || seen.has(x + ',' + (y + 1)) || seen.has(x + ',' + (y - 1));
}

console.log('== mundo / alcance ==');
J.buildAllMaps(); J.spawnNPCs();
const ext = bfs(J.MAPS.externa, 19, 5);
ok(ext.size > 500, `pátio explorável (${ext.size} tiles)`);
ok(reachableOrAdjacent(ext, 24, 4), 'mural do bilhete alcançável');
ok(reachableOrAdjacent(ext, 3, 15), 'banco alcançável');
ok(reachableOrAdjacent(ext, 30, 21), 'carros/estacionamento alcançável');
ok(reachableOrAdjacent(ext, 19, 19), 'porta de entrada da escola alcançável');
const a1 = bfs(J.MAPS.andar1, 19, 26);
ok(a1.size > 400, `1º andar explorável (${a1.size} tiles)`);
for (const d of J.MAPS.andar1.doors) {
  const tx = Math.floor((d.x + d.w / 2) / 32), ty = Math.floor((d.y + d.h / 2) / 32);
  ok(reachableOrAdjacent(a1, tx, ty), `porta andar1 -> ${d.to} alcançável`);
}
const a2 = bfs(J.MAPS.andar2, 4, 14);
ok(a2.size > 400, `2º andar explorável (${a2.size} tiles)`);
for (const d of J.MAPS.andar2.doors) {
  const tx = Math.floor((d.x + d.w / 2) / 32), ty = Math.floor((d.y + d.h / 2) / 32);
  ok(reachableOrAdjacent(a2, tx, ty), `porta andar2 -> ${d.to} alcançável`);
}
ok(reachableOrAdjacent(a2, 41, 12), 'fliperama alcançável');
ok(reachableOrAdjacent(a1, 3, 13), 'armários (chave) alcançáveis');
// sala antiga trancada: interior NÃO alcançável sem chave
ok(!a2.has('26,6') && !a2.has('27,6'), 'sala antiga trancada sem a chave');
// destinos das portas: spawn dentro do mapa e não sólido
for (const id in J.MAPS) for (const d of J.MAPS[id].doors) {
  const m = J.MAPS[d.to];
  ok(!!m && !J.solidAt(m, Math.floor(d.tx / 32), Math.floor(d.ty / 32)),
    `destino ${id} -> ${d.to} válido e livre`);
}
// salas pequenas: spawn da porta de volta alcançável a partir do interior
for (const id of ['sala1a', 'sala1b', 'cantina', 'refeitorio', 'biblioteca', 'labinfo', 'labciencias', 'salaartes', 'salamusica', 'professores']) {
  const m = J.MAPS[id];
  const seen = bfs(m, Math.floor(m.doors[0].x / 32), Math.floor(m.doors[0].y / 32) - 1);
  ok(seen.size > 20, `${id} explorável por dentro (${seen.size} tiles)`);
}

console.log('== câmera em mapa pequeno ==');
J.switchMap('sala1b', 7 * 32, 8 * 32);
for (let i = 0; i < 120; i++) J.updateCamera(1 / 60);
let renderOk = true;
try { J.renderMap(); } catch (e) { renderOk = false; }
ok(renderOk, 'renderMap não quebra em sala menor que a tela');
ok(J.camX <= 0 && J.camY <= 0, `câmera centraliza sala pequena (cam ${J.camX.toFixed(0)},${J.camY.toFixed(0)})`);

console.log('== NPCs / rotinas ==');
ok(J.NPCS.length === 22, '22 NPCs');
for (const n of J.NPCS) {
  ok(!!J.SCHEDULES[n.id], `rotina existe para ${n.id}`);
  ok(!!J.DLG[n.id], `diálogo existe para ${n.id}`);
}
J.state.time = 8 * 60; J.state.scene = 'walk';
J.updateNPCs(0.016);
const theo = J.npcInstances.find(n => n.def.id === 'theo');
ok(theo.map === 'sala1b', `Théo segue a rotina (está em ${theo.map})`);
// sem dois NPCs exatamente sobrepostos no mesmo mapa
const posKeys = new Set(); let overlap = 0;
for (const n of J.npcInstances) {
  const k = n.map + ':' + Math.round(n.x) + ',' + Math.round(n.y);
  if (posKeys.has(k)) overlap++; posKeys.add(k);
}
ok(overlap === 0, `nenhum NPC sobreposto (${overlap} colisões)`);

console.log('== diálogo / efeitos ==');
J.newGame(); J.state.scene = 'walk';
const duda = J.npcInstances.find(n => n.def.id === 'duda');
J.startDialogue(duda);
const creat0 = J.state.creat;
J.chooseOption(0); // "+5|Creatividade+3|flag:pintura_mural"
ok(J.getRel('duda') === 5, 'escolha soma relacionamento');
ok(J.state.creat === creat0 + 3, 'efeito Creatividade+3 aplicado');
ok(J.state.flags.pintura_mural === true, 'flag da escolha aplicada');
const tonho = J.npcInstances.find(n => n.def.id === 'tonho');
J.startDialogue(tonho);
const en0 = J.state.energy;
J.chooseOption(0); // "+5|Energia-10|..."
ok(J.state.energy === en0 - 10, 'efeito Energia-10 aplicado');
const rafa = J.npcInstances.find(n => n.def.id === 'rafa');
J.startDialogue(rafa);
J.chooseOption(1); // "+0|rel-3"
ok(J.getRel('rafa') === 0, 'efeito rel-3 aplicado (clamp em 0)');

console.log('== cadeia de missões (bilhete -> chave -> sala antiga) ==');
J.newGame(); J.state.scene = 'walk';
J.switchMap('externa', 24 * 32, 5 * 32); J.joyce.dir = 'b';
J.doInteract(); // mural
ok(J.hasItem('bilhete') && J.QUESTS.bilhete.state >= 1, 'bilhete lido no mural');
J.switchMap('andar1', 3 * 32, 14 * 32); J.joyce.dir = 'b';
J.doInteract(); // armário
ok(J.hasItem('chave'), 'chave enferrujada no armário');
J.switchMap('andar2', 26 * 32, 10 * 32); J.joyce.dir = 'b';
J.doInteract(); // porta trancada
ok(J.state.flags.sala_antiga_aberta === true, 'sala antiga destrancada com a chave');
const a2b = bfs(J.MAPS.andar2, 4, 14);
ok(a2b.has('26,6') || a2b.has('27,6'), 'interior da sala antiga alcançável após destrancar');
J.interactTile('O', 27, 4);
ok(J.hasItem('foto'), 'fotografia de 1994 encontrada');
ok(J.state.flags.respondeu_bilhete === true, 'resposta ao bilhete deixada');
ok(J.QUESTS.sala_antiga.done && J.QUESTS.bilhete.done, 'missões sala_antiga e bilhete concluídas');

console.log('== aula pela lousa ==');
J.newGame(); J.state.scene = 'walk';
J.switchMap('sala1b', 7 * 32, 3 * 32); J.joyce.dir = 'b';
J.doInteract(); // lousa (tile M dentro da sala)
ok(J.state.scene === 'aula', `lousa inicia a aula (cena=${J.state.scene})`);

console.log('== tempo / campainha / fim do dia ==');
J.newGame(); J.state.scene = 'walk'; J.state.time = 7 * 60 + 29;
J.state.toast = null;
for (let i = 0; i < 60; i++) J.timeTick(1 / 60); // ~4 min de jogo
ok(J.state.toast && /Campainha/.test(J.state.toast.txt), 'campainha das 7h30 toca');
J.state.day = 1; J.state.weekday = 1; J.state.time = 15 * 60;
const ends0 = J.state.unlockedEnds.length;
J.endDay();
ok(J.state.day === 2 && J.state.weekday === 2, 'fim do dia avança para terça');
ok(J.state.unlockedEnds.length === ends0, 'final NÃO é desbloqueado antes do último dia');
ok(J.state.weather === 'chuva', 'evento especial do dia 2 (chuva) aplicado');

console.log('== save / load ==');
J.newGame(); J.state.scene = 'walk';
J.switchMap('biblioteca', 7 * 32, 10 * 32);
J.state.money = 42; J.addRel('mina', 33); J.addItem('livro', 1);
J.saveGame();
J.newGame();
ok(J.state.money === 15, 'novo jogo reseta o estado');
J.continueGame();
ok(J.state.map.id === 'biblioteca', `load restaura o mapa (está em ${J.state.map.id})`);
ok(Math.abs(J.joyce.x - (7 * 32 + 16)) < 2 && Math.abs(J.joyce.y - (10 * 32 + 16)) < 2,
  `load restaura a posição (${J.joyce.x},${J.joyce.y})`);
ok(J.state.money === 42 && J.getRel('mina') === 33 && J.hasItem('livro'), 'load restaura dinheiro/relacionamento/itens');
// save corrompido não quebra nem gera NaN
storeData.set('joyce_bts_save_v1', JSON.stringify({ time: 'x', money: null, inventory: [{ id: 'nada', n: 9 }, { id: 'lanche', n: 2 }], map: 'inexistente', lastPos: { x: 'a' } }));
J.continueGame();
ok(Number.isFinite(J.state.money) && Number.isFinite(J.state.time), 'save corrompido é saneado (sem NaN)');
ok(J.state.map.id === 'externa', 'mapa inválido do save cai para o pátio');
ok(!J.hasItem('nada') && J.hasItem('lanche'), 'itens inválidos do save são descartados');

console.log('== minigames ==');
J.newGame(); J.state.scene = 'walk';
J.startMinigame('words');
const word = J.mg.words.join('');
// escolhe as letras na ordem certa pelas teclas 1..n
for (const ch of word) {
  const idx = J.mg.order.findIndex((li, i) => J.mg.words[li] === ch && !J.mg.picked.includes(i));
  J.justK[String(idx + 1)] = true;
  J.updateMinigame(0.016); J.clearJust();
  if (!J.mg) break;
}
ok(J.mg === null && J.state.scene === 'walk', 'minigame de palavras vencível escolhendo letras');
J.startArcade();
const bx0 = J.arcade.bx;
for (let i = 0; i < 30; i++) J.updateArcade(1 / 60);
ok(J.arcade.bx !== bx0, 'fliperama move a bola com dt');

console.log('== versão ==');
ok(J.VERSION === '2.0.0', `VERSION exportada (${J.VERSION})`);

console.log(`\n${pass} passaram, ${fail} falharam`);
process.exit(fail ? 1 : 0);
