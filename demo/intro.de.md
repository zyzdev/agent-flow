# Agent Flow: Multi-Agent-Arbeit live gezeichnet

![Das Agent-Flow-Panel im Standarddesign Amtlich am Ende eines Demo-Laufs: oben „Alles erledigt“ mit dem Siegel AKTE GESCHLOSSEN, darunter Vorgänge, Umlauf und Umlaufvermerke](screenshots/de/theme-official.png)

---

## 1. Was ist Agent Flow?

- Ein Mod für Claude Code: ein Panel, das sich neben der Unterhaltung öffnet
- Zeigt live, wie die Hauptsession Arbeit an Subagenten verteilt, wie die Agenten laufen und was sie berichten
- Als animierte Ansicht: welche Agenten gestartet wurden, welche noch laufen und was jeder einzelne berichtet hat

---

## 2. Die fünf Bereiche und das Layout

### Die fünf Bereiche

![Die fünf Bereiche des Panels im Design Amtlich (breites Layout), gelb markiert: ① Statusleiste, ② Aufgaben, ③ Branch-Graph, ④ Ergebnisse, ⑤ Legende](screenshots/de/blocks.png)

Das ganze Panel lässt sich wie git-Branches lesen: Die Hauptsession ist main, jeder gestartete Agent öffnet einen Branch, und sein Bericht führt ihn per Merge zurück.

Das Standarddesign Amtlich betitelt seine Bereiche in Behördensprache, daher hat die Tabelle eine zusätzliche Spalte mit den Namen aus dem Screenshot.

| Nr. | Bereich | Name im Design Amtlich | Was er zeigt |
|---|---|---|---|
| ① | Statusleiste | — | Wie `git status`: welche Aufgabe gerade läuft und wie viele Agenten aktiv sind; ist alles erledigt, steht dort „Alles erledigt“ mit Summen (Aufgaben, Agenten, Zeit) |
| ② | Aufgaben | Vorgänge | Die Schritte, in die die Hauptsession die Arbeit zerlegt hat; mit jedem begonnenen Schritt erscheint ein neuer Knoten am Stamm |
| ③ | Branch-Graph | Umlauf | Wie `git log --graph`: einen Branch öffnen (Start), mehrere gleichzeitig (parallel), einen Branch vom Branch (ein Enkel-Agent, also ein verschachtelter Subagent), Merge (Bericht), Ende ohne Merge (gestoppt oder fehlgeschlagen); wie man ihn liest, steht in Kapitel 3 |
| ④ | Ergebnisse | Umlaufvermerke | Eine Zusammenfassung jedes Agentenberichts, wie eine Merge-Commit-Nachricht; das Neueste zuerst |
| ⑤ | Legende | — | Was jede Linie und jedes Zeichen bedeutet, dazu die Agententypen (`subagent_type`), z. B. Erkunder = Explore |

### Das Layout passt sich der Panelbreite an

![Dieselben Daten in den drei Layouts, von links nach rechts: Breit (≥ 1000px): drei Spalten; Mittel (620–1000px): Aufgaben oben; Schmal (< 620px): Branch-Graph oben](screenshots/de/layouts-compare.png)

| Panelbreite | Anordnung | Geeignet für |
|---|---|---|
| Breit (ab etwa 1000px) | Aufgaben \| Branch-Graph \| Ergebnisse, drei Spalten | Beamer, Vollbild-Demos |
| Mittel (etwa 620–1000px) | Aufgaben oben; darunter Branch-Graph \| Ergebnisse | Ein etwas breiter gezogenes Panel |
| Schmal (unter etwa 620px) | Branch-Graph oben, Aufgaben darunter; die Berichtszusammenfassungen stehen direkt neben dem jeweiligen Branch | Den Alltag als schmale Seitenleiste neben der Unterhaltung |
| Zum Mini-Fenster eingeklappt | Eine einzige Zusammenfassungszeile | Wenn man nicht abgelenkt werden will |

