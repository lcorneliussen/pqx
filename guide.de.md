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

[1 Darstellung](https://pqx.design/de.html#prinzipien-darstellung) · [2 Möglichkeiten](https://pqx.design/de.html#prinzipien-moeglichkeiten) · [3 Handlung](https://pqx.design/de.html#prinzipien-handlung) · [4 Auftrag](https://pqx.design/de.html#prinzipien-auftrag) · [5 Ereignis](https://pqx.design/de.html#prinzipien-ereignis) · [6 Übergang](https://pqx.design/de.html#prinzipien-uebergang) · [Zusammenarbeit](https://pqx.design/de.html#zusammenarbeit) · [Grundlagen](https://pqx.design/de.html#grundlagen) · [Ein paar Worte zu CRUD](https://pqx.design/de.html#crud)

## [Darstellung](https://pqx.design/de.html#prinzipien-darstellung)

### [Direkt zur Sache](https://pqx.design/de.html#direkt-zur-sache)

Lass die Leute gleich mit dem anfangen, wofür sie gekommen sind. Frag nur nach dem, was sie für den nächsten Schritt brauchen.

> [Ich will zeichnen](https://pqx.design/de.html#before-canvas)
>
> **[Vorher](https://pqx.design/de.html#before-canvas)** Ich muss erst drei Fragen wegklicken, bevor ich einen Strich ziehen kann.
>
> **[Nachher](https://pqx.design/de.html#after-canvas)** Gib mir die Zeichenfläche. Frag nach einem Team, wenn ich jemanden einlade.

### [Kein Bearbeitungsmodus](https://pqx.design/de.html#kein-bearbeitungsmodus)

Zeig den Inhalt so, wie man ihn lesen möchte. Lass mich direkt darin arbeiten.

- Gib dem Inhalt seine natürliche Struktur. Lass leere Felder und Platzhalter weg.
- Biete jede Aktion dort an, wo sie Sinn ergibt. Der Rest bleibt dabei lesbar.

> [Eine Bestellung lesen](https://pqx.design/de.html#before-actions)
>
> **[Vorher](https://pqx.design/de.html#before-actions)** Ich muss mir die Bestellung aus Feldnamen und Werten zusammensuchen.
>
> **[Nachher](https://pqx.design/de.html#after-actions)** Zeig mir zuerst die Bestellung. In der Zeile entdecke ich die Mengenwahl, bei der Summe „Drucken“.

Zeig erst auf das Bild, dann auf die Summe. Am Handy tippst du beides nacheinander an. Mit Tab kommst du von der Menge zu „Drucken“. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Zeig, was zusammengehört](https://pqx.design/de.html#zeig-was-zusammengehoert)

Auf einen Blick soll klar sein, was zusammengehört und was am wichtigsten ist.

- Rück zusammen, was zusammengehört. Lass zwischen Gruppen mehr Platz als innerhalb einer Gruppe.
- Richte Gleichrangiges an derselben Kante aus. Rück Untergeordnetes ein.
- Gib dem Inhalt mehr Raum und Gewicht als den Bedienelementen drumherum.

> [Der Titel gehört zum Rezept](https://pqx.design/de.html#before-align)
>
> **[Vorher](https://pqx.design/de.html#before-align)** „Zitronenkuchen“ steht näher am Namen der App als an den Zutaten. „Drucken“ fällt zuerst auf.
>
> **[Nachher](https://pqx.design/de.html#after-align)** Rück die Überschrift an die Zutaten heran. Gib dem Rezept mehr Platz als der Werkzeugleiste.

## [Möglichkeiten](https://pqx.design/de.html#prinzipien-moeglichkeiten)

### [Erst lesen, dann ausprobieren](https://pqx.design/de.html#erst-lesen-dann-ausprobieren)

Weck die Neugier. Zeig mir, was ich tun kann, sobald ich mich für etwas interessiere.

- Lass den ganzen Bereich reagieren. Niemand sollte nach einem noch unsichtbaren Knopf suchen müssen.
- Reagiere auf Mauszeiger und Tastaturfokus, auf dem Touchscreen auf Antippen und Hineinzoomen.
- Beim Erkunden legt sich niemand fest. Wenn Bedienelemente erscheinen, bleibt alles an seinem Platz.
- Gib auch in der API mit dem aktuellen Stand die möglichen Aktionen zurück. Sag, was jede Aktion erfordert und bewirkt.

> [Die Mengenwahl entdecken](https://pqx.design/de.html#before-reach)
>
> **[Vorher](https://pqx.design/de.html#before-reach)** Zeig auf das Bild oder tipp es an. Nichts passiert. Erst wenn du die 8 triffst, erscheint das +.
>
> **[Nachher](https://pqx.design/de.html#after-reach)** Zeig irgendwo auf die Zeile oder tipp sie an. Das + und das − erscheinen. Die 8 bleibt an ihrem Platz.

[Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Zeig, was gerade gilt](https://pqx.design/de.html#zeig-was-gerade-gilt)

Zeig mir, was jetzt gilt. Lass mich entdecken, wie ich umschalten kann.

- Bei drei Zuständen ist der Unterschied offensichtlich. Mach ihn bei zweien genauso deutlich.
- Ein Schalter zeigt die aktuelle Wahl. Ein Befehl benennt die Aktion.
- Wenn ich genauso leicht zurückschalten kann, reicht ein Klick. Erkläre mir sonst die Folgen, bevor du mich um Bestätigung bittest.

> [Gilt das jetzt oder nach dem nächsten Klick?](https://pqx.design/de.html#before-toggle)
>
> **[Vorher](https://pqx.design/de.html#before-toggle)** Ist es jetzt dunkel oder schalte ich mit „Dunkel“ erst um?
>
> **[Nachher](https://pqx.design/de.html#after-toggle)** Wechsle zwischen Automatisch, Hell und Dunkel. Du siehst immer die aktuelle Wahl. Probier es auch mit nur zwei Möglichkeiten.

## [Handlung](https://pqx.design/de.html#prinzipien-handlung)

### [Einfach losbearbeiten](https://pqx.design/de.html#einfach-losbearbeiten)

Lass mich direkt dort etwas ändern, wo ich es lese. Frag erst dann nach mehr, wenn die Aktion es erfordert.

1. Lass mich direkt in den Text schreiben. Für eine Zahl kann ein Feld mit Einheit sinnvoll sein.
2. Frag direkt daneben nach fehlenden Angaben. Erkläre Fehler dort, wo ich sie beheben kann.
3. Braucht die Aktion mehr Platz, öffne eine Seitenleiste oder einen Dialog. Lass meine Arbeit sichtbar. Nimm eine eigene Seite nur dann, wenn die Aufgabe den ganzen Platz braucht.

> [Erst der Inhalt, dann die Knöpfe](https://pqx.design/de.html#before-edit)
>
> **[Vorher](https://pqx.design/de.html#before-edit)** Das + braucht Platz rechts neben der 10. Wenn es verschwindet, bleibt die Lücke.
>
> **[Nachher](https://pqx.design/de.html#after-edit)** Richte zuerst die 10 rechts an der Summe aus. Setz dann das + über die Zahl und das − darunter. Die Zahl bleibt stehen.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

### [Zeig, wie weit eine Änderung reicht](https://pqx.design/de.html#zeig-wie-weit-eine-aenderung-reicht)

Zeig vor der Bestätigung, worauf sich die Aktion auswirkt.

- Wo es mehrere Möglichkeiten gibt, lass mich den Umfang wählen.
- Zeig, welche Teile gemeinsam gelingen oder scheitern und welche unabhängig davon weiterlaufen können.
- Prüfe beim Eingang des Auftrags die Fakten, auf die es für diese Entscheidung ankommt. Mit [dynamischen Konsistenzgrenzen](https://dcb.events/) kann eine Entscheidung bei Event Sourcing mehrere Objekte betreffen.

> [Ein Termin oder die ganze Serie](https://pqx.design/de.html#before-scope)
>
> **[Vorher](https://pqx.design/de.html#before-scope)** Für den 14. Mai habe ich 11 Uhr gewählt. Ändert „Speichern“ auch die anderen beiden Termine?
>
> **[Nachher](https://pqx.design/de.html#after-scope)** Lass mich zwischen dem 14. Mai und allen drei Terminen wählen. Zeig mir vor dem Bestätigen, welche Uhrzeiten sich ändern.

### [Mach Änderungen rückgängig](https://pqx.design/de.html#mach-aenderungen-rueckgaengig)

Wer weiß, wie es zurückgeht, kann etwas ausprobieren. Was sofort wirkt, muss sich leicht rückgängig machen lassen.

- Zeig vorher, wie ich zurückkomme. Warne mich, bevor ich etwas zerstöre oder unwiderruflich auslöse.
- Unterscheide klar zwischen Abbrechen, Archivieren und Löschen.
- Nimm nur die betreffende Aktion zurück. Erhalte spätere Beiträge.

> [Die Mengenänderung rückgängig machen](https://pqx.design/de.html#before-undo)
>
> **[Vorher](https://pqx.design/de.html#before-undo)** Ich habe versehentlich drei Drucke hinzugefügt. Jetzt muss ich die alte Menge noch wissen und erneut eingeben.
>
> **[Nachher](https://pqx.design/de.html#after-undo)** „Rückgängig“ stellt die acht Drucke wieder her. Der Server hält beide Änderungen fest.

[Ausprobieren](https://pqx.design/de.html#try-undo-2)

## [Auftrag](https://pqx.design/de.html#prinzipien-auftrag)

### [So wenig Bestätigung wie nötig](https://pqx.design/de.html#dezent-bestaetigen)

Wie viel Bestätigung du verlangst, hängt von den Folgen ab.

- Was sich leicht rückgängig machen lässt, kann sofort wirken. Mach das vorher deutlich.
- Enter kann eine Änderung bestätigen. Ein Tipp an eine andere Stelle verschiebt nur den Fokus.
- Brauchst du eine ausdrückliche Entscheidung, benenne die Aktion und ihre Reichweite.

> [Menge speichern und Druck starten](https://pqx.design/de.html#before-commit)
>
> **[Vorher](https://pqx.design/de.html#before-commit)** Ich drücke zweimal +. Muss ich auf „Drucken“ klicken, damit die Menge bleibt?
>
> **[Nachher](https://pqx.design/de.html#after-commit)** Die App speichert die neue Menge nach dem zweiten Klick. Das Häkchen bestätigt sie. „Drucken“ startet den Druckauftrag.

[Ausprobieren](https://pqx.design/de.html#try-quantity-2)

### [Benenne die Aktion](https://pqx.design/de.html#benenne-die-aktion)

Benenne mit einem Verb, was der Benutzer tun will. Hat ein anderes System bereits entschieden, kennzeichne die Meldung mit `Observe`.

## [Ereignis](https://pqx.design/de.html#prinzipien-ereignis)

### [Halte die Entscheidung fest](https://pqx.design/de.html#die-entscheidung-festhalten)

Ein Auftrag drückt eine Absicht aus. Der Server prüft ihn und hält seine Entscheidung in einem Ereignis fest.

### [Sag, was passiert ist](https://pqx.design/de.html#sag-was-passiert-ist)

Benenne Ereignisse direkt. Beschreibe die Entscheidung in der Sprache der Beteiligten.

> [Eine Einladung annehmen](https://pqx.design/de.html#before-decision)
>
> **[Vorher](https://pqx.design/de.html#before-decision)** „RecordAcceptance“ klingt, als hätte jemand schon entschieden.
>
> **[Nachher](https://pqx.design/de.html#after-decision)** Ich gebe den Auftrag „Accept“. Wenn das System zustimmt, hält es „Accepted“ fest.

Die App schickt den Auftrag `ChangeQuantity`. Der Server hält die Entscheidung mit `QuantityChanged` fest. [Ausprobieren](https://pqx.design/de.html#try-quantity-4)

## [Übergang](https://pqx.design/de.html#prinzipien-uebergang)

### [So wenig Bewegung wie möglich](https://pqx.design/de.html#so-wenig-bewegung-wie-moeglich)

Lass alles an seinem Platz, was jemand gerade liest oder ansteuert.

- Ordne zuerst den Inhalt an. Platzier die Bedienelemente so, dass beim Ausblenden keine störenden Lücken bleiben.
- Halte das Layout ruhig, wenn jemand mit der Maus über etwas fährt, den Fokus wechselt oder etwas auswählt.
- Muss sich etwas bewegen, lass mich der Bewegung folgen. Halte den Rest ruhig.

> [Lass den Link an Ort und Stelle](https://pqx.design/de.html#before-quiet)
>
> **[Vorher](https://pqx.design/de.html#before-quiet)** Geh von „Übersicht“ zu „Bestellungen“. Jeder Pfeil schiebt den nächsten Link zur Seite. Verschwindet er, springt der Link zurück.
>
> **[Nachher](https://pqx.design/de.html#after-quiet)** Lass zwischen den Links Platz für den Pfeil. So bleibt jeder Link an seinem Platz.

Die Menge bleibt stehen, wenn + und − erscheinen. [Ausprobieren](https://pqx.design/de.html#try-quantity-1)

### [Fake it until you make it (aber halte, was du versprichst)](https://pqx.design/de.html#fake-it-until-you-make-it-aber-halte-was-du-versprichst)

Zeig das Ergebnis sofort, wenn du es vorhersagen kannst. Mach deutlich, was noch auf Bestätigung wartet.

- Aktualisiere alle betroffenen Werte zusammen. Zeig, dass der Vorgang noch läuft.
- Bestätige den Erfolg erst, wenn das System die Aktion angenommen hat.
- Bei einem Fehler stell den letzten bestätigten Stand wieder her. Erkläre, was passiert ist, und lass mich es erneut versuchen.

> [Zeig die Änderung schon beim Speichern](https://pqx.design/de.html#before-saving)
>
> **[Vorher](https://pqx.design/de.html#before-saving)** Ich drücke +. Neben der Menge erscheint „+1“. Menge und Preis bleiben erst mal beim alten Wert.
>
> **[Nachher](https://pqx.design/de.html#after-saving)** Ändere Menge und Preis sofort zusammen. Zeig das Häkchen erst, wenn der Server das Speichern bestätigt.

Drück auf + und schau, was bei einem Fehler passiert. [Ausprobieren](https://pqx.design/de.html#try-failure-2)

### [Lass mich der Änderung folgen](https://pqx.design/de.html#lass-mich-der-aenderung-folgen)

Lass mich nachvollziehen, wie aus dem bisherigen Stand der neue wird. Das gilt auch, wenn jemand anders handelt.

- Zeig direkt am betroffenen Inhalt, was sich geändert hat und wer gehandelt hat.
- Aktualisiere mit dem Ergebnis auch die möglichen Aktionen.
- Behalte meine Leseposition, meine Eingaben und den Tastaturfokus. Auch ohne Animation muss ich erkennen, was jetzt gilt.

> [Erst drucken, dann abbrechen](https://pqx.design/de.html#before-history)
>
> **[Vorher](https://pqx.design/de.html#before-history)** Neben „PrintJobQueued“ steht plötzlich „Druck abbrechen“.
>
> **[Nachher](https://pqx.design/de.html#after-history)** Gib dem Abbruch eine eigene Zeile. Lass den Druckauftrag stehen, bis der Server den Abbruch bestätigt.

Wähle „Als Mira freigeben“. Du siehst ihre Entscheidung direkt in deiner Bestellung. [Ausprobieren](https://pqx.design/de.html#try-approval-6)

## [Zusammenarbeit](https://pqx.design/de.html#zusammenarbeit)

### [Teilen fängt mit einem Link an](https://pqx.design/de.html#teilen-faengt-mit-einem-link-an)

- Lass mich für jeden Link Rechte prüfen, ändern und entziehen.
- Zeig weitere Einstellungen, sobald ich sie brauche. Auch wenn später eine Organisation dazukommt, bleiben Arbeit und Links erhalten.

> [Mira die Bestellung zeigen](https://pqx.design/de.html#before-share)
>
> **[Vorher](https://pqx.design/de.html#before-share)** Ich brauche erst ein Konto, um Mira die Bestellung zu zeigen.
>
> **[Nachher](https://pqx.design/de.html#after-share)** Gib mir einen Link zum Kopieren. Lass mich die Rechte ändern und den Link später sperren.

### [Zeig mir, was beim Empfänger ankommt](https://pqx.design/de.html#zeig-mir-was-beim-empfaenger-ankommt)

Lass mich vor dem Teilen prüfen, was der Empfänger sehen und tun kann.

- Kennzeichne die Vorschau und verwende die Rechte des Empfängers.
- Wende diese Rechte auch auf verknüpfte Inhalte, Live-Änderungen und Exporte an.

> [Kann Mira hier etwas ändern?](https://pqx.design/de.html#before-recipient)
>
> **[Vorher](https://pqx.design/de.html#before-recipient)** Meine Vorschau zeigt „Bearbeiten“. Mira kann mit demselben Link nur lesen.
>
> **[Nachher](https://pqx.design/de.html#after-recipient)** Kennzeichne meine Vorschau und zeig mir den Link mit Miras Rechten. Wir sehen beide „Nur lesen“.

### [Trenne Benutzer und Mitgliedschaft](https://pqx.design/de.html#mitgliedschaften)

Die Identität gilt organisationsübergreifend. Eine Mitgliedschaft verbindet einen Benutzer mit einer Organisation.

- Alle Angaben zur Person, die der Organisation gehören, liegen in der Mitgliedschaft. Dazu gehört auch die Rolle.
- Plane vom ersten Konto an mehrere Mitglieder pro Organisation und mehrere Mitgliedschaften pro Benutzer ein.

Dazu passt [Andrew Culver über Teams ab dem ersten Tag](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> [Eine Person, zwei Mitgliedschaften](https://pqx.design/de.html#before-second)
>
> **[Vorher](https://pqx.design/de.html#before-second)** Um ins Museum zu wechseln, muss Mira das Atelier verlassen.
>
> **[Nachher](https://pqx.design/de.html#after-second)** Mira ist Inhaberin im Atelier und kann im Museum Bestellungen lesen. Jede Mitgliedschaft hat ihre eigene Rolle.

### [Schütze jeden Beitrag](https://pqx.design/de.html#schuetze-jeden-beitrag)

- Behalte Entwurf und Fokus, wenn jemand anders etwas ändert.
- Führe unabhängige Änderungen zusammen. Bei einem Konflikt behalte beide Fassungen.
- Probiere das mit zwei Personen aus. Eine davon geht kurz offline.

> [Wir ändern beide die Uhrzeit](https://pqx.design/de.html#before-conflict)
>
> **[Vorher](https://pqx.design/de.html#before-conflict)** Miras Änderung überschreibt meine. Meine Abholzeit verschwindet.
>
> **[Nachher](https://pqx.design/de.html#after-conflict)** Lass beide Zeiten stehen, bis wir uns für eine entscheiden.

### [Mach das Ziel im Link erkennbar](https://pqx.design/de.html#erkennbare-links)

Ein lesbarer Name im Link, der Slug, verrät schon vor dem Öffnen, wohin der Link führt.

- Bei einer stabilen ID zählt die ID. Passe den Slug an, wenn sich der Name ändert. Aktualisiere alte Adressen beim Öffnen.
- Bestimmt der Slug selbst das Ziel, reserviere die bisherigen Namen und leite sie auf die aktuelle Adresse weiter.

> [Nach dem Umbenennen das alte Lesezeichen öffnen](https://pqx.design/de.html#before-links)
>
> **[Vorher](https://pqx.design/de.html#before-links)** Aus „Küste“ wurde „Abendrot“. Mein Lesezeichen führt jetzt ins Leere.
>
> **[Nachher](https://pqx.design/de.html#after-links)** Öffne denselben Druck über die ID 18. Aktualisiere die Adresse auf „abendrot“.

## [Grundlagen](https://pqx.design/de.html#grundlagen)

- Eine Person in mehreren Organisationen → [Trenne Benutzer und Mitgliedschaft](https://pqx.design/de.html#mitgliedschaften)
- Mehrere Personen bearbeiten gleichzeitig einen Entwurf → [Schütze jeden Beitrag](https://pqx.design/de.html#schuetze-jeden-beitrag)
- Eine wachsende Liste → [Niemand will blättern](https://pqx.design/de.html#niemand-will-blaettern)

### [Sprachen und Farbschemata](https://pqx.design/de.html#sprachen-und-farbschemata)

Probier früh eine zweite Sprache aus. Plane Platz für längere Texte, Mehrzahl, Datums- und Zahlenformate ein. Behalte beim Sprachwechsel Leseposition und Eingaben bei.

Prüfe von Anfang an die Kontraste im hellen und dunklen Modus, auch für Fokus, Auswahl und Fehler. Merk dir die Auswahl im Browser.

## [Ein paar Worte zu CRUD](https://pqx.design/de.html#crud)

Die Datenbank sagt dir, was du speichern kannst. Was will der Mensch vor dem Bildschirm tun?

Auch wenn ich jedes Feld direkt ändern kann und die App sofort speichert, muss ich selbst herausfinden, welche Felder ich ändern soll. Ein Häkchen kann den aktuellen Wert eindeutig anzeigen und trotzdem offenlassen, ob ich noch speichern muss.

### [Die Navigation ist kein Datenbankeditor](https://pqx.design/de.html#die-navigation-ist-kein-datenbankeditor)

Richte Ansichten und APIs danach aus, was Menschen erledigen wollen.

- Eine Aktion darf mehrere Arten von Daten betreffen. Lass das Ganze im Blick, während jemand an einzelnen Teilen arbeitet.
- Gib einer Sammlung einen eigenen Platz, wenn Menschen mit der Sammlung als Ganzes arbeiten.

> [An einer Folie arbeiten](https://pqx.design/de.html#before-slides)
>
> **[Vorher](https://pqx.design/de.html#before-slides)** Ich muss die Folie verlassen und ihr Textfeld suchen.
>
> **[Nachher](https://pqx.design/de.html#after-slides)** Titel und Bild gehören auf die Folie. Lass mich beides dort bearbeiten.

Ändere die Menge, prüfe den Preis und bitte Mira um Freigabe. Alles in derselben Bestellung. [Ausprobieren](https://pqx.design/de.html#try-approval-2)

### [Niemand will blättern](https://pqx.design/de.html#niemand-will-blaettern)

Lass mich durch die ganze Sammlung scrollen. Lade unterwegs weitere Einträge nach.

- Nutze für lange Listen **virtuelles Scrollen**. Zeig die sichtbaren Einträge und halte ein paar davor und danach bereit.
- Durchsuche, sortiere und filtere die ganze Sammlung. Zeig, wie weit eine Auswahl reicht.
- Wenn ich einen Eintrag öffne und zurückkehre, will ich an derselben Stelle weiterlesen.

> [Nach 25 weiterscrollen](https://pqx.design/de.html#before-paging)
>
> **[Vorher](https://pqx.design/de.html#before-paging)** Die Liste endet bei 25. Für den Vergleich mit 26 muss ich umblättern.
>
> **[Nachher](https://pqx.design/de.html#after-paging)** Ich scrolle von 25 zu 26 und sehe beide Drucke auf einmal.

## [Feldnotizen](https://pqx.design/de.html#feldnotizen)

### [Woher diese Ideen kommen](https://pqx.design/de.html#woher-diese-ideen-kommen)

Ich bin Ingenieur und Generalist. Um 2001 habe ich versucht, Netscape und den Internet Explorer 4 dazu zu bringen, jedes Pixel an dieselbe Stelle zu setzen. Wer kennt noch `1px.gif`?

Seit zwanzig Jahren löse ich Probleme in unterschiedlichen Bereichen, schaue zu, wie Menschen meine Software nutzen und probiere es noch einmal.

### [Zum Weiterlesen](https://pqx.design/de.html#zum-weiterlesen)

Ich weiß nicht mehr, wo mir der Begriff Affordanz zuerst begegnet ist. „Affordance Cycle“ ist mein Ausdruck für den Kreislauf, den ich hier beschreibe.

- [Don Norman über Signale](https://jnd.org/signifiers-not-affordances/) unterscheidet die Möglichkeit zu handeln von dem Hinweis, der sie sichtbar macht.
- [Juan Fernando Pacheco über Affordanzen im UX-Design](https://juanfernandopacheco.com/affordances-in-ux-design/) erläutert anhand von Beispielen, wie Hinweise, Rückmeldungen und Einschränkungen zusammenspielen.
