# JOYCE — De Volta à Escola

![JOYCE](assets/characters/joyce.svg)

Uma aventura escolar em pixel art sobre recomeços, amizades, escolhas e os segredos que ficam escondidos nos corredores.

## Estado desta entrega

Esta pasta contém uma vertical slice jogável v1.0.0 executada diretamente no navegador, sem internet, dependências externas ou instalação. Ela representa o primeiro dia escolar e já inclui exploração, mapas conectados, NPCs com rotinas, diálogos com escolhas, missões, atributos, inventário, celular, aulas, minigames, clima, relógio, áudio sintetizado, salvamento local e finais condicionais.

A referência visual anexada foi usada para criar uma sprite própria de Joyce em pixel art: cabelo castanho longo e volumoso, moletom branco, calça cargo escura, detalhe laranja, letra J e tênis com detalhes azuis. A imagem original não é usada como sprite de movimentação.

## Como jogar

Abra `game/index.html` em um navegador moderno. Clique na tela e pressione Enter para iniciar. O jogo funciona offline; o áudio é liberado na primeira interação do navegador.

Controles: WASD ou setas movem Joyce; Shift corre; E interage; Espaço avança diálogos e confirma ações; I abre a mochila; P abre o celular; J abre o diário; M abre o mapa; Esc pausa ou volta.

## Conteúdo implementado

A escola tem pátio, portão, fachada, quadra, arquibancadas, jardim, estacionamento, recepção, salas 1A e 1B, secretaria, cantina, refeitório, biblioteca, laboratório de informática, laboratório de ciências, sala de artes, sala de música, sala dos professores e a área secreta da sala antiga.

Há 22 personagens originais, pertencentes a grupos de estudantes estudiosos, populares, gamers, artistas, atletas, tímidos, engraçados e misteriosos, além de professores e funcionárias. Cada NPC possui sprite, retrato, personalidade, diálogo, rotina e relacionamento.

O primeiro ciclo narrativo inclui “O primeiro dia de aula”, “Conhecendo novos amigos”, “Um bilhete misterioso”, “O segredo da biblioteca”, “O fliperama esquecido” e “O mistério da sala desativada”.

Os minigames incluem matemática, organização de palavras, quiz de disciplinas, memória, programação, pixel art e precisão esportiva. O fliperama PolyRumble tem uma partida funcional de quebra-blocos.

## Estrutura

`game/index.html` é a build jogável autocontida. `project.godot` e `scenes/` documentam a estrutura-alvo para a migração modular para Godot 4.x. `assets/characters/joyce.svg` é um recurso original de referência. `data/dialogues/intro.json` e `data/localization.csv` registram o conteúdo inicial de narrativa e localização. `CHANGELOG.md` contém o roadmap técnico.

## Tecnologias da vertical slice

Canvas 2D com resolução interna 640×360, renderização nearest-neighbor, JavaScript sem dependências, WebAudio sintetizado e LocalStorage protegido para salvamento offline.

## Roadmap honesto

A migração para uma implementação Godot modular com cenas `.tscn`, GDScript separado, TileMapLayer, NavigationAgent2D, exportação Linux/Windows, múltiplos slots e testes automatizados ainda não está concluída nesta vertical slice. A arquitetura documentada em `project.godot` e `scenes/` é o ponto de partida para essa etapa.

## Créditos

Projeto original JOYCE — De Volta à Escola. Arte procedural e código da vertical slice criados para este projeto. A personagem Joyce foi desenhada tomando a imagem anexada como referência visual oficial.
