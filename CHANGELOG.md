# Changelog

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
