# Agent Flow: Skript für die Live-Demo

Ein Durchlauf dauert etwa 3–5 Minuten. Das Panel zeigt nacheinander: die Aufgabenliste, einen einzelnen Start, parallele Starts, einen Enkel-Agenten (einen Branch vom Branch), Merges durch Berichte, einen Stopp mittendrin, den Status der Hauptsession, den Wechsel von Design und Schriftgröße und das Einklappen auf eine einzige Zusammenfassungszeile.

Die Arbeit ist „ein schreibgeschützter Health-Check des Projekts agent-flow“: Die Agenten lesen nur Dateien und ändern nichts, die Demo lässt sich also jederzeit gefahrlos zeigen.

> Die Beschriftungen im Panel sind auf traditionellem Chinesisch. Die Namen der Aufgaben und Agenten stammen aus dem Prompt unten und erscheinen daher auf Deutsch.

---

## 1. Vorbereitung (durch die vortragende Person, etwa 30 Sekunden)

1. Im Projektordner von agent-flow eine neue Claude-Code-Session öffnen (am besten sieht es im Code-Tab der Desktop-App aus; ein Terminal geht auch und zeichnet eine Textversion).
2. Nacheinander eingeben:

```text
/agent-flow-reset
```

```text
/agent-flow
```

```text
/agent-flow-zoom l
```

3. Das Panel so weit verbreitern, dass drei Spalten zu sehen sind (Aufgaben / Branch-Graph / Ergebnisse); bei der Schriftgröße Groß braucht das Panel etwa 1200px für drei Spalten. Solange das Panel leer ist, zeigt es den Anfang des Stamms und eine Zeile Erklärung, auf die man zuerst hinweisen kann: „Die Hauptsession ist der Stamm; jeder gestartete Agent zweigt als Branch ab.“

> Damit Ursache und Wirkung leicht nachzuvollziehen sind, vor dem Start das Standarddesign Amtlich festlegen: `/agent-flow-theme official`.

---

## 2. Diesen Prompt einfügen (komplett kopieren)

```text
Dies ist eine Live-Demo des Agent-Flow-Panels. Halte dich genau an die folgenden Schritte. Jeder Schritt soll das Panel einen bestimmten Effekt zeichnen lassen, also fasse keine Schritte zusammen, lass keinen aus und ändere keine Dateien (nur lesen).

[Aufgabenlisten-Tool] Verwende mcp__ccd_turn__update_plan, falls verfügbar; sonst TaskCreate / TaskUpdate; sonst TodoWrite.
[Agentenmodell] Sofern nicht anders angegeben, nutzt jeder gestartete Agent haiku, damit die Berichte schnell zurückkommen.

Schritt 0: Lege eine Aufgabenliste mit 5 Schritten an, Schritt 1 in Bearbeitung, der Rest ausstehend:
  1. Projektstruktur erfassen
  2. Drei Module parallel analysieren
  3. Designdokumente zeitbegrenzt prüfen
  4. Health-Check-Bericht zusammenstellen
  5. Abschluss

Schritt 1 (einzelner Start → Merge): Starte 1 Explore-Agenten mit der Beschreibung „Projektstruktur erfassen“. Er soll die Dateien von agent-flow mit je einer Zeile zum Zweck auflisten, in einem Bericht von höchstens 5 Zeilen. Sobald er berichtet hat, markiere Schritt 1 als erledigt und Schritt 2 als in Bearbeitung.

Schritt 2 (paralleler Start + Enkel-Agent): Starte in „einer einzigen Nachricht“ die 3 folgenden Agenten auf einmal, damit sie gleichzeitig laufen:
  a. Ein Explore-Agent, Beschreibung „graph.ts analysieren“: hooks/graph.ts lesen und in 3 Zeilen erklären, wie es Agenten als git-Branches anordnet.
  b. Ein Explore-Agent, Beschreibung „svg.ts analysieren“: hooks/svg.ts lesen und in 3 Zeilen erklären, welche Animationen es gibt und zu welchem Ereignis jede gehört.
  c. Ein general-purpose-Agent (Modell: sonnet), Beschreibung „Testbestand koordinieren“: Er darf selbst keine Dateien lesen, sondern startet 1 Explore-Enkel-Agenten (Beschreibung „Testnamen auflisten“, Modell haiku), der hooks/register.test.tsx liest und die Namen aller Tests auflistet. Nach dem Bericht des Enkels fasst er das Ergebnis in 3 Zeilen zusammen und berichtet dir.
Sobald alle 3 berichtet haben, markiere Schritt 2 als erledigt und Schritt 3 als in Bearbeitung.

Schritt 3 (Stopp mittendrin): Starte 1 Explore-Agenten mit der Beschreibung „DESIGN.md gründlich prüfen“. Er soll Regel für Regel prüfen, ob jede Regel aus DESIGN.md in hooks/svg.ts umgesetzt ist (das dauert absichtlich lange). Lies nach dem Start selbst die ersten 20 Zeilen von PRODUCT.md und stoppe diesen Agenten dann sofort mit TaskStop (ist TaskStop ein verzögert geladenes Tool, lade es zuerst mit ToolSearch). Warte nicht auf seinen Bericht. Markiere nach dem Stopp Schritt 3 als erledigt und Schritt 4 als in Bearbeitung.

Schritt 4 (durch die Hauptsession selbst): Starte keine Agenten. Schreibe selbst, auf Grundlage der bisherigen Berichte, eine Health-Check-Zusammenfassung von höchstens 8 Zeilen in die Unterhaltung. Übernimm nur, was die Berichte tatsächlich enthalten; für den gestoppten Agenten schreibe genau „Gestoppt, nicht abgeschlossen“. Markiere danach Schritt 4 als erledigt und Schritt 5 als in Bearbeitung.

Schritt 5: Markiere Schritt 5 als erledigt und schließe mit einem einzigen Satz: „Demo beendet“.
```

