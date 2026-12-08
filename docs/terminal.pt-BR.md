# Requisitos do terminal

No app Claude para desktop, o painel sempre abre ao lado da conversa. No terminal, o painel só fica encaixado ao lado da conversa quando as duas condições abaixo são atendidas:

1. **O Claude Code está usando o layout de tela cheia** (fullscreen layout)
2. **O terminal tem pelo menos 110 colunas de largura**

| Estado do terminal | Onde o painel fica |
|---|---|
| Layout de tela cheia, largura ≥ 110 colunas | Encaixado ao lado da conversa (como foi projetado) |
| Layout de tela cheia, largura < 110 colunas | Espremido entre o histórico de mensagens e a caixa de entrada, com só um terço da altura por padrão, então fica bem baixo |
| Visualização normal (layout de tela cheia desligado) | Espremido entre o histórico de mensagens e a caixa de entrada, não importa a largura do terminal |

Além disso, no início de uma sessão o próprio agent-flow abre o painel, e nesse momento o terminal precisa ter **≥ 144 colunas** para o painel ser posicionado. Abaixo de 144 colunas o painel não aparece; depois que você digita `/agent-flow` uma vez, o limite cai para 110 colunas.

## O layout de tela cheia nem sempre vem ligado por padrão

Em alguns ambientes o Claude Code não usa o layout de tela cheia por padrão: com um terminal de 261 colunas e sem tmux, o painel continuava espremido entre as mensagens e a caixa de entrada, e só se encaixou ao lado da conversa depois de adicionar `CLAUDE_CODE_NO_FLICKER=1`. Rodar dentro do tmux, ou definir `CLAUDE_CODE_NO_FLICKER=0`, também resulta na visualização normal.

Colocar a janela do terminal em tela cheia do macOS (o botão verde, com a barra de título escondida) só aumenta a janela; isso não é o layout de tela cheia do Claude Code e não muda onde o painel fica.

## Configuração recomendada

Adicione esta linha ao `~/.zshrc`, reabra o terminal e depois inicie o `claude`:

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

Para testar só uma vez, inicie direto com `CLAUDE_CODE_NO_FLICKER=1 claude`. O layout de tela cheia é definido quando a sessão começa; mudar a variável de ambiente depois não tem efeito.

Deixe o terminal com pelo menos 110 colunas de largura; o recomendado é **144 ou mais**, para o painel abrir sozinho quando uma sessão começa.

## O Terminal do macOS vem com apenas 80 colunas

Novas janelas do Terminal nativo do macOS (Terminal.app) abrem por padrão com 80 colunas × 24 linhas, menos que 110 colunas. Escolha uma destas soluções:

| Opção | Passos |
|---|---|
| Mudar o tamanho padrão (recomendado) | Terminal → Ajustes → Perfis → selecione o perfil que você usa → aba "Janela" → defina o tamanho da janela com pelo menos 160 colunas e 45 linhas; toda nova janela vai usá-lo |
| Só desta vez | Arraste a janela para alargá-la e depois digite `/agent-flow` |

A largura padrão do iTerm2 também é de cerca de 80 colunas; ajuste em Profiles → Window.

## Verificação

```sh
tput cols                                          # largura do terminal; deve ser ≥ 110 (recomendado ≥ 144)
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX deve estar vazio, NO_FLICKER deve ser 1
```
