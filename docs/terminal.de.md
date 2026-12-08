# Anforderungen an das Terminal

In der Claude-Desktop-App öffnet sich das Panel immer neben der Unterhaltung. Im Terminal dockt es nur dann neben der Unterhaltung an, wenn beide Bedingungen erfüllt sind:

1. **Claude Code nutzt das Vollbild-Layout** (fullscreen layout)
2. **Das Terminal ist mindestens 110 Spalten breit**

| Zustand des Terminals | Wo das Panel landet |
|---|---|
| Vollbild-Layout, Breite ≥ 110 Spalten | Neben der Unterhaltung angedockt (wie vorgesehen) |
| Vollbild-Layout, Breite < 110 Spalten | Zwischen Nachrichtenverlauf und Eingabefeld eingeklemmt, standardmäßig nur ein Drittel der Höhe, also sehr niedrig |
| Normale Ansicht (Vollbild-Layout aus) | Zwischen Nachrichtenverlauf und Eingabefeld eingeklemmt, egal wie breit das Terminal ist |

Außerdem öffnet agent-flow das Panel zu Beginn einer Session automatisch, und in diesem Moment muss das Terminal **≥ 144 Spalten** breit sein, damit das Panel platziert wird. Unter 144 Spalten erscheint es nicht; nachdem man einmal `/agent-flow` eingegeben hat, sinkt die Schwelle auf 110 Spalten.

## Das Vollbild-Layout ist nicht immer standardmäßig aktiv

In manchen Umgebungen startet Claude Code nicht im Vollbild-Layout: Bei einem Terminal mit 261 Spalten und ohne tmux war das Panel trotzdem zwischen Nachrichten und Eingabefeld eingeklemmt und dockte erst nach dem Setzen von `CLAUDE_CODE_NO_FLICKER=1` daneben an. Auch in tmux oder mit `CLAUDE_CODE_NO_FLICKER=0` bekommt man die normale Ansicht.

Das Terminalfenster in den macOS-Vollbildmodus zu schalten (grüner Knopf, Titelleiste ausgeblendet) macht nur das Fenster größer; das ist nicht das Vollbild-Layout von Claude Code und ändert nichts daran, wo das Panel landet.

## Empfohlene Einstellungen

Diese Zeile in `~/.zshrc` eintragen, das Terminal neu öffnen und dann `claude` starten:

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

Zum einmaligen Ausprobieren direkt mit `CLAUDE_CODE_NO_FLICKER=1 claude` starten. Ob das Vollbild-Layout aktiv ist, wird beim Start der Session festgelegt; eine spätere Änderung der Umgebungsvariable wirkt nicht mehr.

Das Terminal mindestens 110 Spalten breit machen; empfohlen sind **144 oder mehr**, damit sich das Panel beim Start einer Session automatisch öffnen kann.

## Das macOS-Terminal startet mit nur 80 Spalten

Neue Fenster im eingebauten macOS-Terminal (Terminal.app) sind standardmäßig 80 Spalten × 24 Zeilen groß, also schmaler als 110 Spalten. Eine der folgenden Lösungen wählen:

| Vorgehen | Schritte |
|---|---|
| Standardgröße ändern (empfohlen) | Terminal → Einstellungen → Profile → das verwendete Profil auswählen → Tab „Fenster“ → Fenstergröße auf mindestens 160 Spalten und 45 Zeilen setzen; jedes neue Fenster übernimmt das |
| Nur dieses eine Mal | Das Fenster breiter ziehen und dann `/agent-flow` eingeben |

Auch iTerm2 ist standardmäßig etwa 80 Spalten breit; das lässt sich unter Profiles → Window anpassen.

## Prüfen

```sh
tput cols                                          # Breite des Terminals; sollte ≥ 110 sein (empfohlen ≥ 144)
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX sollte leer sein, NO_FLICKER sollte 1 sein
```
