# Estrutura do Projeto JOYCE

## Entregue nesta versão (vertical slice HTML/Canvas)
```
joyce/ (v3.0.0)
├── game/
│   └── index.html            # Jogo completo, autocontido, offline
├── assets/
│   └── characters/
│       └── joyce.svg         # Referência original e desenho procedimental de Joyce
├── data/
│   ├── dialogues/
│   │   └── intro.json        # Diálogos da introdução
├── scenes/
│   └── main.tscn             # Cena-alvo Godot (estrutura de player + mundo)
├── scripts/
│   ├── core/main.gd          # Esqueleto principal Godot (pátio procedural)
│   └── player/player.gd      # Esqueleto do jogador Godot (movimento)
├── tests/
│   └── run.mjs               # 202 testes headless do jogo HTML
├── Makefile                  # make verify
├── docs/
│   ├── ROADMAP.md            # Status implementado vs planejado
│   ├── ESTRUTURA.md          # (este arquivo)
│   └── assets/               # Capturas reais do jogo (README)
├── .github/workflows/ci.yml  # CI (make verify)
├── project.godot             # Configuração Godot 4.x (640x360, canvas_items)
├── LICENSE
├── CHANGELOG.md
└── README.md
```

## Estrutura-alvo Godot (não concluída nesta slice)
Conforme o requisito do briefing, a organização futura segue:

```
assets/characters/   sprites de Joyce e NPCs
assets/portraits/    retratos de diálogo
assets/tilesets/     tiles 32x32 dos ambientes
assets/environments/ decoração
assets/animations/   animações
assets/audio/        músicas e SFX
assets/fonts/        fontes pixel
assets/ui/           interface
scenes/player/       jogador
scenes/maps/         mapas escolares
scenes/npcs/         personagens
scenes/menus/        menus e telas
scenes/minigames/    atividades de aula
scenes/events/       eventos especiais
scripts/core/        núcleo do jogo
scripts/player/      controles do jogador
scripts/dialogue/    sistema de diálogos
scripts/quests/      missões
scripts/inventory/   inventário
scripts/relationships/ relacionamentos
scripts/time/        relógio escolar
scripts/save/        salvamento
data/characters/     dados dos NPCs
data/dialogues/      textos localizados
data/items/          itens
data/quests/         missões
tests/               testes
tools/               scripts auxiliares
docs/                documentação
```

## Tecnologias da vertical slice
- Canvas 2D 640×360 com renderização nearest-neighbor (pixel art nítida)
- JavaScript vanilla sem dependências externas
- WebAudio para síntese de sons e músicas (offline)
- LocalStorage para salvamento persistente

## Cópias de segurança
O arquivo `game/index.html` concentra toda a lógica, arte procedural e conteúdo. É o ponto único de execução e distribuição desta versão.

## Recursos de personagens — C1

- `assets/trio/c1/`: manifesto original, atlas PNG e retratos brutos.
- `scripts/tools/embed_c1.py`: valida os recursos PNG e atualiza exclusivamente o bloco C1_DATA do HTML; requer Python + Pillow apenas no desenvolvimento.
- `game/index.html`: contém os recursos C1 e as alternativas B2 em base64; a execução final continua offline e autocontida.
- `tests/trio.mjs`: 104 verificações de B2 e 165 específicas do C1.
