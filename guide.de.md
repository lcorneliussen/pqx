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
