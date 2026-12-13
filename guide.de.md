# pqx

So fortschrittlich wie möglich und trotzdem sympathisch.

Entwurf. Nutze die Prinzipien als Fragen beim Entwerfen und Prüfen. Welche Entscheidung hat sich dadurch geändert? Was würde dich umstimmen?

## Der Affordance Cycle

Was ist gerade der Stand? Was kann ich daran ändern? Nach jeder Änderung sehe ich, was jetzt gilt und was ich als Nächstes tun kann.

[Druckauftrag ausprobieren](https://pqx.design/de.html)

### Darstellung

Was liegt vor mir?

Acht Kunstdrucke zu je 50 €. Mein Entwurf kommt auf 400 €.

### Möglichkeiten

Was kann ich ändern? Eine Affordanz ist die Möglichkeit, hier und jetzt etwas zu tun.

Ich kann die Menge ändern oder den Druck starten. Ich zeige auf die Zeile oder gehe mit Tab zur 8. Am Handy tippe ich auf die Zeile oder zoome hinein. Über der 8 erscheint ein +, darunter ein −.

### Handlung

Ich kann eine Handlung beginnen und die Folgen abschätzen. Was passiert, wenn ich drei hinzufüge?

Ich drücke dreimal auf +. Aus der 8 wird eine 11 und die Summe steigt auf 550 €. Über 500 € brauche ich eine Freigabe. Drei Punkte neben der Zahl zeigen mir, dass die App speichert.

### Auftrag

Wann lege ich mich fest?

Bei der Menge reicht es, wenn ich aufhöre, + zu drücken. Nach einer kurzen Pause schickt die App einen einzigen Auftrag für elf Drucke ab, `ChangeQuantity`. Erst mit „Freigabe anfragen“ bitte ich Mira um ihre Zustimmung.

### Ereignis

Was hat der Server entschieden?

Der Server prüft den Auftrag und hält seine Entscheidung fest. Das Ereignis `QuantityChanged` ist der maßgebliche Eintrag.

### Darstellung

Was gilt jetzt?

Aus den Punkten wird ein Häkchen. Im Entwurf stehen jetzt elf Drucke für 550 €. Ich kann die Freigabe anfragen. Mira hat noch keine Anfrage bekommen.

Damit bin ich wieder bei Schritt eins. Ich kann Mira um Freigabe bitten, die Menge ändern oder meine Änderung zurücknehmen. Auch „Rückgängig“ durchläuft den ganzen Zyklus. Der Server hält die zweite Änderung fest, von elf zurück auf acht. Beide Ereignisse bleiben im Verlauf.

## Direkt zur Arbeit

### Direkt zur Sache

Wer ein leeres Blatt will, bekommt ein leeres Blatt.

- ~~Konto anlegen → Team einrichten → Einführung überspringen~~
- Lass mich sofort schreiben, etwas einfügen oder ein Foto ablegen.
- Frag erst nach einem Namen, wenn ich einen brauche.

> **Ich will zeichnen**
>
> **[Vorher](https://pqx.design/de.html#before-canvas)** Ich muss erst drei Fragen wegklicken, bevor ich einen Strich ziehen kann.
>
> **[Nachher](https://pqx.design/de.html#after-canvas)** Gib mir die Zeichenfläche. Frag nach einem Team, wenn ich jemanden einlade.

Öffne die Bestellung. Du kannst sofort die Menge ändern. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### Die Navigation ist kein Datenbankeditor

Ich bearbeite eine Folie. Wieso muss ich dafür zwischen drei Ansichten wechseln?

~~Folien · Textfelder · Bilder~~

- Lass mich die Folie dort bearbeiten, wo ich sie sehe.
- Gib Bildern einen eigenen Platz, wenn ich meine Bildersammlung verwalten will.
- Lass die API meine Frage beantworten und meinen Auftrag entgegennehmen. Wenn ich eine Folie kopiere, will ich die Textfelder nicht einzeln kopieren.

> **Den Folientitel ändern**
>
> **[Vorher](https://pqx.design/de.html#before-slides)** Ich muss die Folie verlassen und ihr Textfeld suchen.
>
> **[Nachher](https://pqx.design/de.html#after-slides)** Lass mich direkt in den Titel klicken und schreiben. Dabei sehe ich, ob der Text passt.

Ändere die Menge, prüfe den Preis und bitte Mira um Freigabe. Alles in derselben Bestellung. [Ausprobieren](https://pqx.design/de.html#try-approval-2)

### Niemand will blättern

~~1–25 von 12.480 · Zurück · Weiter~~

Warum muss ich für Eintrag 26 auf „Weiter“ klicken?

- Lass mich durchscrollen. Lade die nächsten Einträge im Hintergrund.
- Nutze für lange Listen **Virtualisierung**. Halte nur die sichtbaren Zeilen und ein paar davor und danach im DOM.
- Durchsuche, sortiere und filtere die ganze Liste. Sag mir, wie viele Einträge „Alle auswählen“ erfasst.
- Lass mich per Tastatur ans Ende springen. Wenn ich einen Eintrag öffne und zurückkehre, will ich genau dort weiterlesen.

> **Wo ist Druck 26?**
>
> **[Vorher](https://pqx.design/de.html#before-paging)** Die Liste endet bei 25. Für den Vergleich mit 26 muss ich umblättern.
>
> **[Nachher](https://pqx.design/de.html#after-paging)** Lass mich scrollen, bis ich beide Drucke gleichzeitig sehe.

## Möglichkeiten entdecken

### Zeig, was zusammengehört

Wozu gehört die Überschrift? Zur App oder zum Rezept?

- Rück die Überschrift näher an den Inhalt als an die Leiste darüber. Oft reicht es, den Abstand darunter zu verkleinern.
- Richte gleichrangige Einträge an derselben Kante aus. Rück eine Anmerkung unter der Zutat ein, zu der sie gehört.
- Heb den Titel des Rezepts hervor. Eine hohe Leiste, eine durchgehende Linie und ein auffälliger „Drucken“-Button ziehen den Blick auf sich. Ich will erst mal kochen.

**Vorher**

```text
Kochbuch          Drucken
─────────────────────────
Zitronenkuchen

2 Zitronen
Nur die Schale
150 g Zucker
```

**Nachher**

```text
Kochbuch          Drucken

Zitronenkuchen
2 Zitronen
  Nur die Schale
150 g Zucker
```

Kneif die Augen zusammen. Was fällt zuerst auf? Was gehört zusammen?

> **Wohin mit der 8?**
>
> **[Vorher](https://pqx.design/de.html#before-align)** Wir ließen rechts neben der 8 Platz für das +. Ohne das + stand die 8 zu weit links.
>
> **[Nachher](https://pqx.design/de.html#after-align)** Richte die 8 rechts an den 400 € aus. Setz das + darüber und das − darunter.

[Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### Erst lesen, dann ausprobieren

- Wenn ich neugierig werde, zeig mir an Ort und Stelle, was ich tun kann. Lass mich in Ruhe schauen, ohne dass sich dabei etwas ändert.
- Blende die Bedienelemente ein, sobald ich auf die Zeile zeige oder mit Tab zur Zahl gehe. Am Handy reicht Antippen oder Hineinzoomen.
- Blende die Bedienelemente aus. Würdest du den Inhalt immer noch so anordnen?
- Lass mich die Wirkung sehen und den Versuch rückgängig machen.

> **Wo ist das +?**
>
> **[Vorher](https://pqx.design/de.html#before-reach)** Zeig auf das Bild oder tipp es an. Nichts passiert. Erst wenn du die 8 triffst, erscheint das +.
>
> **[Nachher](https://pqx.design/de.html#after-reach)** Zeig irgendwo auf die Zeile oder tipp sie an. Das + und das − erscheinen. Die 8 bleibt an ihrem Platz.

[Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### So wenig Bewegung wie möglich

Ich will gerade auf „Bestellungen“ klicken, da springt der Link weg. Jetzt muss ich ihn wieder suchen.

- Lass beim Wechsel alle Menüpunkte an ihrem Platz. Wird der aktive Eintrag in Fettschrift breiter? Plane den Platz ein oder unterstreiche ihn.
- Blende Bedienelemente ein, ohne den Inhalt zu verschieben. Blende sie wieder aus. Steht noch alles in einer Linie?
- Muss sich etwas bewegen, lass mich der Bewegung folgen. Halte den Rest ruhig.

> **Schau auf die Bestellung**
>
> **[Vorher](https://pqx.design/de.html#before-quiet)** Schau auf die Summe. Oben springt dir jedes Mal eine dunkle Fläche ins Auge.
>
> **[Nachher](https://pqx.design/de.html#after-quiet)** Blende die passende Aktion sanft ein. Lass die 8 und die Knöpfe an ihrem Platz.

[Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### Zeig mir, was ich als Nächstes tun kann

- Gib mit dem aktuellen Stand die möglichen Aktionen zurück. Was fehlt noch? Was ändert sich? Wer darf das?
- Prüfe die Rechte bei der Ausführung erneut.
- Lass mich Änderungen vorab prüfen und nach einem Verbindungsabbruch feststellen, ob der Auftrag schon durchging.

> **Was kann ich mit dem Entwurf tun?**
>
> **[Vorher](https://pqx.design/de.html#before-actions)** Da steht „Entwurf“. Was ich daran ändern kann, muss ich erraten.
>
> **[Nachher](https://pqx.design/de.html#after-actions)** In der Zeile entdecke ich, wie ich die Menge ändern kann. Bei der Summe sehe ich, dass ich den Druck starten kann.

Zeig erst auf das Bild, dann auf die Summe. Am Handy tippst du beides nacheinander an. Mit Tab kommst du von der Menge zu „Drucken“. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### Zeig, was gerade gilt

~~Dunkel~~ – Ist es jetzt dunkel oder wird es dunkel, wenn ich drücke?

- Markiere die aktuelle Wahl, auch bei nur zwei Möglichkeiten. Ein Häkchen bei „Notizen anzeigen“ heißt, dass ich die Notizen sehe.
- Eine Schaltfläche für eine Aktion sagt, was sie tut. „Notizen ausblenden“.
- Wenn ich „Automatisch“ wähle, zeig „Automatisch“, auch wenn es gerade dunkel ist. Gib dieselbe Auswahl an den Screenreader weiter.

> **Sind die Notizen an?**
>
> **[Vorher](https://pqx.design/de.html#before-toggle)** Heißt „Notizen anzeigen“, dass ich sie gerade sehe? Oder erst, wenn ich klicke?
>
> **[Nachher](https://pqx.design/de.html#after-toggle)** Das Häkchen zeigt mir, dass die Notizen an sind. Ich entferne es, um sie auszublenden.

„Entwurf“ sagt mir, wo die Bestellung steht. „Drucken“ sagt mir, was der Knopf tut. [Ausprobieren](https://pqx.design/de.html#try-print-2)

### Mehrere Sprachen und Hell- und Dunkelmodus ab Tag zwei

- Unterstütze mehrere Sprachen. Beim Wechsel bleiben Text, Auswahl und Leseposition erhalten.
- Plane Platz für längere Wörter ein. Prüfe Mehrzahl, Schreibrichtung, Datums- und Zahlenformate.
- Ein Knopf. Jeder Druck schaltet weiter. Automatisch → Hell → Dunkel → Automatisch. Zeig die aktuelle Wahl und merke sie dir. Automatisch folgt dem System.
- Prüfe jede Farbe und jeden Kontrast in beiden Modi. Erkenne ich Fokus, Auswahl und Fehler auch ohne Farbe?

> **Zum Dunkelmodus wechseln**
>
> **[Vorher](https://pqx.design/de.html#before-theme)** Ich muss ein Menü öffnen und einen Modus auswählen.
>
> **[Nachher](https://pqx.design/de.html#after-theme)** Ein Knopf zeigt die aktuelle Wahl. Jeder Druck schaltet weiter. Merk dir die Wahl in diesem Browser.

## Etwas ändern

### Einfach losbearbeiten

**Wie viel Platz brauche ich?**

1. Ändere Text direkt. Bei Zahlen hilft oft ein Feld mit Einheit. Lass mich + oder − drücken, ohne das Feld zu öffnen. Wenn ich die Zahl eintippe, blende + und − aus.
2. Fehlt eine Angabe? Zeig das zusätzliche Feld direkt daneben. Erkläre Fehler dort, wo ich sie korrigieren kann.
3. Braucht eine Freigabe mehr Platz? Öffne einen Dialog oder eine Seitenleiste. Lass meine Arbeit sichtbar.
4. Eine eigene Seite brauche ich selten.

**Wie ausdrücklich muss ich bestätigen?**

- Eine kleine Korrektur darf beim Verlassen des Felds speichern. Wegtippen bedeutet keine Zustimmung.
- Enter oder „Speichern“ reicht oft.
- Ändere ich mit einer Zahl zwölf Einträge? Schreib „Auf alle 12 Einträge anwenden“. Dafür brauche ich keinen Dialog.

> **Ich habe nur + gedrückt**
>
> **[Vorher](https://pqx.design/de.html#before-edit)** Wir haben aus der Zahl ein Eingabefeld gemacht. Solltest du jetzt noch etwas tippen?
>
> **[Nachher](https://pqx.design/de.html#after-edit)** Drück auf + für einen Druck mehr. Erst wenn du die Zahl direkt bearbeitest, verschwinden + und −.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

### Sag, wann die Änderung gilt

- Lass mich die Folgen vorab sehen. Frag nur nach dem, was noch fehlt.
- Wenn du die Änderung ablehnst, behalte meine Eingabe und zeig mir, was ich korrigieren kann.
- Weißt du noch nicht, ob die Änderung durchging? Zeig das.

> **Schon gespeichert?**
>
> **[Vorher](https://pqx.design/de.html#before-commit)** „Nur eine Demo“ verriet nichts über das +. Muss ich auf „Drucken“ klicken, damit die Menge bleibt?
>
> **[Nachher](https://pqx.design/de.html#after-commit)** Drück zweimal auf +. Die App speichert die Menge einmal. Erst „Drucken“ schickt den Auftrag in die Warteschlange.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

### Fake it until you make it (aber halte, was du versprichst)

- Ich drücke auf +. Zeig mir sofort die neue Menge und den neuen Preis.
- Zeig mir, solange du speicherst, dass du noch dran bist. Klappt es nicht, stell die alte Menge und den alten Preis wieder her. Sag mir, was passiert ist, und lass mich es noch einmal versuchen.
- Wann darf da „Druck vorgemerkt“ stehen? Sobald der Druckauftrag in der Warteschlange steht.

> **Steckt das +1 in der 9?**
>
> **[Vorher](https://pqx.design/de.html#before-saving)** Wir schrieben „+1“ neben die 9. Wie viele Drucke bekommst du? Unten stehen immer noch 450 €.
>
> **[Nachher](https://pqx.design/de.html#after-saving)** Zeig sofort 10 und 500 €. Sobald der Server die Änderung bestätigt, wird aus den Punkten ein Häkchen.

Was passiert, wenn das Speichern fehlschlägt? Drück auf + und beobachte Menge und Preis. [Ausprobieren](https://pqx.design/de.html#try-failure-2)

### Zeig, wie weit eine Änderung reicht

Ändere ich diesen Termin oder die ganze Serie?

- Zeig vorab, welche Änderungen zusammen gelingen oder scheitern und welche unabhängig voneinander sind.
- Welche Fakten müssen noch stimmen, wenn der Auftrag ankommt? Bei Event Sourcing helfen [dynamische Konsistenzgrenzen](https://dcb.events/), genau diese Fakten zu prüfen, auch über mehrere Objekte hinweg.
- Jemand korrigiert den Titel, während ich den Ort ändere. Geht beides durch? Was passiert, wenn wir beide den Ort ändern?

> **Wer hat den Auftrag?**
>
> **[Vorher](https://pqx.design/de.html#before-scope)** „Abgeschickt ✓“ klingt, als würde der Drucker loslegen. Bei 550 € muss erst Mira zustimmen.
>
> **[Nachher](https://pqx.design/de.html#after-scope)** Nenn die Aktion „Freigabe anfragen“. Zeig, wer die Anfrage hat, und lass mich sie zurückziehen.

[Ausprobieren](https://pqx.design/de.html#try-quantity-6)

## Das Ergebnis verstehen

### Sag direkt, wer entscheidet

~~`RecordAcceptance`~~ → `Accept` → `Accepted`

- Trifft dieses System die Entscheidung? `AcceptInvitation` → `InvitationAccepted`.
- Hat ein anderes System schon entschieden? `ObserveAcceptance` → `AcceptanceObserved`. Prüfe die Meldung. Entscheide nicht noch einmal.

> **Wer nimmt die Einladung an?**
>
> **[Vorher](https://pqx.design/de.html#before-decision)** „RecordAcceptance“ klingt, als hätte jemand schon entschieden.
>
> **[Nachher](https://pqx.design/de.html#after-decision)** Ich gebe den Auftrag „Accept“. Wenn das System zustimmt, hält es „Accepted“ fest.

Die App schickt den Auftrag `ChangeQuantity`. Der Server hält die Entscheidung mit `QuantityChanged` fest. [Ausprobieren](https://pqx.design/de.html#try-quantity-4)

### Lass mich der Änderung folgen

- Lass die Bestellung an ihrem Platz. Zeig mir direkt daran, was sich geändert hat und wer es war.
- Wenn Mira die Bestellung freigibt, wechselt der Status zu „Freigegeben“. An derselben Stelle, an der ich die Anfrage zurückziehen konnte, kann ich jetzt drucken.
- Behalte meine Leseposition, meine Eingaben und den Tastaturfokus. Auch ohne Animation muss ich erkennen, was jetzt gilt.

> **Drucken oder abbrechen?**
>
> **[Vorher](https://pqx.design/de.html#before-history)** Wir setzten „Druck abbrechen“ in die Zeile, in der du gerade zehn Drucke in Auftrag gegeben hast.
>
> **[Nachher](https://pqx.design/de.html#after-history)** Lass den Druckauftrag stehen. Der Abbruch bekommt eine eigene Zeile. Sie rückt nach der Bestätigung nach oben.

Und wenn jemand anders die Bestellung ändert? Wähle „Als Mira freigeben“. [Ausprobieren](https://pqx.design/de.html#try-approval-6)

### Mach Änderungen rückgängig

~~×~~ – Abbrechen, archivieren oder löschen?

- „Abbrechen“ verwirft den Entwurf. „Archivieren“ hält den Eintrag auffindbar. „Löschen“ entfernt ihn.
- Lass mich meine Änderung zurücknehmen, ohne spätere Beiträge anderer zu überschreiben.
- Zeig mir vorher, was sich nicht zurückholen lässt. Einen Link kann ich sperren, eine Kopie bleibt.

> **Zurück auf acht**
>
> **[Vorher](https://pqx.design/de.html#before-undo)** Ich habe versehentlich drei Drucke hinzugefügt. Jetzt muss ich die alte Menge noch wissen und erneut eingeben.
>
> **[Nachher](https://pqx.design/de.html#after-undo)** „Rückgängig“ stellt die acht Drucke wieder her. Der Server hält beide Änderungen fest.

[Ausprobieren](https://pqx.design/de.html#try-undo-2)

### Schütze jeden Beitrag

- Behalte Entwurf und Fokus, wenn jemand anders etwas ändert.
- Führe unabhängige Änderungen zusammen. Bei einem Konflikt behalte beide Fassungen.
- Probiere das mit zwei Personen aus. Eine davon geht kurz offline.

> **Wir ändern beide die Uhrzeit**
>
> **[Vorher](https://pqx.design/de.html#before-conflict)** Miras Änderung überschreibt meine. Meine Abholzeit verschwindet.
>
> **[Nachher](https://pqx.design/de.html#after-conflict)** Lass beide Zeiten stehen, bis wir uns für eine entscheiden.

## Zusammenarbeiten

### Teilen fängt mit einem Link an

- Lass mich für jeden Link Rechte prüfen, ändern und entziehen.
- Zeig weitere Einstellungen, sobald ich sie brauche. Auch wenn später eine Organisation dazukommt, bleiben Arbeit und Links erhalten.

> **Mira die Bestellung zeigen**
>
> **[Vorher](https://pqx.design/de.html#before-share)** Ich brauche erst ein Konto, um Mira die Bestellung zu zeigen.
>
> **[Nachher](https://pqx.design/de.html#after-share)** Gib mir einen Link zum Kopieren. Lass mich die Rechte ändern und den Link später sperren.

### Zeig mir, was beim Empfänger ankommt

- Lass mich den Link mit den Rechten des Empfängers prüfen.
- Prüfe dieselben Rechte bei Vorschauen, Live-Änderungen, verknüpften Inhalten und Exporten.

> **Kann Mira hier etwas ändern?**
>
> **[Vorher](https://pqx.design/de.html#before-recipient)** Meine Vorschau zeigt „Bearbeiten“. Mira kann mit demselben Link nur lesen.
>
> **[Nachher](https://pqx.design/de.html#after-recipient)** Zeig die Vorschau mit Miras Rechten. So sehe ich, was sie tun kann.

### Denk das zweite Exemplar mit

- Wenn es Konten gibt, plane von Anfang an mehrere Menschen pro Organisation und mehrere Organisationen pro Person ein. Die Rolle gehört zur Mitgliedschaft.
- Kann ich einen zweiten Eintrag hinzufügen, ohne den ersten zu ersetzen oder alles umzubauen?

Dazu passt [Andrew Culver über Teams ab dem ersten Tag](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> **Mira tritt einer zweiten Organisation bei**
>
> **[Vorher](https://pqx.design/de.html#before-second)** Um ins Museum zu wechseln, muss Mira das Atelier verlassen.
>
> **[Nachher](https://pqx.design/de.html#after-second)** Mira ist Inhaberin im Atelier und kann im Museum Bestellungen lesen. Jede Mitgliedschaft hat ihre eigene Rolle.

### Links überleben Umbenennungen

- Zählt die ID? Finde den Inhalt über die ID und aktualisiere den Namen in der Adresse.
- Zählt der Name? Reserviere frühere Namen und leite sie weiter. Ein alter Link darf nie bei jemand anderem landen.

> **Ich habe den Druck als Lesezeichen gespeichert**
>
> **[Vorher](https://pqx.design/de.html#before-links)** Ich habe den Druck umbenannt. Jetzt führt das Lesezeichen ins Leere.
>
> **[Nachher](https://pqx.design/de.html#after-links)** Finde den Druck über die ID 18. Setz den neuen Namen in die Adresse.

## Feldnotizen

### Woher diese Ideen kommen

Ich bin Ingenieur und Generalist. Um 2001 habe ich versucht, Netscape und den Internet Explorer 4 dazu zu bringen, jedes Pixel an dieselbe Stelle zu setzen. Wer kennt noch `1px.gif`?

Seit zwanzig Jahren löse ich Probleme in unterschiedlichen Bereichen, schaue zu, wie Menschen meine Software nutzen und probiere es noch einmal.

### Zum Weiterlesen

Ich weiß nicht mehr, wo mir der Begriff Affordanz zuerst begegnet ist. „Affordance Cycle“ ist mein Ausdruck für den Kreislauf, den ich hier beschreibe.

- [Don Norman über Signale](https://jnd.org/signifiers-not-affordances/) unterscheidet die Möglichkeit zu handeln von dem Hinweis, der sie sichtbar macht.
- [Juan Fernando Pacheco über Affordanzen im UX-Design](https://juanfernandopacheco.com/affordances-in-ux-design/) erläutert anhand von Beispielen, wie Hinweise, Rückmeldungen und Einschränkungen zusammenspielen.
