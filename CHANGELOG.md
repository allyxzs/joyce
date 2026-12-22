# Changelog

## 3.1.0 — The Trio Update · 22 de dezembro de 2026

- Reformulação dos cenários escolares, fachada, jardim, quadra, salas, biblioteca e laboratórios. Iluminação por horário, chuva, sombras e detalhes animados com redução de movimento.
- Novo visual de Joyce, Matheus e Lavínia, retratos dos colegas, abertura ilustrada e cartões de campanha.
- Mapa com rotas até o objetivo, diário, painel de contexto, JoyPhone com boletim, controles por toque e escolhas de diálogo.
- Festival com três desafios individuais, duas decisões coletivas e efeitos no pátio e no epílogo.
- Correções de horários, encontros, notas, controle de volume, finais e persistência. Cópias JSON por personagem e confirmação de importação.
- Novos testes de integração, incluindo os caminhos da recepção até a sala antiga e de cada protagonista até o festival.

## 3.1.0 em desenvolvimento — Checkpoint C1 (sobre 3.0.2)

- Integração dos três atlas de movimento originais C1: 4 frames idle, 6 walk, 8 run em quatro direções, 32×48.
- Três folhas de retratos, dez células por personagem (48×48); HUD contextual (neutro/feliz/triste/cansado).
- Originais incorporados em base64; recortes pelo manifesto, ajuste proporcional e pivô de contato com o chão. Ações especiais e fallback B2 preservados.
- 236 testes legados intactos, 104 testes B2 mantidos e adaptados às novas dimensões, 165 verificações C1 adicionadas. Total: 505 aprovados.
- Arte provisória deliberadamente não alterada; várias sequências repetem frames e retratos têm duplicatas. C2 ainda não iniciado.

## 3.1.0 em desenvolvimento — Checkpoint B2 (sobre 3.0.2)

- Seleção de Joyce, Matheus e Lavínia em Novo Jogo e Continuar; cartões com sprites e retratos, teclado e toque direto.
- Campanhas independentes, confirmação antes de substituir, migração de saves antigos somente para Joyce.
- Sprite da campanha ativa na exploração, introdução, aula e final; nomes e tratamento atualizados nos diálogos, HUD, diário e mochila.
- PNGs e retratos incorporados ao HTML, fallback procedural e funcionamento sem rede.
- Mantidos os 236 testes originais; adicionadas 104 verificações B2, todas aprovadas.
- A versão-base continua 3.0.2 até o release final. Arte/frames repetidos do Checkpoint A e teste manual real no navegador continuam pendentes.

## 3.0.2 — Refeitório sem saída, nunca mais

Bug reportado pela allyson jogando: ao entrar no refeitório, não tinha como sair.

- **Causa**: a porta de volta do refeitório jogava a Joyce para dentro do bloco decorativo fechado do 1º andar, cuja única porta levava de volta ao refeitório. Loop sem saída para o corredor. O mesmo defeito existia na cantina, sala de artes, sala de música e sala dos professores.
- **Correção**: o spawn de retorno das cinco salas do sul agora cai no lado do corredor da porta. As portas das salas nos andares viraram tile de porta sólido (`D`), em vez de piso de madeira atravessável que deixava entrar andando no interior decorativo fechado.
- **Regressão**: BFS a partir do spawn de destino de todas as portas (andar e pátio precisam ser regiões grandes, sala pequena precisa ser explorável) e entrada/saída do refeitório conferidas. Suíte de 210 para **236 verificações**, rejogada com teclado real entrando e saindo das cinco salas.

## 3.0.1 — Gameplay de verdade, bugs de verdade

Correções encontradas jogando a 3.0.0 com teclado real em navegador headless (título, intro, pátio, diálogo, JoyPhone, aula, fliperama, fotografias, save e mobile), todas reproduzidas antes e com teste de regressão:

