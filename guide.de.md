# pqx

So fortschrittlich wie möglich und trotzdem sympathisch.

UX-Prinzipien im Entwurf

## [Der Affordance Cycle](https://pqx.design/de.html#der-affordance-cycle)

[Intuitives Design versteht man auf Anhieb.](https://pqx.design/de.html#darstellung) [Es weckt Neugier und zeigt, was möglich ist.](https://pqx.design/de.html#moeglichkeiten) [Wer weiß, was eine Handlung bewirkt,](https://pqx.design/de.html#handlung) [kann sich bewusst dafür entscheiden.](https://pqx.design/de.html#auftrag) [Jede Änderung](https://pqx.design/de.html#ereignis) [lässt sich leicht mitverfolgen.](https://pqx.design/de.html#uebergang) [Nutzer sehen das Ergebnis](https://pqx.design/de.html#darstellung) [und entdecken, was sie als Nächstes tun können.](https://pqx.design/de.html#moeglichkeiten)

[Druckauftrag ausprobieren](https://pqx.design/de.html)

### [Darstellung](https://pqx.design/de.html#darstellung)

In meinem Entwurf stehen acht Kunstdrucke zu je 50 €. Zusammen kosten sie 400 €.

### [Möglichkeiten](https://pqx.design/de.html#moeglichkeiten)

Eine Affordanz ist die Möglichkeit, hier und jetzt etwas zu tun. Ich kann die Menge ändern oder den Druck starten.

Ich zeige auf die Zeile oder gehe mit Tab zur 8. Am Handy tippe ich auf die Zeile oder zoome hinein. Über der 8 erscheint ein +, darunter ein −.

### [Handlung](https://pqx.design/de.html#handlung)

**Lass Nutzer gefahrlos experimentieren.** Schon vor dem ersten Versuch sollten sie wissen, dass sie eine Änderung rückgängig machen können. Warne sie, bevor sie etwas löschen, überschreiben oder unwiderruflich ändern.

Ich drücke dreimal auf +. Die Menge steigt von 8 auf 11, die Summe auf 550 €. Jetzt brauche ich zum Drucken Miras Freigabe. Eine Anfrage hat sie noch nicht bekommen.

### [Auftrag](https://pqx.design/de.html#auftrag)

Sobald ich aufhöre, + zu drücken, schickt die App einen einzigen Auftrag für elf Drucke ab (`ChangeQuantity`). Drei Punkte neben der Zahl zeigen mir, dass die App speichert.

Mit „Freigabe anfragen“ schicke ich Mira die Anfrage. Das ist ein eigener Auftrag.

### [Ereignis](https://pqx.design/de.html#ereignis)

Der Server prüft den Auftrag und nimmt die Änderung an. Er hält seine Entscheidung im Ereignis `QuantityChanged` fest.

### [Übergang](https://pqx.design/de.html#uebergang)

Lass alles andere an seinem Platz. So können Nutzer nachvollziehen, was passiert ist, auch wenn jemand anders gehandelt hat.

Aus den Punkten wird ein Häkchen. Im Entwurf stehen jetzt elf Drucke für 550 €. Ich kann Mira um Freigabe bitten, die Menge erneut ändern oder die Änderung zurücknehmen.

Damit bin ich wieder bei Schritt eins. Wähle ich „Rückgängig“, läuft der Zyklus erneut. Der Server hält die zweite Änderung fest, von elf Drucken zurück auf acht. Beide Ereignisse bleiben im Verlauf.

**[Prinzipien](https://pqx.design/de.html#principles)**

[1 Darstellung](https://pqx.design/de.html#prinzipien-darstellung) · [2 Möglichkeiten](https://pqx.design/de.html#prinzipien-moeglichkeiten) · [3 Handlung](https://pqx.design/de.html#prinzipien-handlung) · [4 Auftrag](https://pqx.design/de.html#prinzipien-auftrag) · [5 Ereignis](https://pqx.design/de.html#prinzipien-ereignis) · [6 Übergang](https://pqx.design/de.html#prinzipien-uebergang) · [Zusammenarbeit](https://pqx.design/de.html#zusammenarbeit) · [Grundlagen](https://pqx.design/de.html#grundlagen)

## [Darstellung](https://pqx.design/de.html#prinzipien-darstellung)

### [Direkt zur Sache](https://pqx.design/de.html#direkt-zur-sache)

Wer ein leeres Blatt will, bekommt ein leeres Blatt.

- ~~Konto anlegen → Team einrichten → Einführung überspringen~~
- Lass mich sofort schreiben, etwas einfügen oder ein Foto ablegen.
- Frag erst nach einem Namen, wenn ich einen brauche.

> **[Ich will zeichnen](https://pqx.design/de.html#before-canvas)**
>
> **[Vorher](https://pqx.design/de.html#before-canvas)** Ich muss erst drei Fragen wegklicken, bevor ich einen Strich ziehen kann.
>
> **[Nachher](https://pqx.design/de.html#after-canvas)** Gib mir die Zeichenfläche. Frag nach einem Team, wenn ich jemanden einlade.

Öffne die Bestellung. Du kannst sofort die Menge ändern. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Zeig, was zusammengehört](https://pqx.design/de.html#zeig-was-zusammengehoert)

- Rück die Überschrift näher an den Inhalt als an die Leiste darüber. Oft reicht es, den Abstand darunter zu verkleinern.
- Richte die Zutaten an derselben Kante aus. Rück eine Anmerkung unter der Zutat ein, zu der sie gehört.
- Heb den Titel des Rezepts hervor. Eine hohe Leiste, eine durchgehende Linie und ein auffälliger „Drucken“-Button ziehen den Blick auf sich. Ich will erst mal kochen.

> **[Der Titel gehört zum Rezept](https://pqx.design/de.html#before-align)**
>
> **[Vorher](https://pqx.design/de.html#before-align)** „Zitronenkuchen“ steht näher am Namen der App als an den Zutaten. „Drucken“ fällt zuerst auf.
>
> **[Nachher](https://pqx.design/de.html#after-align)** Rück die Überschrift an die Zutaten heran. Gib dem Rezept mehr Platz als der Werkzeugleiste.

### [Die Navigation ist kein Datenbankeditor](https://pqx.design/de.html#die-navigation-ist-kein-datenbankeditor)

~~Folien · Textfelder · Bilder~~

- Lass mich direkt auf der Folie ein Bild verschieben und den Titel ändern.
- Gib den Bildern einen eigenen Platz, wenn ich meine Bildersammlung verwalten will.
- Lass mich die Folie mit einem einzigen API-Aufruf kopieren. Die App weiß schon, welche Textfelder und Bilder dazugehören.

> **[Den Folientitel ändern](https://pqx.design/de.html#before-slides)**
>
> **[Vorher](https://pqx.design/de.html#before-slides)** Ich muss die Folie verlassen und ihr Textfeld suchen.
>
> **[Nachher](https://pqx.design/de.html#after-slides)** Lass mich direkt in den Titel klicken und schreiben. Dabei sehe ich, ob der Text passt.

Ändere die Menge, prüfe den Preis und bitte Mira um Freigabe. Alles in derselben Bestellung. [Ausprobieren](https://pqx.design/de.html#try-approval-2)

### [Niemand will blättern](https://pqx.design/de.html#niemand-will-blaettern)

~~1–25 von 12.480 · Zurück · Weiter~~

- Lass mich scrollen. Lade die nächsten Einträge im Hintergrund.
- Nutze für lange Listen **virtuelles Scrollen**. Zeig nur die sichtbaren Zeilen und halte ein paar davor und danach bereit.
- Durchsuche, sortiere und filtere die ganze Liste. Sag mir, wie viele Einträge „Alle auswählen“ erfasst.
- Lass mich per Tastatur ans Ende springen. Wenn ich einen Eintrag öffne und zurückkehre, will ich genau dort weiterlesen.

> **[Nach 25 weiterscrollen](https://pqx.design/de.html#before-paging)**
>
> **[Vorher](https://pqx.design/de.html#before-paging)** Die Liste endet bei 25. Für den Vergleich mit 26 muss ich umblättern.
>
> **[Nachher](https://pqx.design/de.html#after-paging)** Ich scrolle von 25 zu 26 und sehe beide Drucke auf einmal.

### [Prüfe Übersetzungen und Kontraste früh](https://pqx.design/de.html#sprachen-und-farbschemata)

- Probier schon beim ersten Entwurf eine zweite Sprache aus. Auf dieser Seite wird aus „Auto“ auf Deutsch „Automatisch“. Lass für beides Platz.
- Behalte beim Sprachwechsel meine Eingaben, meine Auswahl und meine Leseposition bei. Prüfe Mehrzahl, Schreibrichtung, Datums- und Zahlenformate.
- Prüfe jede Farbe im hellen und im dunklen Modus. Text, Tastaturfokus, Auswahl und Fehler brauchen in beiden genug Kontrast.
- Mit einem Knopf schalte ich von Automatisch zu Hell, zu Dunkel und zurück. Zeig meine aktuelle Wahl und merk sie dir in diesem Browser. „Automatisch“ folgt dem System.

> **[Ein Knopf für Automatisch, Hell und Dunkel](https://pqx.design/de.html#before-theme)**
>
> **[Vorher](https://pqx.design/de.html#before-theme)** Ich muss ein Menü öffnen und einen Modus auswählen.
>
> **[Nachher](https://pqx.design/de.html#after-theme)** Der Knopf zeigt den aktuellen Modus. Ein Druck schaltet weiter.

## [Möglichkeiten](https://pqx.design/de.html#prinzipien-moeglichkeiten)

### [Erst lesen, dann ausprobieren](https://pqx.design/de.html#erst-lesen-dann-ausprobieren)

- Zeig die Bestellung so, wie ich sie lesen möchte. Lass leere Felder und Platzhalter weg.
- Zeig die Knöpfe, sobald ich auf die Zeile zeige oder mit Tab zur Zahl gehe. Am Handy reicht Antippen oder Hineinzoomen.
- Beim Umschauen ändere ich nichts. Wenn ich etwas ausprobiere, lass es mich rückgängig machen.

> **[Die ganze Zeile reagiert](https://pqx.design/de.html#before-reach)**
>
> **[Vorher](https://pqx.design/de.html#before-reach)** Zeig auf das Bild oder tipp es an. Nichts passiert. Erst wenn du die 8 triffst, erscheint das +.
>
> **[Nachher](https://pqx.design/de.html#after-reach)** Zeig irgendwo auf die Zeile oder tipp sie an. Das + und das − erscheinen. Die 8 bleibt an ihrem Platz.

[Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Zeig bei Schaltern eindeutig, was gerade gilt](https://pqx.design/de.html#zeig-was-gerade-gilt)

~~Dunkel~~ – Ist es jetzt dunkel oder wird es dunkel, wenn ich drücke?

- Markiere die aktuelle Wahl, auch bei nur zwei Möglichkeiten. Ein Häkchen bei „Notizen anzeigen“ heißt, dass ich die Notizen sehe.
- Eine Schaltfläche für eine Aktion sagt, was sie tut. „Notizen ausblenden“.
- Wenn ich „Automatisch“ wähle, zeig „Automatisch“, auch wenn es gerade dunkel ist. Gib dieselbe Auswahl an den Screenreader weiter.

> **[Was ist gerade eingeschaltet?](https://pqx.design/de.html#before-toggle)**
>
> **[Vorher](https://pqx.design/de.html#before-toggle)** Sind die Hinweise aus oder schalte ich sie mit „Aus“ aus? Welche Ansicht habe ich gewählt?
>
> **[Nachher](https://pqx.design/de.html#after-toggle)** Nimm ein Kontrollkästchen für die Notizen. Beschrifte den Schalter mit dem aktuellen Zustand. Markiere die gewählte Ansicht.

### [Zeig mir, was ich als Nächstes tun kann](https://pqx.design/de.html#zeig-mir-was-ich-als-naechstes-tun-kann)

- Biete mir die Aktionen dort an, wo ich sie brauche. Die Menge ändere ich in der Artikelzeile. Bei der Summe gebe ich den Druck in Auftrag.
- Gib mit dem aktuellen Stand die möglichen Aktionen zurück. Sag dazu, wer sie ausführen darf, welche Angaben fehlen und was sich ändert.
- Zeig mir die Folgen vorab. Prüfe die Rechte erneut, wenn der Auftrag eintrifft.

> **[Die Bestellung direkt bearbeiten](https://pqx.design/de.html#before-actions)**
>
> **[Vorher](https://pqx.design/de.html#before-actions)** Um zu sehen, was ich bestellt habe, muss ich ein Formular durchgehen.
>
> **[Nachher](https://pqx.design/de.html#after-actions)** Zeig mir zuerst die Bestellung. In der Zeile entdecke ich die Mengenwahl, bei der Summe „Drucken“.

Zeig erst auf das Bild, dann auf die Summe. Am Handy tippst du beides nacheinander an. Mit Tab kommst du von der Menge zu „Drucken“. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

## [Handlung](https://pqx.design/de.html#prinzipien-handlung)

### [Einfach losbearbeiten](https://pqx.design/de.html#einfach-losbearbeiten)

**Fang bei dem Wort oder der Zahl an, die ich ändern will.**

1. Lass mich ein Wort anklicken und losschreiben. Bei Zahlen hilft oft ein Feld mit Einheit. Lass mich + oder − drücken, ohne das Feld zu öffnen. Blende die Knöpfe aus, wenn ich tippe.
2. Wenn eine Angabe fehlt, frag direkt daneben danach. Erkläre Fehler dort, wo ich sie korrigieren kann.
3. Braucht eine Freigabe mehr Platz, öffne einen Dialog oder eine Seitenleiste. Lass meine Arbeit sichtbar. Eine eigene Seite brauche ich selten.

**Wie ich bestätige, hängt von den Folgen ab.**

- Eine kleine Korrektur darf die App beim Verlassen des Felds speichern. Wegtippen bedeutet keine Zustimmung.
- Enter oder „Speichern“ direkt am Feld reicht oft.
- Ändere ich mit einer Zahl zwölf Einträge, schreib „Auf alle 12 Einträge anwenden“. Das passt noch neben das Feld.

> **[Erst der Inhalt, dann die Knöpfe](https://pqx.design/de.html#before-edit)**
>
> **[Vorher](https://pqx.design/de.html#before-edit)** Das + braucht Platz rechts neben der 10. Wenn es verschwindet, bleibt die Lücke.
>
> **[Nachher](https://pqx.design/de.html#after-edit)** Richte zuerst die 10 rechts an der Summe aus. Setz dann das + über die Zahl und das − darunter. Die Zahl bleibt stehen.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

### [Zeig, wie weit eine Änderung reicht](https://pqx.design/de.html#zeig-wie-weit-eine-aenderung-reicht)

- Zeig mir vor dem Bestätigen, welche Termine ich verschiebe. Lass mich zwischen einem Termin und der ganzen Serie wählen.
- Mach deutlich, welche Änderungen zusammen gelingen oder scheitern. Ist ein Termin schon belegt, sag mir, ob ich die anderen trotzdem verschieben kann.
- Prüfe die Buchungen erneut, wenn der Auftrag eintrifft. Mit [dynamischen Konsistenzgrenzen](https://dcb.events/) kannst du bei Event Sourcing genau die Fakten prüfen, die für diese Entscheidung zählen, auch über mehrere Objekte hinweg.

> **[Ein Termin oder die ganze Serie](https://pqx.design/de.html#before-scope)**
>
> **[Vorher](https://pqx.design/de.html#before-scope)** Für den 14. Mai habe ich 11 Uhr gewählt. Ändert „Speichern“ auch die anderen beiden Termine?
>
> **[Nachher](https://pqx.design/de.html#after-scope)** Lass mich zwischen dem 14. Mai und allen drei Terminen wählen. Zeig mir vor dem Bestätigen, welche Uhrzeiten sich ändern.

### [Mach Änderungen rückgängig](https://pqx.design/de.html#mach-aenderungen-rueckgaengig)

~~×~~ – Abbrechen, archivieren oder löschen?

- „Abbrechen“ verwirft den Entwurf. „Archivieren“ hält den Eintrag auffindbar. „Löschen“ entfernt ihn.
- Lass mich meine Änderung zurücknehmen, ohne spätere Beiträge anderer zu überschreiben.
- Zeig mir vorher, was sich nicht zurückholen lässt. Einen Link kann ich sperren, eine Kopie bleibt.

> **[Die Mengenänderung rückgängig machen](https://pqx.design/de.html#before-undo)**
>
> **[Vorher](https://pqx.design/de.html#before-undo)** Ich habe versehentlich drei Drucke hinzugefügt. Jetzt muss ich die alte Menge noch wissen und erneut eingeben.
>
> **[Nachher](https://pqx.design/de.html#after-undo)** „Rückgängig“ stellt die acht Drucke wieder her. Der Server hält beide Änderungen fest.

[Ausprobieren](https://pqx.design/de.html#try-undo-2)

## [Auftrag](https://pqx.design/de.html#prinzipien-auftrag)

### [Sag, wann die Änderung gilt](https://pqx.design/de.html#sag-wann-die-aenderung-gilt)

- Zeig mir, was die App automatisch speichert und was ich bestätigen muss. Beschrifte den Knopf mit der Aktion, die er auslöst.
- Lehnst du die Änderung ab, behalte meine Eingabe und zeig mir, was ich korrigieren kann.
- Bricht die Verbindung ab, lass mich vor einem zweiten Versuch prüfen, ob der Auftrag angekommen ist.

> **[Menge speichern und Druck starten](https://pqx.design/de.html#before-commit)**
>
> **[Vorher](https://pqx.design/de.html#before-commit)** Ich drücke zweimal +. Muss ich auf „Drucken“ klicken, damit die Menge bleibt?
>
> **[Nachher](https://pqx.design/de.html#after-commit)** Die App speichert die neue Menge nach dem zweiten Klick. Das Häkchen bestätigt sie. „Drucken“ startet den Druckauftrag.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

## [Ereignis](https://pqx.design/de.html#prinzipien-ereignis)

### [Sag direkt, wer entscheidet](https://pqx.design/de.html#sag-direkt-wer-entscheidet)

~~`RecordAcceptance`~~ → `Accept` → `Accepted`

- Benenne den Auftrag nach dem, was ich tun will, und das Ereignis nach dem, was passiert ist. `AcceptInvitation` → `InvitationAccepted`.
- Hat ein anderes System bereits entschieden, verwende `ObserveAcceptance` → `AcceptanceObserved`. Prüfe die Meldung, ohne noch einmal zu entscheiden.

> **[Eine Einladung annehmen](https://pqx.design/de.html#before-decision)**
>
> **[Vorher](https://pqx.design/de.html#before-decision)** „RecordAcceptance“ klingt, als hätte jemand schon entschieden.
>
> **[Nachher](https://pqx.design/de.html#after-decision)** Ich gebe den Auftrag „Accept“. Wenn das System zustimmt, hält es „Accepted“ fest.

Die App schickt den Auftrag `ChangeQuantity`. Der Server hält die Entscheidung mit `QuantityChanged` fest. [Ausprobieren](https://pqx.design/de.html#try-quantity-4)

## [Übergang](https://pqx.design/de.html#prinzipien-uebergang)

### [So wenig Bewegung wie möglich](https://pqx.design/de.html#so-wenig-bewegung-wie-moeglich)

Ich will gerade auf „Bestellungen“ klicken, da springt der Link weg. Jetzt muss ich ihn wieder suchen.

- Lass die Links an ihrem Platz, wenn ich die Maus bewege, Tab drücke oder einen Link auswähle. Wenn Fettschrift den aktiven Link verbreitert, plane den Platz ein oder unterstreiche ihn.
- Ordne den Inhalt so an, wie du ihn lesen möchtest. Beim Ein- und Ausblenden der Bedienelemente darf nichts springen.
- Wenn sich etwas bewegen muss, lass mich der Bewegung folgen. Halte den Rest ruhig.

> **[Lass den Link an Ort und Stelle](https://pqx.design/de.html#before-quiet)**
>
> **[Vorher](https://pqx.design/de.html#before-quiet)** Geh von „Übersicht“ zu „Bestellungen“. Jeder Pfeil schiebt den nächsten Link zur Seite. Verschwindet er, springt der Link zurück.
>
> **[Nachher](https://pqx.design/de.html#after-quiet)** Lass zwischen den Links Platz für den Pfeil. So bleibt jeder Link an seinem Platz.

Die Menge bleibt stehen, wenn + und − erscheinen. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Fake it until you make it (aber halte, was du versprichst)](https://pqx.design/de.html#fake-it-until-you-make-it-aber-halte-was-du-versprichst)

- Ich drücke auf +. Zeig mir sofort die neue Menge und den neuen Preis.
- Zeig mir, wenn du speicherst. Schlägt das Speichern fehl, stell die alte Menge und den alten Preis wieder her. Sag mir, was passiert ist, und lass mich es noch einmal versuchen.
- Zeig „Druck vorgemerkt“ erst, wenn der Auftrag in der Warteschlange steht.

> **[Zeig die Änderung schon beim Speichern](https://pqx.design/de.html#before-saving)**
>
> **[Vorher](https://pqx.design/de.html#before-saving)** Ich drücke +. Neben der Menge erscheint „+1“. Menge und Preis bleiben erst mal beim alten Wert.
>
> **[Nachher](https://pqx.design/de.html#after-saving)** Ändere Menge und Preis sofort zusammen. Zeig das Häkchen erst, wenn der Server das Speichern bestätigt.

Drück auf + und schau, was bei einem Fehler passiert. [Ausprobieren](https://pqx.design/de.html#try-failure-2)

### [Lass mich der Änderung folgen](https://pqx.design/de.html#lass-mich-der-aenderung-folgen)

- Lass die Bestellung an ihrem Platz. Zeig mir direkt daran, was sich geändert hat und wer es war.
- Wenn Mira die Bestellung freigibt, wechselt der Status zu „Freigegeben“. An derselben Stelle, an der ich die Anfrage zurückziehen konnte, kann ich jetzt drucken.
- Behalte meine Leseposition, meine Eingaben und den Tastaturfokus. Auch ohne Animation muss ich erkennen, was jetzt gilt.

> **[Erst drucken, dann abbrechen](https://pqx.design/de.html#before-history)**
>
> **[Vorher](https://pqx.design/de.html#before-history)** Neben „PrintJobQueued“ steht plötzlich „Druck abbrechen“.
>
> **[Nachher](https://pqx.design/de.html#after-history)** Gib dem Abbruch eine eigene Zeile. Lass den Druckauftrag stehen, bis der Server den Abbruch bestätigt.

Wähle „Als Mira freigeben“. Du siehst ihre Entscheidung direkt in deiner Bestellung. [Ausprobieren](https://pqx.design/de.html#try-approval-6)

## [Zusammenarbeit](https://pqx.design/de.html#zusammenarbeit)

### [Teilen fängt mit einem Link an](https://pqx.design/de.html#teilen-faengt-mit-einem-link-an)

- Lass mich für jeden Link Rechte prüfen, ändern und entziehen.
- Zeig weitere Einstellungen, sobald ich sie brauche. Auch wenn später eine Organisation dazukommt, bleiben Arbeit und Links erhalten.

> **[Mira die Bestellung zeigen](https://pqx.design/de.html#before-share)**
>
> **[Vorher](https://pqx.design/de.html#before-share)** Ich brauche erst ein Konto, um Mira die Bestellung zu zeigen.
>
> **[Nachher](https://pqx.design/de.html#after-share)** Gib mir einen Link zum Kopieren. Lass mich die Rechte ändern und den Link später sperren.

### [Zeig mir, was beim Empfänger ankommt](https://pqx.design/de.html#zeig-mir-was-beim-empfaenger-ankommt)

- Lass mich den Link mit den Rechten des Empfängers prüfen.
- Prüfe dieselben Rechte bei Vorschauen, Live-Änderungen, verknüpften Inhalten und Exporten.

> **[Kann Mira hier etwas ändern?](https://pqx.design/de.html#before-recipient)**
>
> **[Vorher](https://pqx.design/de.html#before-recipient)** Meine Vorschau zeigt „Bearbeiten“. Mira kann mit demselben Link nur lesen.
>
> **[Nachher](https://pqx.design/de.html#after-recipient)** Kennzeichne meine Vorschau und zeig mir den Link mit Miras Rechten. Wir sehen beide „Nur lesen“.

### [Gib jeder Mitgliedschaft eine Rolle](https://pqx.design/de.html#mitgliedschaften)

- Sobald es Konten gibt, plane mehrere Menschen pro Organisation und mehrere Organisationen pro Person ein.
- Die Rolle gehört zur Mitgliedschaft. Ich kann eine Organisation leiten und in einer anderen nur mitlesen.

Dazu passt [Andrew Culver über Teams ab dem ersten Tag](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> **[Eine Person, zwei Mitgliedschaften](https://pqx.design/de.html#before-second)**
>
> **[Vorher](https://pqx.design/de.html#before-second)** Um ins Museum zu wechseln, muss Mira das Atelier verlassen.
>
> **[Nachher](https://pqx.design/de.html#after-second)** Mira ist Inhaberin im Atelier und kann im Museum Bestellungen lesen. Jede Mitgliedschaft hat ihre eigene Rolle.

### [Schütze jeden Beitrag](https://pqx.design/de.html#schuetze-jeden-beitrag)

- Behalte Entwurf und Fokus, wenn jemand anders etwas ändert.
- Führe unabhängige Änderungen zusammen. Bei einem Konflikt behalte beide Fassungen.
- Probiere das mit zwei Personen aus. Eine davon geht kurz offline.

> **[Wir ändern beide die Uhrzeit](https://pqx.design/de.html#before-conflict)**
>
> **[Vorher](https://pqx.design/de.html#before-conflict)** Miras Änderung überschreibt meine. Meine Abholzeit verschwindet.
>
> **[Nachher](https://pqx.design/de.html#after-conflict)** Lass beide Zeiten stehen, bis wir uns für eine entscheiden.

### [Links überleben Umbenennungen](https://pqx.design/de.html#links-ueberleben-umbenennungen)

- Enthält die Adresse eine feste ID, ruf den Eintrag über diese ID auf. Nach einer Umbenennung aktualisiere den Namen in der Adresse.
- Wenn der Name selbst den Eintrag identifiziert, reserviere die alten Namen und leite sie weiter. Mein alter Link darf nie bei jemand anderem landen.

> **[Nach dem Umbenennen das alte Lesezeichen öffnen](https://pqx.design/de.html#before-links)**
>
> **[Vorher](https://pqx.design/de.html#before-links)** Aus „Küste“ wurde „Abendrot“. Mein Lesezeichen führt jetzt ins Leere.
>
> **[Nachher](https://pqx.design/de.html#after-links)** Öffne denselben Druck über die ID 18. Aktualisiere die Adresse auf „abendrot“.

## [Grundlagen](https://pqx.design/de.html#grundlagen)

- Eine wachsende Liste → [Niemand will blättern](https://pqx.design/de.html#niemand-will-blaettern)
- Eine zweite Sprache oder ein zweites Farbschema → [Prüfe Übersetzungen und Kontraste früh](https://pqx.design/de.html#sprachen-und-farbschemata)
- Eine Person in mehreren Organisationen → [Gib jeder Mitgliedschaft eine Rolle](https://pqx.design/de.html#mitgliedschaften)
- Mehrere Personen bearbeiten gleichzeitig einen Entwurf → [Schütze jeden Beitrag](https://pqx.design/de.html#schuetze-jeden-beitrag)

## [Feldnotizen](https://pqx.design/de.html#feldnotizen)

### [Woher diese Ideen kommen](https://pqx.design/de.html#woher-diese-ideen-kommen)

Ich bin Ingenieur und Generalist. Um 2001 habe ich versucht, Netscape und den Internet Explorer 4 dazu zu bringen, jedes Pixel an dieselbe Stelle zu setzen. Wer kennt noch `1px.gif`?

Seit zwanzig Jahren löse ich Probleme in unterschiedlichen Bereichen, schaue zu, wie Menschen meine Software nutzen und probiere es noch einmal.

### [Zum Weiterlesen](https://pqx.design/de.html#zum-weiterlesen)

Ich weiß nicht mehr, wo mir der Begriff Affordanz zuerst begegnet ist. „Affordance Cycle“ ist mein Ausdruck für den Kreislauf, den ich hier beschreibe.

- [Don Norman über Signale](https://jnd.org/signifiers-not-affordances/) unterscheidet die Möglichkeit zu handeln von dem Hinweis, der sie sichtbar macht.
- [Juan Fernando Pacheco über Affordanzen im UX-Design](https://juanfernandopacheco.com/affordances-in-ux-design/) erläutert anhand von Beispielen, wie Hinweise, Rückmeldungen und Einschränkungen zusammenspielen.
