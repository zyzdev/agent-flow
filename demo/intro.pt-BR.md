# Agent Flow: o trabalho multiagente desenhado em tempo real

![O painel do Agent Flow no tema padrão Ofício ao fim de uma demonstração: "Tudo concluído" no topo com o selo CASO ENCERRADO; abaixo, Itens a tratar, Tramitação e Pareceres da tramitação](screenshots/pt-BR/theme-official.png)

---

## 1. O que é o Agent Flow?

- Um mod do Claude Code: um painel que abre ao lado da conversa
- Mostra em tempo real como a sessão principal dispara trabalho para subagentes (subagents), como os agentes rodam e o que eles relatam
- Uma visão animada de quais agentes foram disparados, quais ainda estão rodando e o que cada um relatou

---

## 2. As cinco áreas e o layout

### As cinco áreas

![As cinco áreas do painel no tema Ofício, layout largo, marcadas em amarelo: ① Barra de status, ② Tarefas, ③ Grafo de branches, ④ Resultados, ⑤ Legenda](screenshots/pt-BR/blocks.png)

Pense no painel inteiro como branches do git: a sessão principal é a main, cada agente disparado abre um branch e o relatório do agente faz o merge de volta.

O tema padrão Ofício dá às áreas títulos na linguagem de documentos oficiais, por isso a tabela tem uma coluna a mais com os nomes que aparecem na captura.

| Nº | Área | Nome no tema Ofício | O que mostra |
|---|---|---|---|
| ① | Barra de status | — | Como o `git status`: qual tarefa está em andamento e quantos agentes estão rodando; quando tudo termina, mostra "Tudo concluído" e os totais (tarefas, agentes, tempo) |
| ② | Tarefas | Itens a tratar | Os passos em que a sessão principal dividiu o trabalho; cada vez que um passo começa, surge um novo nó no tronco |
| ③ | Grafo de branches | Tramitação | Como o `git log --graph`: abrir um branch (disparo), vários ao mesmo tempo (paralelo), um branch saindo de outro (um agente neto, ou seja, um subagente aninhado), merge (relatório), terminar sem merge (parado ou com falha); veja no capítulo 3 como ler |
| ④ | Resultados | Pareceres da tramitação | Um resumo do relatório de cada agente, como a mensagem de um merge commit; os mais recentes primeiro |
| ⑤ | Legenda | — | O que cada linha e marca significa, mais os tipos de agente (`subagent_type`), por exemplo "Explorador = Explore" |

### O layout se adapta à largura do painel

![Os mesmos dados nos três layouts, da esquerda para a direita: "Largo (≥ 1000px): três colunas", "Médio (620–1000px): tarefas em cima", "Estreito (< 620px): grafo de branches em cima"](screenshots/pt-BR/layouts-compare.png)

| Largura do painel | Disposição | Indicado para |
|---|---|---|
| Largo (a partir de uns 1000px) | Tarefas \| Grafo de branches \| Resultados, em três colunas | Projeção, demonstrações em tela cheia |
| Médio (uns 620–1000px) | Tarefas em cima; grafo de branches \| resultados embaixo | Um painel um pouco mais largo |
| Estreito (abaixo de uns 620px) | Grafo de branches em cima, tarefas embaixo; resumos dos relatórios escritos ao lado de cada branch | Uso diário como barra lateral estreita ao lado da conversa |
| Recolhido em minijanela | Uma única linha de resumo | Quando você não quer distrações |

- **O tamanho da fonte muda os breakpoints**: as larguras acima são os breakpoints no tamanho de fonte padrão. Com uma fonte maior, eles sobem; no tamanho Extragrande, por exemplo, o painel precisa de cerca de 1400px para mostrar três colunas.
- **Sem rolagem quando falta espaço**: e sem encolher o texto; cada área mostra só a parte mais recente.
- **Quando o painel fica baixo demais, a legenda sai primeiro**: liberando espaço para as outras áreas.

---

## 3. Como ler o grafo de branches

O grafo de branches é o `git log --graph` do capítulo 2: a linha reta mais à esquerda é o tronco (main, ou seja, a sessão principal), e as linhas que saem para a direita são os branches dos agentes. O processo todo lembra um fluxo de branches do git: criar um branch de feature a partir da main, fazer o trabalho e depois fazer o merge de volta.

