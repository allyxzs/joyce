# Roadmap — JOYCE Back To School

## Concluído (v3.0.0 — A escola ganha vida)
- Identidade caderno ao entardecer, tiles texturizados determinísticos, luz por horário com janelas acendendo, dia até 17h30, sombras de contato, partículas com reduzir movimento.
- 5 fotografias escondidas + galeria do JoyPhone, acessibilidade (fonte 100/115/130%, foco visível, aria-label), save v3 migrando o v2, 202 testes, capturas reais e CI no repositório.

## Concluído (v2.0.0)
- Escola inteira alcançável (BFS em todos os mapas/portas), sala antiga trancada de verdade, câmera em salas pequenas, save v2 com mapa/posição e saneamento, efeitos de diálogo nomeados, aula pela lousa, campainha, eventos por dia, final só na sexta, minigame de palavras jogável, fliperama com dt.
- Scripts Godot referenciados pela cena criados; testes automatizados (133) + CI.

## Concluído (vertical slice v1.0.0)
- Motor de jogo completo em HTML/Canvas: movimento com colisão por eixo, câmera suave, y-sort, transições entre mapas, tempo de jogo, clima, salvar/carregar.
- Sprites de Joyce em pixel art baseados na referência oficial (cabelo cacheado escuro, moletom branco, calça cargo com J e detalhe laranja, tênis com azul).
- Animações: andar 4 direções, correr, parada, sentar, celular, acenar.
- Retratos de NPC para 6 emoções.
- 8 mapas escolares conectados com decoração, portas, placas, colisões e transições.
- 22 NPCs com rotinas por horário, diálogos com escolhas e relacionamento persistente.
- Missões: primeiro dia, nova amiga, bilhete misterioso, biblioteca, fliperama, sala antiga.
- Minigames de aula: matemática, português, ciências, história, geografia, informática, artes, educação física.
- Celular JoyPhone com 9 apps funcionais.
- Inventário com 10 itens e uso de lanche/café.
- Fliperama PolyRumble funcional (30.000 pontos para missão).
- HUD de relógio, energia, ânimo, conhecimento, sociabilidade, reputação, dinheiro e missão ativa.
- Salvamento automático/manual via LocalStorage com múltiplas variáveis persistidas.
- 7 finais (6 comuns + 1 secreto).
- Tela de título, intro cinemática, créditos, configurações de áudio, pausa.
- Diário de missões e mapa da escola.

## Planejado para próxima versão (não concluído nesta vertical slice)
- Expandir para todos os 20+ NPCs com retratos, missões individuais e rotinas detalhadas por andar.
- 10 salas de aula com decoração individual e todas as disciplinas com minigame completo.
- Eventos especiais (festa, feira de ciências, campeonato esportivo, dia chuvoso, festival de talentos, falta de energia).
- Celular com mensagens de NPCs e rede social fictícia com interação (galeria concluída na 3.0.0).
- Sistema de atributos mais aprofundado (felicidade, confiança, dinheiro com compras).
- Finais alternativos expandidos e condições ocultas não reveladas.
- Easter eggs e salas secretas desbloqueáveis (colecionáveis concluídos na 3.0.0: 5 fotografias).
- Áudio com trilha sonora composta por faixas distintas por ambiente.
- Exportação para Linux e Windows via Godot 4.x (projetação em project.godot).
- Otimização para computadores modestos.

## Status
A vertical slice é jogável do início ao fim (primeiro dia + fim de semana/loop de dia seguinte). A arquitetura Godot permanece documentada em project.godot e scenes/ para migração modular.