- **Die Schriftgröße verschiebt die Breakpoints**: Die Breiten oben sind die Breakpoints bei der Standardschriftgröße. Größere Schrift hebt sie an; bei „Extra groß“ braucht das Panel zum Beispiel etwa 1400px für drei Spalten.
- **Kein Scrollen, wenn der Platz nicht reicht**: und auch keine kleinere Schrift; jeder Bereich zeigt nur seinen neuesten Teil.
- **Ist das Panel zu niedrig, fällt zuerst die Legende weg**: Der Platz geht an die anderen Bereiche.

---

## 3. So liest man den Branch-Graph

Der Branch-Graph ist das `git log --graph` aus Kapitel 2: Die gerade Linie ganz links ist der Stamm (main, also die Hauptsession), die nach rechts abzweigenden Linien sind die Branches der Agenten. Der ganze Ablauf gleicht einem git-Branching-Workflow: Einen Feature-Branch von main abzweigen, die Arbeit erledigen und wieder zurückmergen.

### Lesen

![Der Branch-Graph „Umlauf“ im Design Amtlich mit gelben Nummern 1–7: Haupt-Session, erster Branch, Siegel BERICHTET, parallele Branches, Enkel-Agent, dessen Merge in den Eltern-Branch und Stempel ZURÜCKGEZOGEN; die Nummern entsprechen der Tabelle unten](screenshots/de/how-to-read.png)

| Nr. | Was man sieht | Was es bedeutet |
|---|---|---|
| ① | Der Punkt ganz unten und der nach oben wachsende Stamm | Die Hauptsession, also main; jeder Branch beginnt hier |
| ② | Ein Branch zweigt vom Stamm ab | Ein Subagent wird gestartet („Erkunder · Projektstruktur erfassen“), wie ein Feature-Branch, der von main abzweigt |
| ③ | Der Branch mündet wieder in den Stamm, mit rotem Siegel BERICHTET | Der Agent gibt sein Ergebnis an die Hauptsession zurück, wie ein fertiger Feature-Branch, der in main gemergt wird |
| ④ | Mehrere Branches nebeneinander, die gemeinsam nach oben wachsen | 3 Agenten laufen gleichzeitig (parallel), wie mehrere Feature-Branches, an denen zugleich entwickelt wird |
| ⑤ | Ein Branch zweigt von einem anderen Branch ab | Der Subagent „Allrounder · Testbestand koordinieren“ hat selbst einen Enkel-Agenten gestartet, wie ein Branch, der von einem Feature-Branch abzweigt |
| ⑥ | Der Enkel mündet in seinen Eltern-Branch zurück | Der Enkel übergibt sein Ergebnis an seinen Eltern-Agenten, mergt also in den Branch zurück, aus dem er kam, nicht in main |
| ⑦ | Ein Branch bricht auf halber Strecke ab, mit dem Stempel ZURÜCKGEZOGEN | Der Agent wurde mittendrin gestoppt und hat nichts zurückgegeben, wie ein aufgegebener Branch, der nie gemergt wurde |

Zwei Dinge noch:

- **Von unten nach oben lesen**: Unten ist der Anfang; je weiter oben, desto neuer; ganz oben steht das Neueste.
- **Knoten am Stamm sind Aufgaben**: Mit jeder begonnenen Aufgabe erscheint ein Knoten am Stamm (im Design Amtlich ein quadratischer Kasten), beschriftet mit Aufgabenname und Dauer.

Ist ein Zeichen unklar, hilft die **Legende** unten im Panel.

### Während die Arbeit läuft

Die Screenshots oben zeigen den fertigen Zustand. Solange noch gearbeitet wird, kommen ein paar Dinge hinzu:

![Das Panel im Design Amtlich während der Arbeit: 3 Agenten und 1 Enkel-Agent laufen gleichzeitig, mit gelben Nummern 1–4 an Statusleiste, „Jetzt“-Zeile, gestrichelten Kreisen und „Haupt-Session · startet Agenten“; die Nummern entsprechen der Tabelle unten](screenshots/de/running.png)

