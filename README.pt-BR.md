# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [日本語](README.ja.md) · [한국어](README.ko.md)

**Acompanhe em tempo real o trabalho multiagente do Claude Code, desenhado como um grafo de branches do git.**

![O painel do Agent Flow em execução no tema Ofício: a barra de status diz "Agora: Analisar três módulos em paralelo"; à esquerda os Itens a tratar, no centro a Tramitação com 4 agentes rodando ao mesmo tempo e um branch já com o selo RELATADO, à direita os Pareceres da tramitação](demo/screenshots/pt-BR/running.png)

① Tarefa atual e progresso ② Número de agentes rodando ao mesmo tempo ③ Círculo tracejado = este agente ainda está rodando ④ O que a sessão principal está fazendo

A sessão principal é o tronco: ao disparar um agente, abre-se um branch, e o relatório do agente faz o merge de volta. Disparos em paralelo, subagentes que disparam seus próprios agentes e agentes interrompidos no meio do caminho aparecem todos no mesmo painel, ao lado da conversa.

- **Veja quem está fazendo o quê**: tarefas, grafo de branches e relatórios lado a lado, com o mais recente sempre no topo.
- **Animação em tempo real**: o branch é desenhado quando o agente é disparado e recebe um carimbo ao voltar com o relatório; branches interrompidos ou com falha não voltam para o tronco.
- **Seis temas**: Ofício (`official`, padrão), Planta (`blueprint`), Grafo Git padrão (`standard`), Git log (`gitlog`), Caminho crítico (`pert`) e Placa de circuito (`pcb`). Troque com `/agent-flow-theme`, por exemplo `/agent-flow-theme blueprint`; sem argumento, passa para o próximo.

![A mesma execução, "Tudo concluído" com 5 tarefas e 6 agentes disparados, nos seis temas: em cima Ofício, Planta e Grafo Git padrão; embaixo Git log, Caminho crítico e Placa de circuito](demo/screenshots/pt-BR/themes-compare.png)

## Demos e guias

Primeira vez aqui? Comece por [demo/intro.pt-BR.md](demo/intro.pt-BR.md).

| Documento | Conteúdo | Como ver |
|---|---|---|
| [demo/intro.pt-BR.md](demo/intro.pt-BR.md) | Apresentação completa: as cinco áreas, como ler o grafo de branches, os seis temas e suas legendas, o roteiro da demonstração | Abre direto no GitHub, com imagens |
| [demo/intro.pt-BR.html](demo/intro.pt-BR.html) | Versão web da mesma apresentação, com sumário lateral; boa para projetar ou para palestras | O GitHub mostra só o código-fonte. Clone o repositório (ou baixe a pasta `demo/` inteira) e abra `demo/intro.pt-BR.html` no navegador |
| [demo/showcase.pt-BR.md](demo/showcase.pt-BR.md) | Roteiro de demonstração ao vivo: cole um prompt e o painel mostra, em sequência, o disparo de agentes, o trabalho em paralelo, os agentes netos e a interrupção | Abre direto no GitHub |

## Instalação

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Reinicie o Claude Code e digite `/agent-flow` para abrir o painel.

### Instalação no app para desktop

Clique no + ao lado da caixa de mensagem → Plugins → Add marketplace, cole `zyzdev/agent-flow` e depois adicione o agent-flow pela lista.

### Requisitos do terminal

No terminal, o painel só fica ao lado da conversa quando os pontos abaixo são atendidos. Caso contrário, ele fica espremido entre o histórico de mensagens e a caixa de entrada, e bem baixo:

- O Claude Code usa o layout de tela cheia: adicione `export CLAUDE_CODE_NO_FLICKER=1` ao `~/.zshrc` e não rode dentro do tmux
- O terminal tem pelo menos 110 colunas de largura; o recomendado é 144 ou mais
- O Terminal do macOS abre com apenas 80 colunas por padrão, então alargue-o primeiro

Detalhes e como conferir: [docs/terminal.pt-BR.md](docs/terminal.pt-BR.md).

### Idioma do painel

Para escolher o idioma do painel, use `/agent-flow-lang <código>` (códigos: `zh-TW`, `en`, `es`, `fr`, `de`, `pt-BR`, `ja`, `ko`), por exemplo `/agent-flow-lang pt-BR`. Sem isso, o painel segue a configuração `language` do Claude Code e, na falta dela, o idioma do sistema (só no macOS); se nada disso puder ser lido, fica em inglês. `/agent-flow-lang auto` volta ao automático (a configuração do Claude Code, depois o idioma do sistema (só no macOS)).

## Atualização

Versão atual: **0.2.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Reinicie o Claude Code para aplicar a atualização. O Claude Code usa o número de versão em `.claude-plugin/plugin.json` para saber se há uma versão nova, então aumente-o a cada lançamento.