---

## 3. Hinweise für die Moderation: worauf man bei jedem Schritt zeigt

| Schritt | Was im Panel passiert | Was man sagen kann |
|---|---|---|
| 0 Liste anlegen | In der linken Spalte erscheinen 5 Aufgaben, die erste leuchtet auf; am Stamm erscheint ein Aufgabenpunkt | „Die Hauptsession zerlegt die Arbeit zuerst in 5 Schritte.“ |
| Hauptsession denkt nach | Licht fließt den Stamm entlang; der Status meldet, dass die Hauptsession nachdenkt / sucht… | „Ist kein Agent gestartet, arbeitet die Hauptsession selbst.“ |
| 1 Einzelner Start | Ein Branch wird schräg vom Stamm abgezweigt, an seinem Ende pulsiert die „In Arbeit“-Animation; beim Bericht mündet er wieder in den Stamm, ein rotes Siegel wird gestempelt, und die Berichtszusammenfassung erscheint in der rechten Spalte | „Start = Branch öffnen; Bericht = zurückmergen.“ |
| 2 Paralleler Start | 3 Branches öffnen sich im selben Moment nebeneinander; die oberste Zeile „Jetzt“ meldet 3 gleichzeitig laufende Agenten | „Diese 3 arbeiten gleichzeitig, nicht nacheinander.“ |
| 2c Enkel-Agent | Vom Branch „Testbestand koordinieren“ zweigt ein weiterer Branch ab; berichtet der Enkel, mündet er in den Branch des Koordinators, nicht in den Stamm | „Auch ein Subagent kann eigene Agenten starten; das Ergebnis geht an den, der ihn gestartet hat.“ |
| 2 Reihenfolge der Berichte | Die 3 Branches mergen in der Reihenfolge, in der sie tatsächlich fertig werden; wer zuerst fertig ist, mergt zuerst | „Wer zuerst fertig ist, gibt zuerst ab, und das Panel zeigt genau das.“ |
| 3 Mittendrin stoppen | Der Branch bricht auf halber Strecke ab und endet in ■ (im Design Amtlich beschriftet mit 撤回, „Zurückgezogen“), ohne Merge-Linie; die Statusleiste zeigt eine Warnung | „Ein Agent, der nichts zurückgibt, wird nicht als Merge gezeichnet.“ |
| 4 Hauptsession fasst zusammen | Keine neuen Branches; nur der Stamm ist aktiv; Aufgabe 4 wird erledigt | „Am Ende führt die Hauptsession alles selbst zusammen.“ |
| 5 Abschluss | Alle 5 Aufgaben sind erledigt, die Summen erscheinen in der rechten Spalte, und die Animation hält an | „Der ganze Ablauf, erzählt in einem Bild.“ |

---

## 4. Zugabe nach der Demo (von der vortragenden Person eingegeben)

Durch die sechs Designs schalten, damit das Publikum sechs Darstellungen derselben Daten sieht (Git-Log für ein Entwicklerpublikum, Kritischer Pfad für eine Retrospektive, Platine als Hingucker):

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

Die Schriftgröße anpassen (beim Präsentieren üblich):

```text
/agent-flow-zoom xl
```

```text
/agent-flow-zoom -
```

Zum Schluss das Panel zum Mini-Fenster einklappen, um die einzelne Zusammenfassungszeile zu zeigen. Man kann auch in den Systemeinstellungen „Bewegung reduzieren“ einschalten, dann springen die Animationen der Demo direkt in ihren Endzustand.

---

## 5. Hinweise

- **Den Zustand „fehlgeschlagen“ kann dieses Skript nicht erzeugen**: Die Engine meldet einen Fehler nur, wenn ein Agent tatsächlich scheitert, und das lässt sich per Prompt nicht zuverlässig auslösen. Wie ein Fehler aussieht (✗ am Ende des Branches, rote Warnung), zeigt der Test 「失敗與停止」 („Fehler und Stopp“) in den Unit-Tests, `hooks/register.test.tsx`.
- Die tatsächliche Laufzeit der Agenten hängt von Modell und Last ab. Berichten die 3 parallelen Agenten zu schnell, um „gleichzeitig“ zu wirken, für 2a und 2b sonnet als Modell nehmen, dann laufen sie ein paar Sekunden länger.
- Für einen weiteren Durchlauf zuerst mit `/agent-flow-reset` alles löschen, dann eine neue Session öffnen und den Prompt einfügen.
- Damit das Panel außerhalb von Demos Ruhe gibt, `/agent-flow off` eingeben, um es zu pausieren (auch neue Sessions öffnen es dann nicht); vor der Demo mit `/agent-flow` fortsetzen.
- Jeder Durchlauf dieses Skripts verbraucht etwa 5 Agenten (4 haiku, 1 sonnet) plus das Kontingent der Hauptsession.
