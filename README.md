# JOYCE — De Volta à Escola

![versão](https://img.shields.io/badge/vers%C3%A3o-2.0.0-e8843d)
![CI](https://github.com/allyxzs/joyce/actions/workflows/ci.yml/badge.svg)
![testes](https://img.shields.io/badge/testes-133%20verdes-3de08a)
![offline](https://img.shields.io/badge/offline-sem%20depend%C3%AAncias-5b4a9e)

![JOYCE — tela de título](docs/assets/cover.png)

Uma aventura escolar em pixel art sobre recomeços, amizades, escolhas e os segredos que ficam escondidos nos corredores. Joyce volta à Escola Estadual Joyce Prado e tem uma semana (segunda a sexta) para fazer amigos, ir bem nas aulas e descobrir o que a sala antiga guarda desde 1994.

![Joyce explorando o pátio](docs/assets/demo.gif)

## Como jogar

Abra `game/index.html` em um navegador moderno — funciona **offline**, sem instalação e sem dependências. Clique na tela e pressione **Enter** para iniciar (o áudio é liberado na primeira interação).

| Tecla | Ação |
|---|---|
| WASD / setas | mover |
| Shift | correr |
| E | interagir (pessoas, portas, mural, lousa, armários…) |
| Espaço / Enter | avançar diálogo e confirmar |
| 1–9 | escolher resposta / letra do minigame |
| I | mochila |
| P | celular JoyPhone |
| J | diário de missões |
| M | mapa da escola |
| Esc | pausa / voltar |

No celular, controles touch aparecem automaticamente (joystick + botões).

![Pátio da escola](docs/assets/patio.png)

## O que tem no jogo

- **Escola explorável**: pátio, quadra, jardim, estacionamento, recepção, salas 1A/1B, secretaria, cantina, refeitório, biblioteca, laboratórios de informática e ciências, salas de artes e música, sala dos professores — e a sala antiga desativada, trancada.
- **22 personagens** com sprite, retrato, personalidade, rotina por horário, diálogo com escolhas e relacionamento que persiste no save.
- **6 missões**: o primeiro dia, novos amigos, o bilhete misterioso, o segredo da biblioteca, o fliperama esquecido e o mistério da sala desativada.
- **Aulas e minigames**: matemática, organizar letras, quiz, memória, programação, pixel art, precisão esportiva e ciências — interaja com a lousa da sala para começar.
- **Fliperama PolyRumble**: quebra-blocos jogável no 2º andar (a missão pede 30.000 pontos).
- **Celular JoyPhone** com 9 apps, mochila com itens utilizáveis, relógio escolar com campainha, clima, eventos por dia da semana e **7 finais** (6 comuns + 1 secreto).
- **Save automático** no fim de cada dia e manual no menu de pausa (LocalStorage), restaurando mapa e posição.

![Celular JoyPhone](docs/assets/celular.png)
![Diário de missões](docs/assets/missoes.png)
![Controles touch no celular](docs/assets/mobile.png)

## Novidades da 2.0.0

A 1.x tinha o interior da escola praticamente intransitável: o tile de piso dos andares estava marcado como sólido, então portas de salas, cantina, biblioteca e armários eram inalcançáveis (o 1º andar tinha só 44 tiles andáveis). A 2.0.0 corrige isso e mais:

- Escola inteira alcançável, verificada por busca em largura (BFS) em todos os mapas e portas;
- sala antiga nasce **trancada de verdade** (antes dava para entrar sem a chave);
- câmera centraliza salas menores que a tela (antes quebrava a renderização);
- save v2 restaura mapa/posição, saneia dados corrompidos e migra o save da 1.x;
- efeitos de diálogo nomeados (`Creatividade+3`, `Energia-10`…) agora são aplicados;
- lousa da sala inicia a aula (antes o mural roubava a interação);
- campainha toca nos horários certos, eventos de cada dia acontecem, final só é avaliado na sexta;
- minigame de palavras jogável por escolha de letras; fliperama independente de fps;
- Théo segue a rotina (id com acento não casava com diálogos/rotina);
- scripts Godot que a cena referenciava agora existem (`scripts/core/main.gd`, `scripts/player/player.gd`).

Detalhes no [CHANGELOG](CHANGELOG.md).

## Estrutura

```
game/index.html          # jogo completo, autocontido, offline (Canvas 2D 640×360)
assets/characters/       # referência visual da Joyce (SVG)
data/dialogues/          # diálogos da introdução (JSON)
project.godot, scenes/   # estrutura-alvo Godot 4.x
scripts/                 # esqueleto Godot (main + player)
tests/run.mjs            # 133 testes headless (node tests/run.mjs)
docs/                    # estrutura e roadmap
```

## Testes

```bash
make verify   # ou: node tests/run.mjs
```

Os testes carregam o script real do jogo com stubs de DOM/Canvas e verificam alcance de mapas/portas (BFS), cadeia de missões bilhete → chave → sala antiga, efeitos de diálogo, campainha, fim do dia, save/load (inclusive corrompido) e minigames.

## Limites honestos

- A versão jogável completa é a do navegador. O projeto Godot é um esqueleto de migração (pátio procedural + movimento), **não** foi executado no Godot nesta entrega e não substitui o HTML.
- NPCs trocam de mapa por teleporte fora da tela (não atravessam portas andando).
- As salas “fachada” dos andares (interiores decorativos atrás das paredes) não são visitáveis — as salas de verdade são os mapas ligados pelas portas.
- Colecionáveis: a galeria mostra x/5, mas só há 1 fotografia escondida por enquanto.
- Áudio é sintetizado via WebAudio; sem trilha gravada.

## Créditos

Projeto original **JOYCE — De Volta à Escola**. Arte procedural e código criados para este projeto; a Joyce foi desenhada a partir da referência visual oficial (cabelo castanho volumoso, moletom branco, calça cargo escura, detalhe laranja, letra J e tênis com detalhes azuis).
