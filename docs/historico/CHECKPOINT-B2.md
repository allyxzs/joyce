# JOYCE — The Trio Update | Checkpoint B2

Prévia da 3.1.0, construída a partir do Checkpoint B1 validado na versão 3.0.2.
A constante VERSION permanece 3.0.2 até o release completo; a tela de título identifica a prévia B2.

## Funcionalidades
- Novo Jogo e Continuar abrem o seletor de três personagens.
- Setas, WASD, teclas 1–3 ou clique/toque no cartão; Enter confirma, Esc volta.
- O menu touch da exploração é ocultado apenas no seletor, para permitir toque direto nos cartões e nos botões Voltar/Confirmar.
- Sprites e retratos próprios dos três personagens são incorporados ao HTML; renderização usa o personagem ativo na escola, introdução, aula e final.
- Nomes no HUD, mochila, diário e opções de diálogo; falas/adjetivos adaptados quando necessário. O nome da escola e o título do jogo não mudam.
- Mantidas as mesmas regras, velocidades, mapas, NPCs, seis missões, cinco fotografias e minigames.

## Salvamentos
| Personagem | Chave LocalStorage |
| --- | --- |
| Joyce | joyce_bts_save_v1 (original) |
| Matheus | joyce_bts_save_v1_matheus |
| Lavínia | joyce_bts_save_v1_lavinia |

Saves anteriores sem characterId são reconhecidos exclusivamente como Joyce. A estrutura version:3 é mantida, com metadado characterId nos saves novos.
Ao escolher Novo Jogo para um slot já ocupado, o primeiro Enter pede confirmação e o segundo substitui apenas o save escolhido. Esc/Cancelar preservam o conteúdo antigo. Um novo jogo confirmado é salvo de imediato, além do salvamento manual na pausa e automático ao fim do dia.
Os slots mantêm separadamente dinheiro, atributos, missões, relações, inventário, fotos, posição, dia e finais. A mudança de personagem acontece no menu principal, não durante a exploração. O botão Continuar não cria save vazio.
LocalStorage é por origem (protocolo, host e porta; comportamento de file:// varia). Para carregar um save do jogo anterior, use a mesma URL de antes. Não foi publicado nada no GitHub.

## Verificação
No diretório do repositório, execute:
```bash
make verify
```

Resultado obtido nesta entrega: 236 testes originais (arquivo tests/run.mjs preservado byte a byte) + 104 novos testes (tests/trio.mjs) = 340 aprovados, zero falhas. Log em VERIFICACAO-B2.txt.
Os testes B2 usam stubs de DOM, Canvas e Image que validam dimensões reais dos PNGs e inspecionam os argumentos da renderização. Verificam movimento, direção, sprites por personagem, seleção inclusive coordenadas de toque, substituição segura, isolamento, autosave, migração, diálogos e fallback. Não equivalem à execução visual num navegador.

## Teste manual recomendado
1. Abra game/index.html ou sirva o repositório localmente:
   `python3 -m http.server 8000 --bind 127.0.0.1`
2. Acesse http://localhost:8000/game/ (use a mesma origem do B1 para manter saves).
3. Inicie cada personagem pelo seletor e avance a introdução com Enter. Ande, corra, abra o celular e converse com um NPC.
4. Salve, volte ao título e escolha Continuar para cada personagem. Confirme que o progresso é independente.
5. Tente iniciar novo jogo em um slot ocupado; cancele e confirme que o save continua intacto.
6. No celular, confirme com E na tela de título, toque em um cartão e depois no botão Iniciar. Teste o joystick após entrar no jogo.

Teste browser automatizado opcional: tests/browser_trio.py (Python + Playwright e Chromium). Execute com um Chromium instalado no Playwright ou indique `CHROME_PATH=/caminho/do/chromium python3 tests/browser_trio.py`. O script usa contextos de navegador isolados e grava capturas em tests/browser-output.
O teste visual automatizado foi tentado durante a entrega, mas não executou: o Chromium do ambiente de desenvolvimento não possuía o binário. A validação visual em navegador real permanece pendente e deve ser feita antes de avançar.

## Limitações e escopo
- Só o núcleo B2 foi implementado; não é o release final 3.1.0.
- Os sprites vêm do Checkpoint A já fornecido. Algumas sequências são repetidas e expressões emocionais não são distintas; só o retrato neutro é integrado nesta etapa. Não foi feita nova arte.
- Os três personagens seguem a mesma campanha e possuem a mesma jogabilidade base. Histórias e habilidades exclusivas são uma decisão para uma etapa futura.
- Os screenshots/GIFs antigos do README são da versão-base; não são capturas desta prévia.
- Godot continua como estrutura para migração futura. Nenhuma exportação nativa ou publicação foi realizada.