### Como ler

![A Tramitação do tema Ofício ao fim da demonstração, com números amarelos de 1 a 7 na sessão principal, nos branches, nos selos RELATADO e no carimbo RETIRADO; os números correspondem à tabela abaixo](screenshots/pt-BR/how-to-read.png)

| Nº | O que você vê | O que significa |
|---|---|---|
| ① | O ponto lá embaixo e o tronco crescendo para cima | A sessão principal, ou seja, a main; todo branch começa aqui |
| ② | Um branch saindo do tronco | Um subagente é disparado ("Levantar a estrutura do projeto"), como abrir um branch de feature a partir da main |
| ③ | O branch voltando ao tronco com o selo vermelho RELATADO | O agente entrega o resultado à sessão principal, como fazer o merge de um branch de feature pronto na main |
| ④ | Vários branches abertos lado a lado, crescendo juntos para cima | 3 agentes rodando ao mesmo tempo (em paralelo), como vários branches de feature em desenvolvimento simultâneo |
| ⑤ | Um branch saindo de outro branch | O subagente "Coordenar o levantamento de testes" disparou um agente neto próprio, como abrir um branch a partir de um branch de feature |
| ⑥ | O neto voltando ao branch pai | O neto entrega o resultado ao agente pai, ou seja, faz o merge no branch de onde saiu, não na main |
| ⑦ | Um branch interrompido no meio com o carimbo RETIRADO | O agente foi parado no meio do caminho e não entregou nada, como um branch abandonado que nunca teve merge |

Mais duas coisas para saber:

- **Leia de baixo para cima**: embaixo fica o início; quanto mais alto, mais novo; o topo é o mais recente.
- **Os nós no tronco são tarefas**: cada vez que uma tarefa começa, surge um nó no tronco (uma caixa quadrada no tema Ofício), com o nome da tarefa e a duração.

Se alguma marca não ficar clara, consulte a **legenda** no rodapé do painel.

### Com o trabalho em andamento

As capturas acima mostram o estado final. Enquanto o trabalho ainda está rodando, aparecem mais algumas coisas:

![O painel em andamento no tema Ofício (3 agentes e 1 agente neto rodando ao mesmo tempo), com números amarelos de 1 a 4 na barra de status, na linha "Agora", nos círculos tracejados e na linha da sessão principal; os números correspondem à tabela abaixo](screenshots/pt-BR/running.png)

| Nº | O que você vê | O que significa |
|---|---|---|
| ① | A barra de status mostra "Agora: Analisar três módulos em paralelo" | A tarefa em andamento; a linha seguinte mostra o progresso (qual tarefa, quantos agentes rodando) |
| ② | A linha do topo do grafo de branches mostra "Agora · 4 agentes rodando ao mesmo tempo" | Todo branch que ainda está rodando se estende até essa linha, então dá para ver de relance quantos rodam ao mesmo tempo |
| ③ | Um círculo tracejado na ponta de um branch | Esse agente ainda está rodando; a ponta do branch continua exibindo a animação de "processando" |
| ④ | Ao lado do início do tronco: "sessão principal · disparando agentes" | O que a própria sessão principal está fazendo; enquanto isso, um ponto de luz sobe pelo tronco |

---

## 4. Temas e legendas

O `/agent-flow-theme` alterna entre seis temas. O conteúdo é o mesmo; só muda o estilo do desenho.

![Os seis temas comparados, todos com "Tudo concluído" (linha de cima, da esquerda para a direita: Ofício, Planta, Grafo Git padrão; linha de baixo: Git log, Caminho crítico, Placa de circuito)](screenshots/pt-BR/themes-compare.png)

