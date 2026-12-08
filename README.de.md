# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**Die Multi-Agent-Arbeit von Claude Code live als git-Branch-Graph verfolgen.**

> Die Beschriftungen im Panel sowie die Anleitungen in `demo/` und `docs/` sind auf traditionellem Chinesisch.

![Das Agent-Flow-Panel während der Arbeit: links die Aufgabenliste, in der Mitte ein Branch-Graph mit 4 gleichzeitig laufenden Agenten, rechts die Zusammenfassungen der Berichte](demo/screenshots/running.png)

① Aktuelle Aufgabe und Fortschritt ② Anzahl gleichzeitig laufender Agenten ③ Gestrichelter Kreis = dieser Agent läuft noch ④ Was die Hauptsession gerade selbst tut

Die Hauptsession ist der Stamm: Jeder gestartete Agent öffnet einen Branch, sein Bericht führt ihn wieder zusammen. Parallele Starts, Subagenten, die eigene Agenten starten, und mittendrin gestoppte Agenten erscheinen alle im selben Panel neben der Unterhaltung.

- **Sofort sehen, wer was macht**: Aufgaben, Branch-Graph und Berichte nebeneinander, das Neueste immer oben.
- **Live-Animation**: Beim Start eines Agenten wird ein Branch gezeichnet, beim Bericht wird er abgestempelt und zusammengeführt; gestoppte oder fehlgeschlagene Branches werden nicht zusammengeführt.
- **Sechs Designs**: Amtlich (`official`, Standardeinstellung), Blaupause (`blueprint`), Standard (`standard`), Git-Log (`gitlog`), Kritischer Pfad (`pert`) und Platine (`pcb`). Umschalten mit `/agent-flow-theme`, z. B. `/agent-flow-theme blueprint`; ohne Argument wird zum nächsten gewechselt.

![Derselbe Lauf (5 Aufgaben, 6 gestartete Agenten) in allen sechs Designs](demo/screenshots/themes-compare.png)

## Demos und Anleitungen

Zum ersten Mal hier? Am besten mit [demo/intro.md](demo/intro.md) beginnen.

| Dokument | Inhalt | Ansehen |
|---|---|---|
| [demo/intro.md](demo/intro.md) | Vollständige Einführung: die fünf Bereiche, wie man den Branch-Graph liest, die sechs Designs mit Legenden, Ablauf einer Demo | Direkt auf GitHub öffnen, inklusive Bilder |
| [demo/intro.html](demo/intro.html) | Webversion derselben Einführung mit Inhaltsverzeichnis in der Seitenleiste, gut für Präsentationen und Vorträge | GitHub zeigt nur den Quelltext. Repository klonen (oder den ganzen Ordner `demo/` herunterladen) und `demo/intro.html` im Browser öffnen |
| [demo/showcase.md](demo/showcase.md) | Skript für eine Live-Demo: Einen Prompt einfügen, und das Panel zeigt nacheinander Starten, parallele Agenten, Enkel-Agenten und Stoppen | Direkt auf GitHub öffnen |

## Installation

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Claude Code neu starten, dann `/agent-flow` eingeben, um das Panel zu öffnen.

### Installation in der Desktop-App

Auf + neben dem Eingabefeld klicken → Plugins → Add marketplace, `zyzdev/agent-flow` einfügen und dann agent-flow aus der Liste hinzufügen.

### Anforderungen an das Terminal

Im Terminal steht das Panel nur dann neben der Unterhaltung, wenn die folgenden Punkte erfüllt sind. Andernfalls wird es zwischen Nachrichtenverlauf und Eingabefeld eingeklemmt und sehr niedrig:

- Claude Code nutzt das Vollbild-Layout: `export CLAUDE_CODE_NO_FLICKER=1` in `~/.zshrc` eintragen und nicht in tmux ausführen
- Das Terminal ist mindestens 110 Spalten breit; empfohlen sind 144 oder mehr
- Das macOS-Terminal öffnet standardmäßig mit nur 80 Spalten, also zuerst breiter machen

Details und Prüfung: [docs/terminal.md](docs/terminal.md).

## Aktualisierung

Aktuelle Version: **0.2.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Nach einem Neustart von Claude Code ist die Aktualisierung aktiv. Claude Code erkennt neue Versionen an der Versionsnummer in `.claude-plugin/plugin.json`, daher muss sie bei jeder Veröffentlichung erhöht werden.