| Nr. | Was man sieht | Was es bedeutet |
|---|---|---|
| ① | Die Statusleiste zeigt „Jetzt: Drei Module parallel analysieren“ | Die laufende Aufgabe; die nächste Zeile zeigt den Fortschritt (welche Aufgabe, wie viele Agenten laufen) |
| ② | Die oberste Zeile des Branch-Graphen zeigt „Jetzt · 4 Agenten laufen gleichzeitig“ | Jeder noch laufende Branch reicht bis zu dieser Zeile, so sieht man auf einen Blick, wie viele gleichzeitig laufen |
| ③ | Ein gestrichelter Kreis am Ende eines Branches | Dieser Agent läuft noch; das Ende seines Branches spielt weiter die „In Arbeit“-Animation |
| ④ | Neben dem Anfang des Stamms: „Haupt-Session · startet Agenten“ | Was die Hauptsession selbst gerade tut; währenddessen wandert ein Lichtpunkt den Stamm hinauf |

---

## 4. Designs und Legenden

`/agent-flow-theme` wechselt zwischen sechs Designs. Der Inhalt bleibt gleich, nur die Darstellung ändert sich.

![Derselbe abgeschlossene Lauf („Alles erledigt“) in den sechs Designs (obere Reihe von links nach rechts: Amtlich, Blaupause, Standard-Git-Graph; untere Reihe: Git-Log, Kritischer Pfad, Platine)](screenshots/de/themes-compare.png)

| Design | Stil | Bereichsnamen | Besonderheiten | Wenn alles erledigt ist |
|---|---|---|---|---|
| Amtlich (`official`, Standardeinstellung) | Behördenakte mit Umlauf: Kästen und Siegel | Vorgänge / Umlauf / Umlaufvermerke | Berichtet ein Agent, wird an der Merge-Stelle ein rotes Siegel BERICHTET gesetzt | Oben rechts wird ein großes Siegel AKTE GESCHLOSSEN gestempelt |
| Blaupause (`blueprint`) | Technische Zeichnung: dünne Rahmen und Raster | Aufgaben / Branch-Graph / Ergebnisse | Neben jedem Branch eine Maßlinie für die Dauer; unten in der Ergebnisspalte ein Schriftfeld | Das ganze Panel blitzt einmal als Negativ auf |
| Standard-Git-Graph (`standard`) | Ein schlichter git-Branch-Graph | Aufgaben / Branches / Ergebnisse | Punkte: Aufgaben- und Merge-Punkte sind gefüllte Kreise, Stopps bernsteinfarbene Quadrate; keine weitere Dekoration | Der Titel „Alles erledigt“ wächst ins Bild |
| Git-Log (`gitlog`) | Zeichen von `git log --graph --color`, gedruckt auf Endlospapier | # Aufgaben / # Branches / # Berichte | Branches werden mit Zeichen wie `*`, `/`, `\`, `_` gezeichnet, eine Farbe pro Spur; die Berichtsspalte markiert `ok` / `ERR` / `^C` | Eine weitere Prompt-Zeile wird gedruckt, dahinter ein nicht blinkender Cursor |
| Kritischer Pfad (`pert`) | Ein Netzplan aus dem Projektmanagement (PERT) | Aufgaben / Netzplan / Berichte | Markiert die Agentenkette, die bestimmt, wann der Durchlauf endet, also den kritischen Pfad; die übrigen Agenten zeigen ihren Puffer, also wie viel später sie fertig werden dürften | Der kritische Pfad wird einmal nachgezeichnet |
| Platine (`pcb`) | Leiterbahnen und Lötstellen einer Platine | Aufgaben / Leiterbahnen / Berichte | Branches sind 45°-Leiterbahnen, Berichte goldene Lötstellen, laufende Agenten lassen eine LED leuchten; Agenten werden in Startreihenfolge A1, A2… nummeriert | Alle Leiterbahnen „stehen“ einmal gemeinsam „unter Strom“ |

### Die Legenden im Vergleich

![Die sechs Legenden im Vergleich, jede mit der Zeile „Rollen: Erkunder = Explore (sucht Infos) Allrounder = general-purpose (kann alles)“ (von oben nach unten: Amtlich, Blaupause, Standard-Git-Graph, Git-Log, Kritischer Pfad, Platine)](screenshots/de/legends-compare.png)

