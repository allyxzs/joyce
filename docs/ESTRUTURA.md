# JOYCE 3.1.0 · Guia do projeto

O código que roda no navegador está em `game/index.html`. A área lógica mede 640 × 360 e os pisos usam peças de 32 × 32. Os mapas mantêm seus códigos de colisão e saída. A tela usa Canvas 2D e o áudio começa após a primeira interação.

## Onde alterar

| Área | Referências no código |
| --- | --- |
| Personagens e retratos | TRIO, C1_DATA, playerFrame, playerPortraitFrame, drawPlayerArt |
| Escola | buildAllMaps, tilePainter, drawFloor, renderSchool, treeSprite |
| Navegação | routeList, nextStop, routePath, renderBigMap |
| Semana e festival | SPECIAL_EVENTS, FESTIVAL, dispatchFestival, finishFestival, evaluateEndings |
| Conversas e aulas | DLG, CLASS_SCHED, startClassMinigame, updateMinigame |
| Controles e menus | initTouch, selectAt, playerSelectPointer, update, render |
| Persistência | playerSaveKey, saveGame, loadGame, encodeSlot, decodeSlot |

O cenário estático em memória é substituído ao mudar de sala, iluminação das janelas ou acesso à sala antiga. A busca em largura percorre as conexões entre mapas e depois as células livres do ambiente atual. O caminho é recalculado quando mudam o mapa, a célula de origem, o destino ou a abertura da sala antiga.

O identificador de formato 3.1.0-c1 descreve o atlas. O identificador de save continua em 3 para permitir a leitura de campanhas anteriores. A versão do jogo é 3.1.0. O projeto Godot, o SVG antigo e os dados auxiliares foram preservados como material de desenvolvimento. O jogo completo desta edição está no HTML.

## Recursos gráficos

Os PNGs atuais estão em `assets/trio/c1/`. As três folhas de movimento contêm 72 quadros cada, com células de 32 × 48. Há dez retratos de 48 × 48 por personagem e ações compactas de sentar, acenar e usar o celular. A arte provisória anterior foi preservada em `assets/trio/archive/c1/`.

A partir da raiz, instale a dependência opcional com `npm install --no-save --no-package-lock @napi-rs/canvas@0.1.100`. Use Python com Pillow para a incorporação.

- `node scripts/tools/art.cjs` redesenha os PNGs atuais. Pule esse comando se editou as imagens manualmente.
- `python3 scripts/tools/embed_c1.py` valida os recortes e incorpora os PNGs no HTML.
- `make verify` executa 236 testes gerais, 104 do trio, 165 de animações e 90 de integração da edição atual. A checagem Godot apenas confirma a presença dos dois scripts.
- `node tests/preview.cjs` decodifica os PNGs e gera 56 cenas em `tests/browser-output/` com Canvas nativo e DOM simulado. Os estados de inspeção incluem cenas posicionadas para conferir o desenho.
- `python3 tests/browser_trio.py` é o teste opcional em Chromium via Playwright. Requer Playwright para Python e um Chromium instalado. A variável CHROME_PATH pode indicar o executável.

Na montagem deste pacote, a suíte de navegador ficou pendente por indisponibilidade do binário do Chromium. As capturas e os testes de integração cobrem lógica e desenho. Eventos reais de navegador, download de JSON, áudio e uso em aparelho físico ainda precisam de validação nesses ambientes.

Os registros em `historico/` pertencem a versões anteriores. Para reproduzir esta entrega, prefira as instruções da raiz.
