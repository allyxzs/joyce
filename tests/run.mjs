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
const drawnTexts = [];
function ctxStub() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(t, p) {
      if (p === 'measureText') return s => {
        const size = parseFloat((String(t.font || '10px').match(/[\d.]+/) || [10])[0]);
        return { width: String(s).length * size * 0.6 };
      };
      if (p === 'fillText') return (txt, x, y) =>
        drawnTexts.push({ txt: String(txt), x, y, font: t.font });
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
 PHOTOS,collectPhoto,settings,UI,PAL,contrastRatio,bestTextOn,skyTint,windowsLit,
 shadowOffset,tilePainter,sseed,particles,updateParticles,particlesEnabled,
 renderHUD,renderTitle,renderDialogue,renderSettings,dispatchDialog,dispatchSettings,
 touch,touchSynth,renderToast,renderArcade,startClassMinigame,updateJoyce,
 SETTINGS_ROWS,saveSettings,loadSettings,periodName,interactTarget,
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
// regressão 3.0.2: sair de sala do sul não pode cair no interior decorativo
// fechado do andar (loop refeitório/cantina/artes/música/professores).
// BFS a partir do spawn de destino de CADA porta: andar/corredor e pátio
// precisam ser regiões grandes; sala pequena precisa ser explorável.
for (const id in J.MAPS) for (const d of J.MAPS[id].doors) {
  const m = J.MAPS[d.to];
  const seen = bfs(m, Math.floor(d.tx / 32), Math.floor(d.ty / 32));
  const min = (d.to === 'externa' || d.to === 'andar1' || d.to === 'andar2') ? 300 : 20;
  ok(seen.size > min, `spawn ${id} -> ${d.to} não é armadilha (${seen.size} tiles)`);
}
// entrada e saída do refeitório: interior alcança a porta de volta
{
  const m = J.MAPS.refeitorio;
  const seen = bfs(m, 7, 9);
  ok(reachableOrAdjacent(seen, 7, 10), 'refeitório: spawn de entrada alcança a porta de saída');
  const back = m.doors[0];
  const hall = bfs(J.MAPS.andar1, Math.floor(back.tx / 32), Math.floor(back.ty / 32));
  ok(hall.has('19,15'), 'refeitório: saída cai no corredor do 1º andar (alcança 19,15)');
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

console.log('== fotografias escondidas (3.0) ==');
J.newGame(); J.state.scene = 'walk';
ok(J.PHOTOS.length === 5, 'existem 5 fotografias escondidas');
ok(new Set(J.PHOTOS.map(p => p.id)).size === 5, 'ids das fotografias são únicos');
const photoEntry = { externa: [19, 5], biblioteca: [7, 10], salaartes: [6, 8], andar2: [4, 14] };
for (const ph of J.PHOTOS) {
  if (ph.id === 'sala-antiga') continue; // atrás da chave, testada abaixo
  const seen = bfs(J.MAPS[ph.map], ...photoEntry[ph.map]);
  ok(reachableOrAdjacent(seen, ph.x, ph.y), `foto ${ph.id} alcançável por BFS em ${ph.map}`);
}
// sala antiga: inalcançável trancada, alcançável depois da chave
J.buildAllMaps();
let seenOld = bfs(J.MAPS.andar2, 4, 14);
ok(!reachableOrAdjacent(seenOld, 27, 4) || !seenOld.has('26,8'),
  'foto da sala antiga exige a chave');
J.MAPS.andar2.g[J.MAPS.andar2.doorAntiga.y][J.MAPS.andar2.doorAntiga.x] = 'x';
seenOld = bfs(J.MAPS.andar2, 4, 14);
ok(reachableOrAdjacent(seenOld, 27, 4), 'foto da sala antiga alcançável após destrancar');
// coleta idempotente e contador da galeria
J.newGame(); J.state.scene = 'walk';
ok(J.collectPhoto('jardim') === true && J.state.collect === 1, 'coletar foto soma na galeria');
ok(J.collectPhoto('jardim') === false && J.state.collect === 1, 'coletar a mesma foto não duplica');
ok(J.collectPhoto('inexistente') === false, 'foto inexistente é recusada');
for (const ph of J.PHOTOS) J.collectPhoto(ph.id);
ok(J.state.collect === 5 && J.state.photos.length === 5, 'galeria completa com 5/5');
J.newGame();
ok(J.state.collect === 0 && J.state.photos.length === 0, 'novo jogo zera a galeria');
// interagir perto do brilho coleta de verdade
J.state.scene = 'walk';
J.switchMap('externa', 31 * 32, 5 * 32); J.joyce.dir = 'r';
const tgt = J.interactTarget();
ok(tgt.type === 'photo' && tgt.ph.id === 'jardim', 'alvo de interação perto do jardim é a foto');
J.doInteract();
ok(J.state.photos.includes('jardim'), 'E coleta a fotografia do jardim');

console.log('== save v3 / migração do v2 ==');
// save v2 realista: relacionamento, missão, posição, foto antiga
storeData.set('joyce_bts_save_v1', JSON.stringify({
  version: 2, time: 600, day: 3, weekday: 3, weather: 'sol', energy: 80, happy: 75,
  money: 37, know: 30, soc: 25, creat: 20, rep: 40, trust: {}, flags: { achou_foto: true, leu_bilhete: true },
  quests: { bilhete: { done: false, state: 2 } },
  inventory: [{ id: 'foto', n: 1 }, { id: 'caderno', n: 1 }],
  rel: { mina: 44, theo: 12 }, msgs: [], unlockedEnds: [], collect: 1,
  seenIntro: true, map: 'biblioteca', lastPos: { x: 7 * 32 + 16, y: 10 * 32 + 16 },
}));
J.continueGame();
ok(J.state.map.id === 'biblioteca', 'migração v2 mantém o mapa');
ok(J.getRel('mina') === 44 && J.getRel('theo') === 12, 'migração v2 mantém relacionamentos');
ok(J.QUESTS.bilhete.state === 2, 'migração v2 mantém missões');
ok(J.state.photos.includes('sala-antiga') && J.state.collect === 1,
  'migração v2 converte a foto antiga para a galeria');
ok(J.state.money === 37 && J.state.day === 3, 'migração v2 mantém dinheiro e dia');
J.saveGame();
const savedV3 = JSON.parse(storeData.get('joyce_bts_save_v1'));
ok(savedV3.version === 3, 'save novo é gravado como v3');
ok(Array.isArray(savedV3.photos) && savedV3.photos.includes('sala-antiga'),
  'save v3 grava as fotografias');
ok(savedV3.settings && typeof savedV3.settings.fontScale === 'number',
  'save v3 grava as configurações de acessibilidade');
// save corrompido nas partes novas também é saneado
storeData.set('joyce_bts_save_v1', JSON.stringify({
  version: 3, photos: ['jardim', 'hackeada', 42, null], collect: 99,
  settings: { fontScale: 7, particles: 'sim', music: 'alto' }, map: 'externa',
}));
J.continueGame();
ok(J.state.photos.length === 1 && J.state.collect === 1,
  'fotos inválidas do save são descartadas e o contador é refeito');
ok(J.settings.fontScale === 1, 'escala de fonte inválida volta para 100%');
ok(Number.isFinite(J.settings.music), 'volume corrompido é saneado');
J.settings.fontScale = 1.3; J.settings.particles = false; J.saveSettings();
J.settings.fontScale = 1; J.settings.particles = true; J.loadSettings();
ok(J.settings.fontScale === 1.3 && J.settings.particles === false,
  'configurações persistem na chave própria');
J.settings.fontScale = 1; J.settings.particles = true; J.saveSettings();

console.log('== luz por horário / entardecer ==');
J.newGame(); J.state.scene = 'walk';
J.state.time = 7 * 60 + 20;
ok(!J.windowsLit(), 'janelas apagadas de manhã');
const tintManha = J.skyTint();
J.state.time = 12 * 60;
ok(J.skyTint() === null, 'meio-dia sem tinta no pátio');
J.state.time = 17 * 60;
ok(J.windowsLit(), 'janelas acesas no entardecer');
ok(J.skyTint() && J.skyTint() !== tintManha, 'tinta do entardecer difere da manhã');
ok(J.periodName() === 'entardecer', 'período das 17h é entardecer');
ok(J.shadowOffset() > 0, 'sombra pende para leste à tarde');
J.state.time = 8 * 60;
ok(J.shadowOffset() < 0, 'sombra pende para oeste de manhã');
// o dia não termina mais às 15h: dá para viver o entardecer
J.state.day = 1; J.state.weekday = 1; J.state.time = 15 * 60; J.state.scene = 'walk';
for (let i = 0; i < 60; i++) J.timeTick(1 / 60);
ok(J.state.day === 1, 'às 15h o dia continua (fim de tarde jogável)');
J.state.time = 17.5 * 60 - 1;
for (let i = 0; i < 120; i++) J.timeTick(1 / 60);
ok(J.state.day === 2, 'o dia termina às 17h30');

console.log('== tiles determinísticos ==');
function recordTile(ch, seed) {
  const calls = [];
  const g = { fillStyle: '', strokeStyle: '',
    fillRect: (...a) => calls.push(['r', g.fillStyle, ...a.map(v => Math.round(v))]),
    strokeRect: (...a) => calls.push(['s', ...a.map(v => Math.round(v))]),
    beginPath() {}, arc: (...a) => calls.push(['a', g.fillStyle, ...a.slice(0, 3).map(v => Math.round(v))]),
    ellipse: (...a) => calls.push(['e', ...a.slice(0, 4).map(v => Math.round(v))]),
    fill() {}, stroke() {} };
  J.tilePainter(ch, g, 0, 0, seed);
  return JSON.stringify(calls);
}
ok(recordTile('g', J.sseed(3, 4)) === recordTile('g', J.sseed(3, 4)),
  'mesmo tile desenha igual sempre (determinístico)');
ok(recordTile('g', J.sseed(3, 4)) !== recordTile('g', J.sseed(9, 4)),
  'grama varia de tile para tile');
ok(recordTile('p', J.sseed(1, 1)) !== recordTile('p', J.sseed(2, 1)),
  'calçada varia de tile para tile');
J.state.time = 12 * 60;
const winDay = recordTile('w', 0.5);
J.state.time = 17 * 60;
ok(recordTile('w', 0.5) !== winDay, 'janela muda de desenho quando acende');
J.state.time = 10 * 60;

console.log('== partículas e reduzir movimento ==');
J.newGame(); J.state.scene = 'walk'; J.switchMap('externa', 19 * 32, 21 * 32);
J.settings.particles = true; J.settings.reduceMotion = false;
J.updateParticles(0.016);
ok(J.particles.length > 0, 'folhas caem no pátio');
const px0 = J.particles[0].x + J.particles[0].y;
J.updateParticles(0.5);
ok(J.particles[0].x + J.particles[0].y !== px0, 'partículas se movem');
J.settings.particles = false; J.updateParticles(0.016);
ok(J.particles.length === 0 && !J.particlesEnabled(), 'desligar partículas limpa a tela');
J.settings.particles = true; J.settings.reduceMotion = true; J.updateParticles(0.016);
ok(J.particles.length === 0 && !J.particlesEnabled(),
  'reduzir movimento também desliga partículas');
J.settings.reduceMotion = false;

console.log('== diálogo typewriter pulável ==');
J.newGame(); J.state.scene = 'walk';
const mina = J.npcInstances.find(n => n.def.id === 'mina');
J.startDialogue(mina);
ok((J.dlg.shown || 0) === 0, 'diálogo começa com a frase escondida');
J.justK[' '] = true; J.dispatchDialog(); J.clearJust();
ok(J.dlg.shown >= J.dlg.lines[0].length && J.dlg.idx === 0,
  'primeiro Espaço completa a frase sem avançar');
J.justK[' '] = true; J.dispatchDialog(); J.clearJust();
ok(J.dlg.idx === 1 || J.state.scene === 'choice', 'segundo Espaço avança o diálogo');
J.settings.reduceMotion = true;
J.startDialogue(mina);
drawnTexts.length = 0; J.renderDialogue();
ok(drawnTexts.some(t => t.txt.length >= 20),
  'com reduzir movimento a frase aparece inteira');
J.settings.reduceMotion = false;

console.log('== contraste menu/HUD/diálogo ==');
const paper = '#fff8e7';
ok(J.contrastRatio(J.UI.menuText, paper) >= 4.5,
  `menu: texto no painel pautado (${J.contrastRatio(J.UI.menuText, paper).toFixed(1)}:1)`);
ok(J.contrastRatio(J.UI.menuSelText, J.UI.menuSelBg) >= 4.5,
  `menu: item selecionado (${J.contrastRatio(J.UI.menuSelText, J.UI.menuSelBg).toFixed(1)}:1)`);
ok(J.contrastRatio(J.UI.hudText, paper) >= 4.5, 'HUD: texto principal legível');
ok(J.contrastRatio(J.UI.hudMuted, paper) >= 4.5, 'HUD: texto secundário legível');
ok(J.contrastRatio(J.UI.dlgText, paper) >= 4.5, 'diálogo: texto legível');
let tagOk = true;
for (const n of J.NPCS)
  if (J.contrastRatio(J.bestTextOn(n.shirt), n.shirt) < 4.5) tagOk = false;
ok(tagOk, 'etiqueta de nome legível para os 22 personagens');

console.log('== HUD dentro da tela / fonte maior ==');
for (const scale of [1, 1.3]) {
  J.settings.fontScale = scale;
  J.newGame(); J.state.scene = 'walk'; J.state.time = 17 * 60 + 5;
  drawnTexts.length = 0; J.renderHUD();
  const fora = drawnTexts.filter(t => {
    const size = parseFloat((String(t.font).match(/[\d.]+/) || [10])[0]);
    return t.x < 0 || t.x + t.txt.length * size * 0.6 > 640 || t.y > 360;
  });
  ok(fora.length === 0, `HUD com fonte ${Math.round(scale * 100)}% sem texto cortado`);
  ok(drawnTexts.some(t => /interagir/.test(t.txt)), 'dica de teclas presente no HUD');
}
J.settings.fontScale = 1;

console.log('== configurações de acessibilidade ==');
ok(J.SETTINGS_ROWS.length === 5, 'configurações têm volume + 3 opções de acessibilidade');
J.settings.sel = 2; J.settings.fontScale = 1;
J.justK['ArrowRight'] = true; J.dispatchSettings(); J.clearJust();
ok(J.settings.fontScale === 1.15, 'seta aumenta a fonte para 115%');
J.justK['ArrowRight'] = true; J.dispatchSettings(); J.clearJust();
J.justK['ArrowRight'] = true; J.dispatchSettings(); J.clearJust();
ok(J.settings.fontScale === 1.3, 'fonte para no teto de 130%');
J.settings.fontScale = 1; J.settings.sel = 0;

console.log('== mobile 390px / acessibilidade do canvas ==');
ok(/width:min\(100vw/.test(html), 'canvas nunca passa da largura da tela');
ok(/<meta name="viewport" content="width=device-width/.test(html), 'viewport mobile presente');
const padCols = html.match(/grid-template-columns:repeat\(3,(\d+)px\);gap:(\d+)px/);
const padW = padCols ? 3 * +padCols[1] + 2 * +padCols[2] + 10 : 999;
ok(padW <= 390, `grade de botões touch cabe em 390px (${padW}px)`);
const joy = html.match(/#joyBase\{[^}]*width:min\(30vw,(\d+)px\)/);
ok(joy && Math.min(0.30 * 390, +joy[1]) + 16 < 390, 'joystick cabe em 390px');
ok(/aria-label="JOYCE[^"]*WASD/.test(html), 'canvas tem aria-label com instruções');
ok(/tabindex="0"/.test(html), 'canvas é focável pelo teclado');
ok(/canvas:focus-visible\{outline:3px solid/.test(html), 'foco visível no canvas');
ok(!/Lia/.test(html.replace(/data:image\/png;base64,[A-Za-z0-9+/=]+/g,'').replace(/biblioteca/gi, '')), 'sem sprite/menção da Lia no jogo');

console.log('== regressões da gameplay 2026-12-18 ==');
// setas do teclado não podem ser apagadas pelo touchSynth sem toque
J.newGame(); J.state.scene = 'walk';
J.switchMap('externa', 12 * 32, 20 * 32);
J.keys['ArrowRight'] = true;
const gx0 = J.joyce.x;
for (let i = 0; i < 30; i++) { J.touchSynth(); J.updateJoyce(1 / 60); }
ok(J.joyce.x > gx0 + 20, 'Joyce anda com a seta do teclado (touchSynth não apaga)');
J.keys['ArrowRight'] = false;
// fliperama abre sem crash: bricks existe já no primeiro render
J.startArcade();
ok(Array.isArray(J.arcade.bricks) && J.arcade.bricks.length === 40,
  'fliperama nasce com 40 tijolos (sem null no render)');
let arcadeRenderOk = true;
try { J.renderArcade(); } catch (e) { arcadeRenderOk = false; }
ok(arcadeRenderOk, 'render do fliperama não crasha ao abrir');
J.arcade.bricks.forEach(b => b.alive = false);
J.updateArcade(1 / 60);
ok(J.arcade.bricks.every(b => b.alive), 'tijolos renascem sem virar null');
// toast longo quebra em linhas dentro da tela
drawnTexts.length = 0;
J.state.scene = 'walk';
J.state.toast = { txt: 'Fotografia encontrada (2/5): Final do interclasse. 1994: a arquibancada de pé no apito final.', t: 4 };
J.renderToast();
const toastLines = drawnTexts.slice();
ok(toastLines.length >= 2, 'toast longo quebra em várias linhas');
ok(toastLines.every(t => t.x >= 0 && t.x < 640), 'linhas do toast dentro da tela');
J.state.toast = null;
// matéria da aula é a anunciada na lousa
J.newGame(); J.state.scene = 'aula'; J.state.currentSubject = 'Português';
J.startClassMinigame();
ok(J.state.currentSubject === 'Português' && J.mg.kind === 'words',
  'minigame segue a matéria da lousa (Português = palavras)');
J.endMinigame();
J.startMinigame('words'); J.mg.score = 100; J.endMinigame();
ok(J.state.flags.ultima_nota === 10, 'acertar a palavra inteira vale nota 10');

console.log('== versão ==');
ok(J.VERSION === '3.1.0', `VERSION exportada (${J.VERSION})`);

console.log(`\n${pass} passaram, ${fail} falharam`);
process.exit(fail ? 1 : 0);
