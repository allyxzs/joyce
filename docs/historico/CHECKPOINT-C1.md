# JOYCE — THE TRIO UPDATE | Checkpoint C1

Integração técnica sobre o Checkpoint B2 aprovado pelo usuário. Este checkpoint ainda não é a versão final 3.1.0; a versão-base continua 3.0.2, com identificação C1 na tela inicial.

## Recursos integrados

- 3 atlas de movimento 1024×144, com células de 32×48.
- Cada personagem tem 4 células idle, 6 de caminhada e 8 de corrida por direção (72 células por personagem, 216 no total).
- 3 atlas de retratos 240×96, contendo 10 células de 48×48 por personagem.
- Ordem de direções: down, left, right, up. Linhas Y: idle=0, walk=48, run=96. Os offsets horizontais dependem da quantidade de frames por animação, conforme o manifesto.
- Os seis PNGs originais são incorporados sem modificar seus bytes, preservando execução offline. O carregador usa uma única imagem de movimento por personagem.
- As margens transparentes e a âncora vertical foram calculadas a partir do canal alfa. A renderização mantém o aspecto 32:48, com a base do sprite alinhada ao ponto original de contato. Não houve alteração da física, escala da câmera, mapas ou colisões.
- Os retratos C1 são usados no seletor e no HUD, com suporte às dez expressões. O HUD/caixa de escolhas usa estado de energia/ânimo para selecionar a expressão.
- A tela inicial usa idle C1, evitando alternar estilos gráficos. As ações especiais de sentar, celular e acenar continuam usando B2, pois os novos atlas não contêm essas poses.
- Se houver falha de carregamento ou dimensões inválidas C1, o movimento e o retrato daquela campanha voltam ao B2. Se o B2 também falhar, aparece o desenho procedural existente.

## Arte provisória

Os recursos foram aceitos provisoriamente pelo usuário. Nenhuma aparência foi redesenhada, nenhuma célula foi interpolada, e nenhuma animação foi inventada.
A auditoria de pixels constatou que muitos ciclos de movimento repetem imagens (por exemplo, todos os idle têm apenas um quadro distinto por direção). Há 10 posições de retrato e 9 imagens distintas por personagem. O desenho encosta no limite inferior da célula de movimento; cortes artísticos já presentes nos originais não foram reconstruídos.
Essas são limitações dos arquivos fornecidos, não da leitura do manifesto. A futura revisão artística deve produzir variação real dos frames, melhorar a fidelidade dos personagens e incluir ações especiais C1.

## Como trocar a arte futuramente

Os arquivos canônicos ficam em `assets/trio/c1/`. A cópia completa do gerador e dos recursos entregues pelo Claude também permanece na pasta externa `c1_sprites/` do ZIP.

Após substituir os PNGs e, se necessário, ajustar o manifesto e suas coordenadas:

```bash
python3 scripts/tools/embed_c1.py
make verify
```

O script exige Pillow somente durante o desenvolvimento, verifica dimensões, células não vazias, limites dos recortes, calcula o pivô e a janela dos retratos e atualiza exclusivamente o bloco de dados marcado C1_DATA_BEGIN/C1_DATA_END do HTML. O jogo final não exige Python, Pillow ou conexão à internet. Se o formato dos atlas mudar intencionalmente, atualize as verificações de geometria específicas, não as remova.

## Resultado dos testes

| Suíte | Aprovados | Falhas |
|---|---:|---:|
| Legado, tests/run.mjs | 236 | 0 |
| Trio B2 | 104 | 0 |
| C1 | 165 | 0 |
| Total | 505 | 0 |

A suíte legada está byte a byte igual ao B2. Nas verificações B2 de geometria, o esperado hardcoded de 16×16 foi atualizado para o formato real C1 (32×48 com movimento horizontal); nenhuma das 104 verificações B2 foi removida.
C1 testa os recortes de todas as direções/animações, os 30 retratos, bytes idênticos aos PNGs, ciclo de frames, geometria, ações B2, troca do retrato por estado, falhas simuladas de imagem e fallback procedural.
O log completo é `VERIFICACAO-C1.txt`, com avisos esperados de falha simulada. A auditoria de assets é `AUDITORIA-ASSETS-C1.txt`.

## Validação no navegador

Os testes são headless (stubs de DOM/Canvas/Image com PNGs validados também por Pillow); não comprovam a apresentação em um navegador real. Neste ambiente o binário do Chromium não estava disponível. Um teste opcional com Playwright continua em `tests/browser_trio.py`, atualizado para distinguir as linhas do atlas.
Recomenda-se abrir `game/index.html` ou usar o servidor local com a mesma origem dos saves anteriores e verificar as três campanhas, caminhar, correr, abrir o celular, entrar em aula e voltar ao menu. As telas históricas do README não são screenshots do C1.

## Limites do escopo

Preservados os três slots de save, 22 NPCs, seis missões, cinco fotos, sete finais, controles desktop/mobile e funcionamento offline do B2. O motor e os mapas não foram reescritos. C2 (reformulação da escola) não foi iniciado. Não houve publicação no GitHub.