| Tema | Estilo | Nomes das áreas | Destaques | Quando tudo termina |
|---|---|---|---|---|
| Ofício (`official`, padrão) | Documento oficial com assinaturas: caixas e carimbos | Itens a tratar / Tramitação / Pareceres da tramitação | Quando um agente relata, o selo vermelho RELATADO é carimbado no ponto do merge | Um grande selo CASO ENCERRADO é carimbado no canto superior direito |
| Planta (`blueprint`) | Desenho técnico: molduras finas e grade | Tarefas / Grafo de branches / Resultados | Uma linha de cota de duração ao lado de cada branch; um carimbo de título no rodapé da coluna de resultados | O painel inteiro pisca em negativo uma vez |
| Grafo Git padrão (`standard`) | Um grafo de branches do git simples | Tarefas / Branches / Resultados | Pontos: pontos de tarefa e de merge são círculos cheios, paradas são quadrados âmbar; sem decoração extra | O título "Tudo concluído" surge crescendo |
| Git log (`gitlog`) | Caracteres de `git log --graph --color` impressos em formulário contínuo | # Tarefas / # Branches / # Relatórios | Os branches são desenhados com caracteres como `*`, `/`, `\`, `_`, uma cor por faixa; a coluna de relatórios marca `ok` / `ERR` / `^C` | Mais uma linha de prompt é impressa, seguida de um cursor que não pisca |
| Caminho crítico (`pert`) | Um diagrama de setas de gestão de projetos (PERT) | Tarefas / Diagrama de rede / Relatórios | Marca a cadeia de agentes que define quando o lote termina, ou seja, o caminho crítico; os outros agentes mostram a folga, isto é, quanto mais tarde poderiam terminar | O caminho crítico é redesenhado uma vez |
| Placa de circuito (`pcb`) | Trilhas e pontos de solda de placa de circuito | Tarefas / Trilhas / Relatórios | Os branches são trilhas a 45°, os relatórios são pontos de solda dourados, agentes rodando acendem um LED; os agentes são numerados A1, A2… na ordem de disparo | Todas as trilhas "energizam" juntas uma vez |

### Legendas comparadas

![As seis legendas comparadas, cada uma com a linha "Papéis:" (de cima para baixo: Ofício, Planta, Grafo Git padrão, Git log, Caminho crítico, Placa de circuito)](screenshots/pt-BR/legends-compare.png)

As duas tabelas abaixo descrevem o modo escuro mostrado nas capturas. No modo claro, o tronco e as molduras dos selos do Ofício ficam cor de tinta, e o Git log passa a usar papel zebrado verde.

| Significado | Ofício | Planta | Grafo Git padrão |
|---|---|---|---|
| Sessão principal | Linha grossa off-white (tronco) | Linha grossa branca (tronco) | Linha azul (tronco) |
| Agente disparado | Um branch, cada um de uma cor | Um branch, cada um de uma cor | Um branch, cada um de uma cor |
| Rodando | Círculo tracejado na ponta do branch | Linha grossa terminando em um círculo com uma cruz | Círculo vazado na ponta |
| Relatado | Selo vermelho RELATADO | A linha fica fina e apagada, terminando em um pequeno círculo cheio | Ponto de merge cheio |
| Falhou | Carimbo INDEFERIDO | Linha vermelha com ✗ | ✗ branco sobre vermelho |
| Parado | Carimbo RETIRADO com moldura cinza | Linha âmbar com uma barra transversal | Quadrado âmbar |
| Tarefa | Caixa quadrada (moldura grossa em andamento, preenchida quando pronta) | Círculo (ponto cheio dentro quando pronta) | Ponto cheio |
| Exclusivo deste tema | — | Linhas de cota de duração | — |

Os três temas mais novos diferem mais: o Git log não desenha linhas, só caracteres monoespaçados; no Caminho crítico e na Placa de circuito, os branches não têm cores distintas, e os agentes em paralelo se distinguem pela posição.

