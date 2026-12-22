<div align="center">
  <a href="https://allyxzs.github.io/joyce/game/">
    <img src="docs/assets/title.png" width="800" alt="JOYCE — De Volta à Escola. Joyce, Matheus e Lavínia na entrada da Escola Estadual Joyce Prado.">
  </a>

  <h1>JOYCE — De Volta à Escola</h1>
  <p><strong>3.1.0 · The Trio Update</strong> · Aventura escolar em pixel art · Português do Brasil</p>
  <p>
    <a href="https://allyxzs.github.io/joyce/game/"><strong>▶ Jogar no navegador</strong></a>
    &nbsp; · &nbsp;
    <a href="https://github.com/allyxzs/joyce/raw/refs/heads/main/game/index.html">Baixar o HTML offline</a>
    &nbsp; · &nbsp;
    <a href="CHANGELOG.md">Novidades da versão</a>
  </p>
</div>

É segunda-feira, sete da manhã. No mural da escola, alguém deixou um bilhete pedindo uma resposta. A assinatura é de **1994**.

Até o sinal de sexta, você tem cinco dias para investigar a sala antiga, fazer amizades e preparar o festival. Entre uma aula e outra, explore os **13 ambientes**, conheça os **22 personagens** que circulam pela escola e procure as **cinco fotografias** que ajudam a contar essa história.

## Quem vai voltar à escola?

Cada cartão guarda uma campanha. Você pode jogar com o trio inteiro sem apagar o progresso de ninguém.

<p align="center">
  <img src="docs/assets/trio.gif" width="640" alt="Seleção de personagem alternando entre Joyce, Matheus e Lavínia e mostrando as animações de cada um.">
</p>

| Protagonista | Desafio do festival | Como jogar |
| --- | --- | --- |
| [Joyce](docs/assets/festival-joyce.png) | Um mural para a turma | Vá ao ateliê e pinte 12 quadrados diferentes com as setas ou por toque. |
| [Matheus](docs/assets/festival-matheus.png) | A cesta da virada | Na quadra, arremesse quando o marcador passar pela faixa verde. |
| [Lavínia](docs/assets/festival-lavinia.png) | O som do recreio | Na sala de música, ouça a fita de 1994 e repita a sequência de oito setas. |

Depois do desafio, volte ao marcador dourado no pátio. A turma precisa decidir entre **um show e uma exposição das fotos de 1994**. A escolha muda o cenário e o epílogo. As amizades, as notas e o que você descobre durante a semana também contam para os **sete finais**.

## Da entrada ao festival

| A caminho da recepção | No ateliê com Joyce |
| :---: | :---: |
| ![Joyce caminha pelo pátio diante da fachada e encontra Luna.](docs/assets/patio.gif) | ![Duda apresenta o desafio e Joyce pinta os 12 quadrados do mural.](docs/assets/atelie.gif) |

1. Em **Novo Jogo**, escolha um cartão. Siga os pontos claros até a entrada, vire-se para a porta e pressione **E**.
2. Fale com **Dona Ceça** na recepção e procure a sala 1B. O primeiro destino do mapa acompanha a investigação.
3. Para começar o festival, pressione **M**, avance uma vez para a direita e feche o mapa. A trilha aponta o caminho até a atividade de quem você escolheu.

## A escola na versão 3.1.0

| Sala 1B · Antes da atividade | Biblioteca · Entre as estantes |
| :---: | :---: |
| ![Colegas e carteiras diante do quadro de Português na sala 1B.](docs/assets/sala1b.png) | ![Corredores de estantes e fotografia escondida na biblioteca.](docs/assets/biblioteca.png) |
| **Pátio · Chuva no fim da tarde** | **Mapa · Próxima passagem** |
| ![A quadra vista sob a chuva, com poças na calçada.](docs/assets/rain.png) | ![Mapa com rota marcada até a recepção de Dona Ceça.](docs/assets/map.png) |
| **Diário · Pistas e missões** | **JoyPhone · Mensagens, notas e fotos** |
| ![Diário com objetivos da semana e o projeto do festival.](docs/assets/journal.png) | ![Tela inicial do JoyPhone com nove aplicativos.](docs/assets/phone.png) |

## Controles

| Ação | Teclado |
| --- | --- |
| Caminhar ou correr | WASD ou setas · segure Shift para correr |
| Conversar, usar um objeto ou atravessar uma porta | E de frente para o alvo |
| Avançar ou confirmar | Enter ou Espaço |
| Escolher uma resposta | Número da opção ou setas e Enter |
| Traçar uma rota | M para abrir, ← ou → para trocar o destino, M para fechar |
| Diário, mochila e JoyPhone | J, I e P |
| Usar um item da mochila | Selecione com as setas e pressione Espaço |
| Pausar, voltar ou sair da atividade | Esc |

**No celular**, use o direcional e o botão E. Toque nos cartões, nas respostas e nos controles das atividades. Para trocar o destino no mapa, toque nas laterais da faixa amarela.

Em **Configurações**, ajuste música e efeitos separadamente, aumente o texto do painel e dos diálogos até 130%, desative partículas ou reduza o movimento.

## Jogar offline e guardar o progresso

Baixe [o HTML](https://github.com/allyxzs/joyce/raw/refs/heads/main/game/index.html) e abra o arquivo no navegador. O jogo inclui os desenhos e sintetiza o áudio após a primeira interação. O sinal toca às 17h30 e, na sexta, encerra a semana.

O jogo salva automaticamente durante a exploração, na virada do dia e nas etapas do festival. Para salvar na hora, abra **Esc → Salvar**.

**Para mudar de navegador, computador ou arquivo**, entre em **Continuar**, selecione o personagem e use **Exportar**. No novo local, use **Continuar → Importar**, confira o personagem e o dia e confirme. Cada arquivo JSON corresponde a uma campanha. O progresso local do site e o de uma cópia offline podem ficar separados.

## Desenvolvimento

A versão jogável está em [game/index.html](game/index.html), com Canvas 2D e Web Audio. O projeto Godot é uma base separada para migração. Para testar no navegador usando um endereço local estável, rode na raiz do repositório e acesse [a escola](http://127.0.0.1:8000/game/).

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

### Verificação

[![CI](https://github.com/allyxzs/joyce/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/allyxzs/joyce/actions/workflows/ci.yml)

Com Node.js 22 ou superior e GNU Make, execute `make verify`. As quatro suítes usam o JavaScript do jogo com DOM e Canvas simulados. Nenhuma dependência npm é necessária para esses testes.

| Suíte | Verificações da 3.1.0 |
| --- | ---: |
| [Mapas, jogabilidade, acessibilidade e regressões](tests/run.mjs) | 236 |
| [Seleção, personagens e campanhas independentes](tests/trio.mjs) | 104 |
| [Animações, retratos e recuperação de imagens](tests/trio.mjs) | 165 |
| [Rotas, festival, finais, boletim e transferência de progresso](tests/release.mjs) | 90 |
| **Total** | **595** |

Os GIFs e as capturas desta página usam quadros renderizados pelo jogo em Canvas nativo. O [guia do projeto](docs/ESTRUTURA.md) explica como reproduzir as cenas e executar o teste opcional em Chromium.

[Resultados dos testes](docs/VERIFICACAO-3.1.0.txt) · [Validação da arte](docs/ARTE-3.1.0.txt) · [Histórico](CHANGELOG.md) · [Licença](LICENSE)
