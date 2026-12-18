# JOYCE — De Volta à Escola

## ▶ [Jogar agora](https://allyxzs.github.io/joyce/game/)

![versão](https://img.shields.io/badge/vers%C3%A3o-3.0.2-e8843d)
![CI](https://github.com/allyxzs/joyce/actions/workflows/ci.yml/badge.svg)
![testes](https://img.shields.io/badge/testes-202%20verdes-3de08a)
![offline](https://img.shields.io/badge/offline-sem%20depend%C3%AAncias-5b4a9e)

![JOYCE — tela de título ao entardecer](docs/assets/cover.png)

Uma aventura escolar em pixel art sobre recomeços, amizades, escolhas e os segredos que ficam escondidos nos corredores. Joyce volta à Escola Estadual Joyce Prado e tem uma semana (segunda a sexta) para fazer amigos, ir bem nas aulas e descobrir o que a sala antiga guarda desde 1994.

![Joyce atravessando o pátio no entardecer](docs/assets/demo.gif)

## Como jogar

Clique em **Jogar agora** acima ou abra `game/index.html` em um navegador moderno — funciona **offline**, sem instalação e sem dependências. Clique na tela e pressione **Enter** para iniciar (o áudio é liberado na primeira interação).

| Tecla | Ação |
|---|---|
| WASD / setas | mover |
| Shift | correr |
| E | interagir (pessoas, portas, mural, lousa, armários, fotografias…) |
| Espaço / Enter | avançar diálogo e confirmar |
| 1–9 | escolher resposta / letra do minigame |
| I | mochila |
| P | celular JoyPhone |
| J | diário de missões |
| M | mapa da escola |
| Esc | pausa / voltar |

No celular, controles touch aparecem automaticamente (joystick + botões).

| Pátio de manhã | Pátio no entardecer |
|---|---|
| ![Pátio de manhã](docs/assets/patio-manha.png) | ![Pátio no entardecer, janelas acesas](docs/assets/patio-entardecer.png) |

## O que tem no jogo

- **Escola explorável**: pátio, quadra, jardim, estacionamento, recepção, salas 1A/1B, secretaria, cantina, refeitório, biblioteca, laboratórios de informática e ciências, salas de artes e música, sala dos professores — e a sala antiga desativada, trancada.
- **22 personagens** com sprite, retrato, personalidade, rotina por horário (inclusive o pátio no entardecer), diálogo com escolhas e relacionamento que persiste no save.
- **6 missões**: o primeiro dia, novos amigos, o bilhete misterioso, o segredo da biblioteca, o fliperama esquecido e o mistério da sala desativada.
- **5 fotografias escondidas** de 1994 espalhadas pela escola, com galeria e dicas no JoyPhone.
- **Aulas e minigames**: matemática, organizar letras, quiz, memória, programação, pixel art, precisão esportiva e ciências — interaja com a lousa da sala para começar.
- **Fliperama PolyRumble**: quebra-blocos jogável no 2º andar (a missão pede 30.000 pontos).
- **Celular JoyPhone** com 9 apps, mochila com itens utilizáveis, relógio escolar com campainha, clima, eventos por dia da semana e **7 finais** (6 comuns + 1 secreto).
- **Dia até o entardecer**: as aulas acabam às 15h, mas o dia segue até 17h30 — fim de tarde livre, luz mudando e janelas acendendo.
- **Save automático** no fim de cada dia e manual no menu de pausa (LocalStorage), restaurando mapa e posição.

![Diálogo com retrato e etiqueta de nome](docs/assets/dialogo.png)
![Galeria de fotografias no JoyPhone](docs/assets/celular.png)
![Diário de missões em página pautada](docs/assets/missoes.png)
![Controles touch no celular](docs/assets/mobile.png)

## Acessibilidade

Em **Configurações** (título ou pausa):

- **Fonte do HUD/diálogo** em 100%, 115% ou 130%;
- **Partículas** (folhas no pátio, poeira na sala antiga) ligadas ou desligadas;
- **Reduzir movimento**: desliga partículas, o efeito de máquina de escrever e animações de fundo — e já vem ligado se o seu sistema pedir `prefers-reduced-motion`.

O canvas é focável pelo teclado, com foco visível e `aria-label` com as instruções. Menu, HUD e diálogo usam painéis de caderno pautado com contraste medido nos testes (texto principal acima de 14:1; item selecionado 7,2:1).

## Novidades da 3.0.0 — "A escola ganha vida"

- **Identidade visual própria**: caderno de escola ao entardecer — laranja do detalhe da Joyce, azul do tênis e roxo do crepúsculo. Menu, HUD, diálogo, diário, mochila e mapa viraram páginas pautadas com margem laranja.
- **Tiles texturizados** com variação determinística por posição: grama com tufos e flores raras, calçada e piso com rejunte e desgaste, parede com rodapé, cerca viva e árvores em camadas, estantes com lombadas coloridas.
- **Luz por horário**: manhã dourada, dia claro, fim de tarde quente e entardecer laranja virando roxo; janelas e postes acendem a partir das 16h30. O dia foi estendido até 17h30 para o entardecer ser jogável.
- **Sombras de contato** em personagens e objetos, pendendo conforme o sol; partículas leves de folhas e poeira respeitando reduzir movimento.
- **Título novo**: menu sobre painel pautado translúcido com contraste garantido em todos os itens (o "Continuar" não some mais nas janelas), Joyce acenando.
- **HUD etiqueta de caderno** legível, com a dica de teclas sempre inteira na tela; diálogo com retrato maior, nome em etiqueta colorida por personagem e máquina de escrever pulável.
- **5 fotografias escondidas** de verdade (jardim, quadra, biblioteca, sala de artes e sala antiga), galeria do JoyPhone com miniaturas e dicas, alcance garantido por BFS nos testes.
- **Acessibilidade**: escala de fonte, reduzir movimento, desligar partículas, foco visível e `aria-label` no canvas.
- **Save v3** migrando o v2 (e o 1.x) sem perder relacionamento, missões, posição nem a fotografia antiga; configurações de acessibilidade persistem.
- NPCs que trocam de mapa na sua frente agora entram com fade discreto em vez de piscar.
- Suíte expandida para **202 verificações**, capturas reais novas e CI no repositório.

Detalhes no [CHANGELOG](CHANGELOG.md). A 2.0.0 tinha corrigido a escola intransitável (piso sólido), a sala antiga destrancada de nascença, câmera em salas pequenas, save que ignorava mapa/posição, efeitos de diálogo que não aplicavam, lousa que não iniciava aula e mais — histórico completo no changelog.

## Estrutura

```
game/index.html          # jogo completo, autocontido, offline (Canvas 2D 640×360)
assets/characters/       # referência visual da Joyce (SVG)
data/dialogues/          # diálogos da introdução (JSON)
project.godot, scenes/   # estrutura-alvo Godot 4.x
scripts/                 # esqueleto Godot (main + player)
tests/run.mjs            # 202 testes headless (node tests/run.mjs)
docs/                    # estrutura, roadmap e capturas (docs/assets/)
.github/workflows/ci.yml # CI: make verify a cada push/PR
```

## Testes

```bash
make verify   # ou: node tests/run.mjs
```

Os testes carregam o script real do jogo com stubs de DOM/Canvas e verificam alcance de mapas/portas/fotografias (BFS), cadeia de missões bilhete → chave → sala antiga, efeitos de diálogo, campainha, fim do dia, save/load (migração v2→v3 e save corrompido), minigames, contraste mínimo de menu/HUD/diálogo/etiquetas de nome, HUD sem texto cortado com fonte em 100% e 130%, layout mobile em 390px sem overflow, tiles determinísticos, luz por horário e partículas.

## Limites honestos

- A versão jogável completa é a do navegador. O projeto Godot é um esqueleto de migração (pátio procedural + movimento), **não** foi executado no Godot nesta entrega e não substitui o HTML.
- NPCs ainda trocam de mapa por teleporte (agora com fade quando a troca é visível) — não atravessam portas andando.
- As salas "fachada" dos andares (interiores decorativos atrás das paredes) não são visitáveis — as salas de verdade são os mapas ligados pelas portas.
- Áudio é sintetizado via WebAudio; sem trilha gravada.
- A verificação mobile desta entrega foi por captura em Chromium headless a 390px e testes de layout, sem aparelho físico; a detecção de toque é a mesma das versões anteriores.
- O jogo é pt-BR; tradução EN/ES dos diálogos seria uma versão própria.

## Créditos

Projeto original **JOYCE — De Volta à Escola**. Arte procedural e código criados para este projeto; a Joyce foi desenhada a partir da referência visual oficial (cabelo castanho volumoso, moletom branco, calça cargo escura, detalhe laranja, letra J e tênis com detalhes azuis).