| Significado | Git log | Caminho crítico | Placa de circuito |
|---|---|---|---|
| Sessão principal | Caracteres `\|` (tronco) | Linha grossa na cor do caminho crítico (o tronco está sempre no caminho crítico) | A trilha mais grossa, partindo de uma caixa "U1" |
| Agente disparado | Sai com `/`, uma cor por faixa | Linha fina de tinta; no caminho crítico vira uma linha grossa na cor do caminho crítico | Uma trilha, todas da mesma cor |
| Rodando | Cursor `█` | Ponto cheio na ponta; no caminho crítico é desenhada tracejada (caminho crítico provisório) | Um LED acende na ponta |
| Relatado | Merge com `*` | Seta apontando para um círculo de evento, com o rótulo "devolvido" | Ponto de solda dourado |
| Falhou | `!` sobre um bloco colorido | ✕, com o rótulo "interrompido (falhou)" | ✕ vermelho, com o rótulo "circuito aberto (falhou)" |
| Parado | `x`, com `^C` antes do rótulo | Barra de ponta reta, com o rótulo "parado" | Pad vazado, com o rótulo "solda fria (parado)" |
| Tarefa | `*` no tronco; a lista usa `[x]` / `[>]` / `[ ]` | Círculos de evento; a lista mostra números em círculos | Pads quadrados, numerados TP1, TP2… |
| Exclusivo deste tema | Furos de tracionamento e linhas de picote do papel | Folga: quanto mais tarde um agente poderia terminar sem atrasar o lote | Trilhas na camada inferior: onde uma trilha cruza outro branch ela fica tracejada, com uma via em cada ponta |

---

## 5. Demonstração

Rode ao vivo o roteiro de [showcase.pt-BR.md](showcase.pt-BR.md); leva uns 3–5 minutos. O trabalho é uma verificação de saúde somente leitura deste projeto.

| Passo | O que aparece no painel | O que mostrar ao público |
|---|---|---|
| 0 Montar a lista | 5 passos aparecem na área de tarefas; o passo 1 acende | A sessão principal primeiro divide o trabalho em 5 passos |
| 1 Disparo único | Um branch sai do tronco e volta com o merge ao relatar | Disparo = abrir um branch, relatório = merge |
| 2 Disparo em paralelo | 3 branches se abrem lado a lado; a linha do topo diz que estão rodando ao mesmo tempo | Esses 3 rodam ao mesmo tempo, sem esperar um pelo outro |
| 2c Agente neto | Outro branch sai do branch "Coordenar o levantamento de testes" e volta para ele, não para o tronco | O resultado vai para o agente pai |
| 3 Parar no meio | O branch é cortado no meio, sem linha de merge | Nenhum resultado entregue, então nenhum merge é desenhado |
| 4 A sessão principal consolida | Nenhum branch novo; só o tronco está ativo | A própria sessão principal integra os resultados |
| 5 Encerrar | A barra de status mostra "Tudo concluído"; o tema Ofício carimba CASO ENCERRADO | Do disparo ao relatório, tudo fica em uma única tela |

> O estado "falhou" não dá para reproduzir de forma confiável com um roteiro. Se alguém perguntar, aponte a marca de falha na legenda.

Depois da demonstração, você pode passar pelos seis temas, aumentar o tamanho da fonte e, por fim, recolher o painel em uma minijanela para mostrar a linha única de resumo.

---

## Apêndice

### Comandos

| Comando | O que faz |
|---|---|
| `/agent-flow` | Abre o painel; se estiver pausado, também retoma |
| `/agent-flow off` | Pausa: esconde o painel e para de registrar; novas sessões também continuam pausadas |
| `/agent-flow-theme [official\|blueprint\|standard\|gitlog\|pert\|pcb]` | Troca o tema; sem argumento, passa para o próximo |
| `/agent-flow-zoom [s\|m\|l\|xl\|+\|-]` | Muda o tamanho da fonte (`l` ou `xl` são comuns em projeção) |
| `/agent-flow-lang [zh-TW\|en\|es\|fr\|de\|pt-BR\|ja\|ko\|auto]` | Muda o idioma do painel; `auto` volta ao automático: a configuração `language` do Claude Code, depois o idioma do sistema (só no macOS) |
| `/agent-flow-reset` | Limpa as tarefas e os agentes registrados |

### Notas do apresentador

- Todas as capturas deste guia foram desenhadas pelas próprias funções de renderização do painel a partir de dados de demonstração simulados (modo escuro); as caixas amarelas e os números foram adicionados depois. Os resumos dos relatórios e os textos de progresso são simulados, não relatórios reais de agentes.
- Não os apresente como "telas reais de demonstração"; se precisar, troque-as por capturas da sua própria execução ao vivo.
- Se perguntarem de onde vêm os dados: direto dos eventos do próprio Claude Code (disparos e relatórios de agentes, ferramentas de tarefas como TaskCreate / TodoWrite); ele não interpreta a saída do terminal.
