# Roteiro da demonstração ao vivo do Agent Flow

Uma execução leva uns 3–5 minutos. O painel mostra, em sequência: a lista de tarefas, um disparo único, disparos em paralelo, um agente neto (um branch saindo de outro branch), o merge dos relatórios, uma parada no meio do caminho, o status da sessão principal, a troca de tema e de tamanho de fonte e o recolhimento em uma única linha de resumo.

O trabalho é "uma verificação de saúde somente leitura do projeto agent-flow": os agentes só leem arquivos e não alteram nada, então você pode rodar a demonstração a qualquer momento sem medo.

> Os rótulos do painel estão em chinês tradicional. Os nomes das tarefas e dos agentes vêm do prompt abaixo, então aparecem em português.

---

## 1. Antes de começar (feito pelo apresentador, uns 30 segundos)

1. Abra uma nova sessão do Claude Code na pasta do projeto agent-flow (a aba Code do app para desktop fica mais bonita; um terminal também funciona e desenha uma versão em texto).
2. Digite, nesta ordem:

```text
/agent-flow-reset
```

```text
/agent-flow
```

```text
/agent-flow-zoom l
```

3. Alargue o painel até ver três colunas (Tarefas / Grafo de branches / Resultados); com a fonte no tamanho Grande, o painel precisa de cerca de 1200px para passar a três colunas. Enquanto está vazio, o painel mostra o início do tronco e uma linha de explicação, que você pode apontar primeiro: "A sessão principal é o tronco; cada agente disparado abre um branch."

> Para que causa e efeito fiquem fáceis de acompanhar, fixe o tema no padrão Ofício antes de começar: `/agent-flow-theme official`.

---

## 2. Cole este prompt (copie tudo)

```text
Esta é uma demonstração ao vivo do painel Agent Flow. Siga exatamente os passos abaixo. Cada passo existe para o painel desenhar um efeito específico, então não junte passos, não pule nenhum e não modifique nenhum arquivo (somente leitura).

[Ferramenta de lista de tarefas] Use mcp__ccd_turn__update_plan se estiver disponível; senão, TaskCreate / TaskUpdate; senão, TodoWrite.
[Modelo dos agentes] Salvo indicação em contrário, todo agente que você disparar usa haiku, para os relatórios voltarem rápido.

Passo 0: Crie uma lista de 5 tarefas, com a tarefa 1 em andamento e as demais pendentes:
  1. Levantar a estrutura do projeto
  2. Analisar três módulos em paralelo
  3. Revisar docs de design (tempo limitado)
  4. Consolidar o relatório de saúde
  5. Encerrar

Passo 1 (disparo único → merge): Dispare 1 agente Explore com a descrição "Levantar a estrutura do projeto". Peça que ele liste os arquivos do agent-flow com a finalidade de cada um em uma linha, num relatório de no máximo 5 linhas. Quando ele relatar, marque a tarefa 1 como concluída e a tarefa 2 como em andamento.

Passo 2 (disparo em paralelo + agente neto): Em "uma única mensagem", dispare de uma vez os 3 agentes abaixo, para que rodem ao mesmo tempo:
  a. Um agente Explore, descrição "Analisar graph.ts": leia hooks/graph.ts e explique em 3 linhas como ele organiza os agentes como branches do git.
  b. Um agente Explore, descrição "Analisar svg.ts": leia hooks/svg.ts e explique em 3 linhas quais animações existem e a que evento cada uma corresponde.
  c. Um agente general-purpose (modelo: sonnet), descrição "Coordenar o levantamento de testes": ele não deve ler arquivos por conta própria; em vez disso, dispara 1 agente neto Explore (descrição "Listar os nomes dos testes", modelo haiku) para ler hooks/register.test.tsx e listar os nomes de todos os testes. Depois que o neto relatar, ele resume o resultado em 3 linhas e relata para você.
Quando os 3 tiverem relatado, marque a tarefa 2 como concluída e a tarefa 3 como em andamento.

Passo 3 (parar no meio): Dispare 1 agente Explore com a descrição "Varredura profunda do DESIGN.md". Peça que ele verifique, regra por regra, se cada regra do DESIGN.md está implementada em hooks/svg.ts (isso é lento de propósito). Depois de disparar, leia você mesmo as 20 primeiras linhas do PRODUCT.md e, em seguida, pare imediatamente esse agente com TaskStop (se TaskStop for uma ferramenta de carregamento adiado, carregue-a antes com ToolSearch). Não espere o relatório dele. Depois de pará-lo, marque a tarefa 3 como concluída e a tarefa 4 como em andamento.

Passo 4 (feito pela própria sessão principal): Não dispare agentes. Com base nos relatórios anteriores, escreva você mesmo na conversa um resumo de saúde de no máximo 8 linhas. Inclua só o que os relatórios de fato disseram; para o agente que foi parado, escreva exatamente "Parado, não concluído". Ao terminar, marque a tarefa 4 como concluída e a tarefa 5 como em andamento.

Passo 5: Marque a tarefa 5 como concluída e termine com uma única frase: "Demonstração concluída".
```

