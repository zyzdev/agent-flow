# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**Die Multi-Agent-Arbeit von Claude Code live als git-Branch-Graph verfolgen.**

![Das Agent-Flow-Panel im Design Amtlich während der Arbeit: oben „Jetzt: Drei Module parallel analysieren“, links die Vorgänge, in der Mitte der Branch-Graph „Umlauf“ mit 4 gleichzeitig laufenden Agenten, rechts in den Umlaufvermerken der erste Bericht mit dem Siegel BERICHTET](demo/screenshots/de/running.png)

① Aktuelle Aufgabe und Fortschritt ② Anzahl gleichzeitig laufender Agenten ③ Gestrichelter Kreis = dieser Agent läuft noch ④ Was die Hauptsession gerade selbst tut

Die Hauptsession ist der Stamm: Jeder gestartete Agent öffnet einen Branch, sein Bericht führt ihn wieder zusammen. Parallele Starts, Subagenten, die eigene Agenten starten, und mittendrin gestoppte Agenten erscheinen alle im selben Panel neben der Unterhaltung.

- **Sofort sehen, wer was macht**: Aufgaben, Branch-Graph und Berichte nebeneinander, das Neueste immer oben.
- **Live-Animation**: Beim Start eines Agenten wird ein Branch gezeichnet, beim Bericht wird er abgestempelt und zusammengeführt; gestoppte oder fehlgeschlagene Branches werden nicht zusammengeführt.
- **Sechs Designs**: Amtlich (`official`, Standardeinstellung), Blaupause (`blueprint`), Standard-Git-Graph (`standard`), Git-Log (`gitlog`), Kritischer Pfad (`pert`) und Platine (`pcb`). Umschalten mit `/agent-flow-theme`, z. B. `/agent-flow-theme blueprint`; ohne Argument wird zum nächsten gewechselt.

![Derselbe abgeschlossene Lauf („Alles erledigt“: 5 Aufgaben, 6 gestartete Agenten) in allen sechs Designs: oben Amtlich, Blaupause, Standard-Git-Graph; unten Git-Log, Kritischer Pfad, Platine](demo/screenshots/de/themes-compare.png)

## Demos und Anleitungen

Zum ersten Mal hier? Am besten mit [demo/intro.de.md](demo/intro.de.md) beginnen.

| Dokument | Inhalt | Ansehen |
|---|---|---|
| [demo/intro.de.md](demo/intro.de.md) | Vollständige Einführung: die fünf Bereiche, wie man den Branch-Graph liest, die sechs Designs mit Legenden, Ablauf einer Demo | Direkt auf GitHub öffnen, inklusive Bilder |
| [demo/intro.de.html](demo/intro.de.html) | Webversion derselben Einführung mit Inhaltsverzeichnis in der Seitenleiste, gut für Präsentationen und Vorträge | GitHub zeigt nur den Quelltext. Repository klonen (oder den ganzen Ordner `demo/` herunterladen) und `demo/intro.de.html` im Browser öffnen |
| [demo/showcase.de.md](demo/showcase.de.md) | Skript für eine Live-Demo: Einen Prompt einfügen, und das Panel zeigt nacheinander Starten, parallele Agenten, Enkel-Agenten und Stoppen | Direkt auf GitHub öffnen |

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

Details und Prüfung: [docs/terminal.de.md](docs/terminal.de.md).

### Sprache des Panels

Mit `/agent-flow-lang <code>` legt man die Sprache des Panels selbst fest (`zh-TW`, `en`, `es`, `fr`, `de`, `pt-BR`, `ja`, `ko`), z. B. `/agent-flow-lang de`. Ohne diese Wahl folgt das Panel der Claude-Code-Einstellung `language`, sonst der Systemsprache (nur macOS); lässt sich keins davon lesen, ist es Englisch. `/agent-flow-lang auto` stellt wieder auf automatisch (Claude-Code-Einstellung, dann Systemsprache (nur macOS)).

## Aktualisierung

Aktuelle Version: **0.3.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Nach einem Neustart von Claude Code ist die Aktualisierung aktiv. Claude Code erkennt neue Versionen an der Versionsnummer in `.claude-plugin/plugin.json`, daher muss sie bei jeder Veröffentlichung erhöht werden.