- **Setas do teclado não moviam a Joyce**: o joystick virtual apagava as teclas de seta a cada frame mesmo sem toque na tela; só WASD andava. Agora o toque só mexe nas setas que ele mesmo ligou.
- **Fliperama crashava ao abrir** (`Cannot read properties of null`): os tijolos nasciam `null` e o render do mesmo frame quebrava o jogo. Tijolos nascem prontos e renascem sem virar `null`.
- **Toast longo vazava da caixa** e sobrepunha o diálogo (ex.: fotografia encontrada); agora quebra em linhas e sobe quando há diálogo. Placas idem.
- **Aula anunciava uma matéria e cobrava outra** (lousa de Português, desafio de Matemática): o minigame segue a matéria da lousa.
- **Nota injusta nos minigames de tarefa única**: acertar a palavra inteira valia no máximo nota 3; a nota agora é proporcional ao teto de cada minigame.
- Suíte expandida de 202 para **210 verificações**.

## 3.0.0 — A escola ganha vida

Identidade visual nova, **caderno de escola ao entardecer** (laranja da Joyce, azul do tênis, roxo do crepúsculo), sem mascote de outros projetos e sem UI padronizada:

- **Tiles texturizados** com variação determinística por posição: grama com tufos/flores raras, calçada/piso/quadra com rejunte e desgaste, parede com rodapé e sombra, cerca e cerca viva, árvores e plantas em camadas, estantes/armários com lombadas, carros com cor variada.
- **Luz por horário**: tinta suave conforme o relógio (manhã dourada, dia claro, fim de tarde quente, entardecer laranja → roxo), janelas e postes acendendo a partir das 16h30. O dia foi estendido de 15h para **17h30** (campainhas de fim das aulas e entardecer, alunos no pátio às 16h) para o entardecer ser jogável.
- **Sombras de contato** em personagens e objetos, com direção conforme o sol; **partículas leves** (folhas no pátio, poeira na sala antiga/biblioteca) respeitando `prefers-reduced-motion` e com opção de desligar.
- **Título**: menu sobre painel pautado translúcido com contraste garantido (antes "Continuar" sumia nas janelas do prédio), Joyce acenando, versão no rodapé.
- **HUD etiqueta de caderno**: barras e atributos legíveis, contador de fotos, rastreador de missões medido pelo texto e dica de teclas sempre inteira na tela (antes cortava no canto).
- **Diálogo**: retrato maior, nome em etiqueta na cor da roupa do personagem com texto de contraste garantido, efeito de máquina de escrever pulável (primeiro toque completa a frase). Diário, mochila, mapa, pausa, escolhas e configurações na mesma página pautada.
- **5 fotografias escondidas** (jardim, quadra, biblioteca, sala de artes e sala antiga atrás da chave), com brilho discreto no cenário, galeria do JoyPhone com miniaturas/descrições/dicas e teste BFS de alcance de todas. Antes a galeria mostrava x/5 com só 1 foto existente.
- **Acessibilidade**: fonte do HUD/diálogo em 100/115/130%, reduzir movimento, desligar partículas, foco visível nos menus e no canvas, `aria-label` com instruções; configurações persistem em chave própria e no save.
- **Save v3**: migra v1/v2 sem perder relacionamento, missões, posição, dinheiro nem a fotografia antiga (vira a foto da sala antiga na galeria); dados corrompidos continuam saneados, inclusive fotos e configurações inválidas.
- NPCs que trocam de mapa na frente da jogadora entram com fade em vez de piscar.
- **Publicação fechada**: capturas reais novas em `docs/assets/` (título, pátio manhã/entardecer, diálogo, galeria, missões, mobile e GIF), link "Jogar agora" no topo do README e `.github/workflows/ci.yml` no repositório.
- Suíte headless expandida de 133 para **202 verificações** (contraste menu/HUD/diálogo/etiquetas, HUD sem corte em 100/130%, mobile 390px, BFS das fotos, migração v2→v3, tiles determinísticos, luz, partículas, typewriter).

