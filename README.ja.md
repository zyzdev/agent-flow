# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · **日本語** · [한국어](README.ko.md)

**Claude Code のマルチエージェント協調を、git のブランチグラフとしてリアルタイムに描きます。**

![実行中の Agent Flow パネル（公文テーマ）：上に「現在：3 つのモジュールを並列で分析」、左に処理事項、中央に 4 体のエージェントが同時に動くブランチグラフ、右に回覧の意見](demo/screenshots/ja/running.png)

① 今取り組んでいるタスクと進捗　② 同時に動いているエージェント数　③ 点線の円＝このエージェントはまだ実行中　④ メインセッション自身が今やっていること

メインセッションが幹になり、エージェントを送り出すとブランチが分かれ、エージェントが報告するとマージされます。並列での派遣、サブエージェントがさらに送り出す孫エージェント、途中で止めたエージェントも、すべて会話の横の同じパネルに描かれます。

- **誰が何をしているか一目でわかる**：タスク、ブランチグラフ、報告が横に並び、最新のものが常に一番上に来ます。
- **イベントをリアルタイムにアニメーション**：派遣するとブランチが描かれ、報告すると判子が押されてマージされます。停止・失敗したブランチはマージされません。
- **6 種類のテーマ**：公文（`official`、デフォルト）、青焼き（`blueprint`）、標準 Git グラフ（`standard`）、git log 風（`gitlog`）、クリティカルパス（`pert`）、回路基板（`pcb`）。`/agent-flow-theme` で切り替えます（例：`/agent-flow-theme blueprint`）。引数なしなら次のテーマに切り替わります。

![同じ作業（タスク 5 件、エージェント 6 体を派遣）を 6 種類のテーマで並べた比較。どのパネルも見出しは「すべて完了」](demo/screenshots/ja/themes-compare.png)

## デモと紹介資料

初めての方は、まず [demo/intro.ja.md](demo/intro.ja.md) をご覧ください。

| 資料 | 内容 | 見方 |
|---|---|---|
| [demo/intro.ja.md](demo/intro.ja.md) | 詳しい紹介：5 つのエリア、ブランチグラフの読み方、6 種類のテーマと凡例、デモの流れ | GitHub 上でそのまま開けます。画像も表示されます |
| [demo/intro.ja.html](demo/intro.ja.html) | 同じ紹介の Web 版。サイドに目次があり、投影や勉強会向き | GitHub ではソースしか表示されません。リポジトリを clone（または `demo/` フォルダごとダウンロード）して、ブラウザで `demo/intro.ja.html` を開いてください |
| [demo/showcase.ja.md](demo/showcase.ja.md) | ライブデモの台本：プロンプトを 1 つ貼るだけで、派遣・並列・孫エージェント・停止の順にパネルが動きます | GitHub 上でそのまま開けます |

## インストール

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Claude Code を再起動すると有効になります。`/agent-flow` と入力するとパネルが開きます。

### デスクトップアプリでのインストール

入力欄の横の + → Plugins → Add marketplace をクリックし、`zyzdev/agent-flow` を貼り付けてから、一覧から agent-flow を追加します。

### ターミナルの条件

ターミナルでは、次の条件を満たしたときだけパネルが会話の横に表示されます。満たさないと、パネルは履歴と入力欄の間に挟まれ、とても低くなります。

- Claude Code をフルスクリーンレイアウトで使う：`~/.zshrc` に `export CLAUDE_CODE_NO_FLICKER=1` を追加し、tmux の中では実行しない
- ターミナルの幅は 110 桁以上、できれば 144 桁以上
- macOS 標準のターミナルは初期状態で 80 桁しかないので、先に広げておく

詳細と確認方法は [docs/terminal.ja.md](docs/terminal.ja.md) を参照してください。

### パネルの言語

パネルの言語は、`/agent-flow-lang` で設定していればそれに、なければ Claude Code の `language` 設定に、それもなければシステムの言語（macOS のみ）に従います。どれも読み取れない場合は英語になります。

自分で選ぶときは `/agent-flow-lang <コード>` を使います（コード：`zh-TW`、`en`、`es`、`fr`、`de`、`pt-BR`、`ja`、`ko`）。たとえば日本語なら `/agent-flow-lang ja` です。`/agent-flow-lang auto` で自動（Claude Code の設定、次にシステムの言語（macOS のみ））に戻ります。

## アップデート

現在のバージョン：**0.3.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Claude Code を再起動すると反映されます。Claude Code は `.claude-plugin/plugin.json` のバージョン番号で新しい版があるかを判断するので、リリースのたびにバージョン番号を上げてください。
