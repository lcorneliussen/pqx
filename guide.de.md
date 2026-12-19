# pqx

## [Der Affordance Cycle](https://pqx.design/de.html#der-affordance-cycle)

[Intuitives Design versteht man auf Anhieb.](https://pqx.design/de.html#darstellung) [Es weckt Neugier und zeigt, was möglich ist.](https://pqx.design/de.html#moeglichkeiten) [Wer weiß, was eine Handlung bewirkt,](https://pqx.design/de.html#handlung) [kann sich bewusst dafür entscheiden.](https://pqx.design/de.html#auftrag) [Jede Änderung](https://pqx.design/de.html#ereignis) [lässt sich leicht mitverfolgen.](https://pqx.design/de.html#uebergang) [Nutzer sehen das Ergebnis](https://pqx.design/de.html#darstellung) [und entdecken, was sie als Nächstes tun können.](https://pqx.design/de.html#moeglichkeiten)

[Druckauftrag ausprobieren](https://pqx.design/de.html)

### [Darstellung](https://pqx.design/de.html#darstellung)

In meinem Entwurf stehen acht Kunstdrucke zu je 50 €. Zusammen kosten sie 400 €.

### [Möglichkeiten](https://pqx.design/de.html#moeglichkeiten)

Eine Affordanz ist die Möglichkeit, hier und jetzt etwas zu tun. Ich kann die Menge ändern oder den Druck starten.

Ich zeige auf die Zeile oder gehe mit Tab zur 8. Am Handy tippe ich auf die Zeile oder zoome hinein. Über der 8 erscheint ein +, darunter ein −.

### [Handlung](https://pqx.design/de.html#handlung)

Ich drücke dreimal auf +. Die Menge steigt von 8 auf 11, die Summe auf 550 €. Jetzt brauche ich zum Drucken Miras Freigabe. Eine Anfrage hat sie noch nicht bekommen.

### [Auftrag](https://pqx.design/de.html#auftrag)

Sobald ich aufhöre, + zu drücken, schickt die App einen einzigen Auftrag für elf Drucke ab (`ChangeQuantity`). Drei Punkte neben der Zahl zeigen mir, dass die App speichert.

Mit „Freigabe anfragen“ schicke ich Mira die Anfrage. Das ist ein eigener Auftrag.

### [Ereignis](https://pqx.design/de.html#ereignis)

Der Server prüft den Auftrag und nimmt die Änderung an. Er hält seine Entscheidung im Ereignis `QuantityChanged` fest.

### [Übergang](https://pqx.design/de.html#uebergang)

Aus den Punkten wird ein Häkchen. Im Entwurf stehen jetzt elf Drucke für 550 €. Ich kann Mira um Freigabe bitten, die Menge erneut ändern oder die Änderung zurücknehmen.

Damit bin ich wieder bei Schritt eins. Wähle ich „Rückgängig“, läuft der Zyklus erneut. Der Server hält die zweite Änderung fest, von elf Drucken zurück auf acht. Beide Ereignisse bleiben im Verlauf.

## Prinzipien · 1 [Darstellung](https://pqx.design/de.html#prinzipien-darstellung)

- **[Komm direkt zur Sache](https://pqx.design/de.html#direkt-zur-sache)** — Ermögliche es, sofort produktiv loszulegen
- **[Erst lesen, dann bearbeiten](https://pqx.design/de.html#erst-lesen-dann-bearbeiten)** — Mach es so leicht wie möglich, den Inhalt zu verstehen
- **[Bewahre die visuelle Hierarchie](https://pqx.design/de.html#visuelle-hierarchie)** — Lenke die Aufmerksamkeit durch Gewichtung und Struktur
- **[Spiel mit Nähe und Distanz](https://pqx.design/de.html#spiel-mit-naehe-und-distanz)** — Fein abgestimmte Abstände zeigen, was zusammengehört

## Prinzipien · 2 [Möglichkeiten](https://pqx.design/de.html#prinzipien-moeglichkeiten)

- **[Bring Ruhe ins Bild](https://pqx.design/de.html#bring-ruhe-ins-bild)** — Halte den Inhalt gut lesbar und die Elemente an ihrem Platz
- **[Belohne Neugier](https://pqx.design/de.html#belohne-neugier)** — Lass Menschen beim Erkunden etwas entdecken
- **[Zeig nach und nach mehr](https://pqx.design/de.html#zeig-nach-und-nach-mehr)** — Zeig mit wachsendem Interesse weitere Möglichkeiten

## Prinzipien · 3 [Handlung](https://pqx.design/de.html#prinzipien-handlung)

- **[Ermögliche sicheres Ausprobieren](https://pqx.design/de.html#sicheres-ausprobieren)** — Gib Nutzern das Vertrauen, etwas auszuprobieren
- **[Zeig die Folgen](https://pqx.design/de.html#zeig-die-folgen)** — Mach deutlich, was eine Handlung bewirkt und wie weit sie reicht
- **[Erweitere die Interaktion bei Bedarf](https://pqx.design/de.html#bei-bedarf-erweitern)** — Frag nur dann nach mehr, wenn die Situation es erfordert

## Prinzipien · 4 [Auftrag](https://pqx.design/de.html#prinzipien-auftrag)

- **[Benenne die Absicht](https://pqx.design/de.html#benenne-die-absicht)** — Sag genau, was der Nutzer erreichen will
- **[Mach klar, wann es verbindlich wird](https://pqx.design/de.html#mach-klar-wann-es-verbindlich-wird)** — Zeig deutlich, wann es kein Zurück mehr gibt
- **[Hilf bei Fehlern weiter](https://pqx.design/de.html#hilf-bei-fehlern-weiter)** — Behalte das Ziel des Nutzers im Blick und zeig, wie es weitergeht

## Prinzipien · 5 [Ereignis](https://pqx.design/de.html#prinzipien-ereignis)

- **[Halte fest, was passiert ist](https://pqx.design/de.html#halte-fest-was-passiert-ist)** — Beschreibe die Entscheidung in der Sprache der Nutzer
- **[Nutze Event Sourcing, wenn möglich](https://pqx.design/de.html#nutze-event-sourcing-wenn-moeglich)** — Unveränderliche Entscheidungen als maßgeblicher Beleg für jede Änderung

## Prinzipien · 6 [Übergang](https://pqx.design/de.html#prinzipien-uebergang)

- **[So wenig Bewegung wie möglich](https://pqx.design/de.html#so-wenig-bewegung-wie-moeglich)** — Hilf Nutzern, bei Änderungen die Orientierung zu behalten
- **[Fake it until you make it](https://pqx.design/de.html#fake-it-until-you-make-it)** — Zeig beim Auftrag das erwartete Ergebnis und gleiche es beim Übergang mit dem tatsächlichen ab
- **[Zeig, was als Nächstes möglich ist](https://pqx.design/de.html#zeig-was-als-naechstes-moeglich-ist)** — Mach das Ergebnis zur Einladung, erneut zu handeln

---

[Ein paar Worte zu CRUD](https://pqx.design/crud.de.html) · [Teilen & Zusammenarbeit](https://pqx.design/collaboration.de.html) · [URLs sind Teil der Erfahrung](https://pqx.design/url-design.de.html)