Die beiden Tabellen unten beschreiben den dunklen Modus aus den Screenshots. Im hellen Modus werden der Stamm und die Siegelrahmen von Amtlich tintenfarben, und Git-Log wechselt zu Endlospapier mit grünen Streifen.

| Bedeutung | Amtlich | Blaupause | Standard-Git-Graph |
|---|---|---|---|
| Hauptsession | Dicke cremeweiße Linie (Stamm) | Dicke weiße Linie (Stamm) | Blaue Linie (Stamm) |
| Gestarteter Agent | Ein Branch, je eine Farbe | Ein Branch, je eine Farbe | Ein Branch, je eine Farbe |
| Läuft | Gestrichelter Kreis am Ende des Branches | Dicke Linie, endet in einem Kreis mit Kreuz | Hohler Kreis am Ende |
| Berichtet | Rotes Siegel BERICHTET | Die Linie wird dünn und blass und endet in einem kleinen gefüllten Kreis | Gefüllter Merge-Punkt |
| Fehlgeschlagen | Stempel ABGELEHNT | Rote Linie mit ✗ | Weißes ✗ auf Rot |
| Gestoppt | Grau gerahmter Stempel ZURÜCKGEZOGEN | Bernsteinfarbene Linie mit Querstrich | Bernsteinfarbenes Quadrat |
| Aufgabe | Quadratischer Kasten (dicker Rahmen während der Bearbeitung, gefüllt wenn erledigt) | Kreis (mit gefülltem Punkt, wenn erledigt) | Gefüllter Punkt |
| Nur in diesem Design | — | Maßlinien für die Dauer | — |

Die drei neueren Designs unterscheiden sich stärker: Git-Log zeichnet überhaupt keine Linien, nur Zeichen in fester Breite; bei Kritischer Pfad und Platine haben Branches keine eigenen Farben, parallele Agenten unterscheidet man an ihrer Position.

| Bedeutung | Git-Log | Kritischer Pfad | Platine |
|---|---|---|---|
| Hauptsession | `\|`-Zeichen (Stamm) | Dicke Linie in der Farbe des kritischen Pfads (der Stamm liegt immer auf dem kritischen Pfad) | Die dickste Leiterbahn, ausgehend von einem Kasten „U1“ |
| Gestarteter Agent | Zweigt mit `/` ab, eine Farbe pro Spur | Dünne Tintenlinie; auf dem kritischen Pfad wird sie zur dicken Linie in der Farbe des kritischen Pfads | Eine Leiterbahn, alle in derselben Farbe |
| Läuft | Cursor `█` | Gefüllter Punkt am Ende; auf dem kritischen Pfad gestrichelt gezeichnet (vorläufiger kritischer Pfad) | Am Ende leuchtet eine LED |
| Berichtet | Merge mit `*` | Pfeil in einen Ereigniskreis, beschriftet mit „zurückgegeben“ | Goldene Lötstelle |
| Fehlgeschlagen | `!` auf einem farbigen Block | ✕, beschriftet mit „abgebrochen (Fehler)“ | Rotes ✕, beschriftet mit „Unterbrechung (Fehler)“ |
| Gestoppt | `x`, mit `^C` vor der Beschriftung | Stumpf endender Balken, beschriftet mit „gestoppt“ | Hohles Pad, beschriftet mit „kalte Lötstelle (gestoppt)“ |
| Aufgabe | `*` am Stamm; die Liste nutzt `[x]` / `[>]` / `[ ]` | Ereigniskreise; die Liste zeigt Zahlen in Kreisen | Quadratische Pads, nummeriert TP1, TP2… |
| Nur in diesem Design | Führungslöcher und Abrisslinien des Papiers | Puffer: wie viel später ein Agent fertig werden darf, ohne den Durchlauf zu verzögern | Leiterbahnen auf der Unterseite: Wo eine Leiterbahn einen anderen Branch kreuzt, wird sie gestrichelt, mit einer Durchkontaktierung an jedem Ende |

