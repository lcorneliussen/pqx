# URLs sind Teil der Erfahrung

## Verstehe einen Link schon am Aussehen

Ein Link gibt einen fairen Hinweis auf sein Ziel, bevor ihm jemand folgt. Lesbare Wörter verraten den Gegenstand. Undurchsichtige Parameter verraten nichts. In eine Nachricht eingefügt steht der Link für sich, und das Ziel hält das Versprechen seiner Adresse.

## Eine ID identifiziert. Ein Slug beschreibt.

`/zeichnungen/18-kueste`

Nur die ID ist maßgeblich. Der Slug spiegelt den aktuellen Titel, damit Menschen den Link erkennen. Er darf fehlen, veraltet sein oder auch bei anderen Zeichnungen vorkommen. Am Ziel ändert das nichts.

## Eine Umbenennung ersetzt die Beschreibung, nicht die Identität

Nach der Umbenennung in „Abendrot“ findet die alte Adresse die Zeichnung weiterhin über ihre ID. Sie leitet auf die kanonische Adresse `/zeichnungen/18-abendrot` weiter und behält den Rest der Adresse. Geteilte Links laufen so allmählich auf den aktuellen Namen zu.

Die Weiterleitung folgt erst nach der Zugriffsprüfung. Vorher würde sie den aktuellen Namen verraten und bestätigen, dass die Zeichnung existiert.

Der alte Slug braucht keine Reservierung, weil er nie zum Finden der Zeichnung diente. Er kann einen Link später nicht auf eine andere Zeichnung lenken.

## Wenn der Slug die Adresse ist, ist er die Identität

`/hafen`

Hier ist der Slug der Hauptteil der Adresse. Es gibt keine gesonderte ID. Solche Namen werden oft von ihren Besitzern gewählt und tragen Bedeutung, Ruf und Erinnerung.

Eine Umbenennung ist deshalb ein Umzug und keine neue Beschriftung. Der alte Slug bleibt reserviert und leitet auf den neuen weiter, so wie GitHub ein verschobenes Repository behandelt. Er wird nie neu vergeben, also kann ein alter Link nicht bei fremder Arbeit landen.

## Halte sie kurz und flach

Verschachtele nur, wo die Eltern-Entität die Sammlung bestimmt. Sonst bleibt die Adresse flach im Namensraum des Modells.

Nicht `/artikel/<artikel-typeid>/kommentare/<kommentar-typeid>`, sondern `/artikel/kommentare/<kommentar-typeid>`

Nicht `/kommentare?artikel=<artikel-typeid>`, sondern `/artikel/<artikel-typeid>/kommentare`

Flache Verschachtelung nach Andrew Culver, [My Method for Rails Model Namespacing](https://blog.bullettrain.co/rails-model-namespacing/).