---

## 3. Deixas de narração: o que apontar em cada passo

| Passo | O que acontece no painel | O que você pode dizer |
|---|---|---|
| 0 Montar a lista | 5 tarefas aparecem na coluna da esquerda e a primeira acende; um ponto de tarefa aparece no tronco | "A sessão principal primeiro divide o trabalho em 5 passos." |
| Sessão principal pensando | Uma luz corre pelo tronco; o status diz que a sessão principal está pensando / pesquisando… | "Quando nenhum agente foi disparado, é a própria sessão principal trabalhando." |
| 1 Disparo único | Um branch é desenhado na diagonal a partir do tronco, com uma animação pulsante de "processando" na ponta; ao relatar, o branch volta ao tronco com o merge, um selo vermelho é carimbado e o resumo do relatório aparece na coluna da direita | "Disparo = abrir um branch; relatório = merge de volta." |
| 2 Disparo em paralelo | 3 branches se abrem lado a lado no mesmo instante; a linha "agora" do topo diz que 3 agentes estão rodando ao mesmo tempo | "Esses 3 estão trabalhando ao mesmo tempo, não em fila." |
| 2c Agente neto | Outro branch sai do branch "Coordenar o levantamento de testes"; quando o neto relata, ele volta para o branch do coordenador, não para o tronco | "Um subagente pode disparar seus próprios agentes; o resultado vai para quem o disparou." |
| 2 Ordem dos relatórios | Os 3 branches fazem merge na ordem em que de fato terminam; quem termina primeiro entra primeiro | "Quem termina primeiro entrega primeiro, e o painel mostra exatamente isso." |
| 3 Parar no meio | O branch é cortado no meio e termina em ■ (com o rótulo 撤回, "Retirado", no tema Ofício), sem linha de merge; a barra de status mostra um aviso | "Um agente que não entrega nada não é desenhado como merge." |
| 4 A sessão principal consolida | Nenhum branch novo; só o tronco está ativo; a tarefa 4 é concluída | "No fim, a própria sessão principal integra tudo." |
| 5 Encerrar | As 5 tarefas são concluídas, os totais aparecem na coluna da direita e a animação para | "O processo inteiro, contado em uma imagem." |

---

## 4. Bis depois da demonstração (digitado pelo apresentador)

Passe pelos seis temas para o público ver seis formas de desenhar os mesmos dados (Git log para um público de engenharia, Caminho crítico para uma retrospectiva, Placa de circuito para impressionar):

```text
/agent-flow-theme blueprint
```

```text
/agent-flow-theme standard
```

```text
/agent-flow-theme gitlog
```

```text
/agent-flow-theme pert
```

```text
/agent-flow-theme pcb
```

```text
/agent-flow-theme official
```

Ajuste o tamanho da fonte (comum em projeção):

```text
/agent-flow-zoom xl
```

```text
/agent-flow-zoom -
```

Por fim, recolha o painel em uma minijanela para mostrar a linha única de resumo. Você também pode ativar "Reduzir movimento" nos ajustes do sistema, para que as animações da demonstração pulem direto para o estado final.

---

## 5. Observações

- **Este roteiro não consegue produzir o estado "falhou"**: o mecanismo só relata uma falha quando um agente realmente dá erro, e um prompt não consegue causar isso de forma confiável. Para mostrar como fica uma falha (✗ na ponta do branch, aviso em vermelho), veja o teste 「失敗與停止」 ("falha e parada") nos testes unitários, `hooks/register.test.tsx`.
- O tempo real de execução dos agentes varia com o modelo e a carga. Se os 3 agentes em paralelo relatarem rápido demais para parecerem "simultâneos", troque o modelo de 2a e 2b para sonnet, para que rodem alguns segundos a mais.
- Para rodar de novo, primeiro limpe tudo com `/agent-flow-reset`, depois abra uma nova sessão e cole o prompt.
- Para manter o painel quieto quando não estiver demonstrando, digite `/agent-flow off` para pausá-lo (novas sessões também não vão abri-lo sozinhas); digite `/agent-flow` para retomá-lo antes da demonstração.
- Cada execução deste roteiro usa uns 5 agentes (4 haiku, 1 sonnet), mais o consumo da sessão principal.