Limites que continuam: Godot é só esqueleto não executado; NPCs teleportam entre mapas (com fade); salas fachada não visitáveis; áudio sintetizado; verificação mobile por captura headless + testes de layout, sem aparelho físico nesta entrega.

## 2.0.0 — A escola abre de verdade

Correções (todas reproduzidas antes, com teste):

- **Interior intransitável**: o tile de piso `k` dos andares (e do estacionamento) estava no conjunto de sólidos — 1º andar tinha 44 tiles andáveis e nenhuma porta de sala/cantina/biblioteca/armário era alcançável. Piso liberado; bancada de laboratório (`C`) agora é sólida.
- **Sala antiga destrancada de nascença**: a entrada era um tile andável; agora nasce como porta trancada (`X`) e só abre com a chave enferrujada.
- **Câmera em sala pequena quebrava o render**: clamp com máximo negativo jogava a câmera para fora do mapa e `renderMap` acessava linhas inexistentes. Câmera centraliza mapas menores que a tela.
- **Save ignorava mapa e posição**: eram gravados mas nunca lidos — “Continuar” sempre voltava ao pátio. Save v2 restaura mapa/posição, saneia valores corrompidos (sem NaN, itens inválidos descartados) e migra o relacionamento do Théo do save 1.x.
- **Efeitos de diálogo nomeados nunca aplicavam**: `Creatividade+3`, `Energia-10`, `rel-3` etc. não casavam com o parser. Agora aplicam (criatividade, energia, conhecimento, sociabilidade, reputação, ânimo e relacionamento).
- **Lousa nunca iniciava a aula**: as salas usam o tile `M` (mural/lousa) e o código esperava `B`, que nenhum mapa usa; além disso a placa da sala roubava a interação. Interagir com a lousa agora abre a aula da disciplina.
- **Campainha muda**: comparava horas com minutos. Toca em 7h30, 9h, 10h, 10h30, 12h, 13h e 14h30.
- **Eventos por dia nunca aconteciam** (chuva na terça, feira de ciências na quarta…) e o final era “desbloqueado” já no primeiro dia. Eventos aplicados no virar do dia; final avaliado só na sexta. Tela de fim de dia mostra o dia que terminou.
- **Théo sem rotina nem diálogo**: o id `théo` não casava com as chaves `theo` de rotina/diálogo. Id normalizado.
- **NPCs sobrepostos**: vários nasciam no mesmo slot ao trocar de mapa; agora procuram um tile livre próximo.
- **Minigame de palavras era loteria**: embaralhar e torcer. Agora as teclas 1..n escolhem as letras na ordem (Backspace desfaz).
- **Fliperama dependia do fps** e a bola podia atravessar a raquete; movimento com `dt`, colisões direcionais e nova fileira de tijolos ao limpar a tela.
- Novo jogo reseta também confiança, “já conheceu”, campainha e estado de cenas; configurações voltam para a tela de onde vieram; seleção da mochila nunca aponta para item removido; som de passo sem metralhadora.
- HUD sem texto vazando da caixa, toast sem cobrir o rastreador de missões, rótulos dos apps do celular legíveis com destaque do app selecionado, Joyce de frente na tela de título.

Novidades:

- Scripts Godot que `scenes/main.tscn` referenciava e não existiam: `scripts/core/main.gd` (pátio procedural) e `scripts/player/player.gd` (movimento WASD/setas + Shift, desenho procedural).
- Suíte de testes headless (`tests/run.mjs`, 133 verificações) + `make verify` + CI.
- Favicon e meta description no HTML; README com capturas reais do jogo.

## 1.0.0 — Vertical Slice

- First-day school loop with arrival, exploration, NPC interaction and mystery hook.
- Procedural pixel-art school exterior with collision boundaries.
- Joyce CharacterBody2D with walk/run animation, pixel-art drawing and reference-based design.
- Time of day, energy, money, knowledge, sociability and quest journal HUD.
- Dialogue choices, persistent friendship/reputation variables and local save/load.
- Phone overlay and journal overlay.
- Mobile edition: touch joystick and buttons.