---

## 5. Demo

Das Skript [showcase.de.md](showcase.de.md) live durchspielen; das dauert etwa 3–5 Minuten. Die Arbeit ist ein schreibgeschützter Health-Check dieses Projekts.

| Schritt | Was im Panel erscheint | Worauf man das Publikum hinweist |
|---|---|---|
| 0 Liste anlegen | 5 Schritte erscheinen im Aufgabenbereich; Schritt 1 leuchtet auf | Die Hauptsession zerlegt die Arbeit zuerst in 5 Schritte |
| 1 Einzelner Start | Ein Branch zweigt vom Stamm ab und mündet beim Bericht wieder ein | Start = Branch öffnen, Bericht = Merge |
| 2 Paralleler Start | 3 Branches öffnen sich nebeneinander; die oberste Zeile meldet, dass sie gleichzeitig laufen | Diese 3 laufen zur selben Zeit, keiner wartet auf den anderen |
| 2c Enkel-Agent | Vom Branch „Testbestand koordinieren“ zweigt ein weiterer Branch ab und mündet wieder in ihn, nicht in den Stamm | Das Ergebnis geht an den Eltern-Agenten |
| 3 Mittendrin stoppen | Der Branch bricht auf halber Strecke ab, ohne Merge-Linie | Kein Ergebnis zurückgegeben, also wird kein Merge gezeichnet |
| 4 Hauptsession fasst zusammen | Keine neuen Branches; nur der Stamm ist aktiv | Die Hauptsession führt die Ergebnisse selbst zusammen |
| 5 Abschluss | Die Statusleiste zeigt „Alles erledigt“; das Design Amtlich stempelt AKTE GESCHLOSSEN | Vom Start bis zum Bericht bleibt alles auf einem Bildschirm |

> Den Zustand „fehlgeschlagen“ kann ein Skript nicht zuverlässig erzeugen. Fragt jemand danach, auf das Fehlerzeichen in der Legende zeigen.

Nach der Demo kann man durch die sechs Designs schalten, die Schrift vergrößern und das Panel zum Schluss zum Mini-Fenster einklappen, um die einzelne Zusammenfassungszeile zu zeigen.

---

## Anhang

### Befehle

| Befehl | Wirkung |
|---|---|
| `/agent-flow` | Öffnet das Panel; ist es pausiert, wird es auch fortgesetzt |
| `/agent-flow off` | Pausiert: blendet das Panel aus und stoppt die Aufzeichnung; auch neue Sessions bleiben pausiert |
| `/agent-flow-theme [official\|blueprint\|standard\|gitlog\|pert\|pcb]` | Wechselt das Design; ohne Argument zum nächsten |
| `/agent-flow-zoom [s\|m\|l\|xl\|+\|-]` | Ändert die Schriftgröße (beim Präsentieren sind `l` oder `xl` üblich) |
| `/agent-flow-lang [zh-TW\|en\|es\|fr\|de\|pt-BR\|ja\|ko\|auto]` | Ändert die Sprache des Panels; `auto` stellt wieder auf automatisch (Claude-Code-Einstellung `language`, sonst Systemsprache (nur macOS)) |
| `/agent-flow-reset` | Löscht die aufgezeichneten Aufgaben und Agenten |

### Hinweise für Vortragende

- Alle Screenshots in dieser Anleitung wurden von den Zeichenfunktionen des Panels selbst aus simulierten Demo-Daten erzeugt (dunkler Modus); die gelben Rahmen und Nummern kamen nachträglich hinzu. Berichtszusammenfassungen und Fortschrittstexte sind simuliert, keine echten Agentenberichte.
- Nicht als „echte Demo-Bildschirme“ ausgeben; bei Bedarf durch Screenshots eines eigenen Live-Laufs ersetzen.
- Auf die Frage, woher die Daten kommen: direkt aus den Ereignissen von Claude Code selbst (Start und Bericht von Agenten, Aufgaben-Tools wie TaskCreate / TodoWrite); Terminalausgaben werden nicht ausgewertet.
