# Labo 10 - reflecties

Naam: Emile Vercammen

## 1. De werkplek

- De melding in de console na `consle.log("oeps");`: Uncaught ReferenceError: consle is not defined at script.js:2:1
- Het soort fout, en de regel: ReferenceError, regel 2

## 2. Waarden en rekenen

- Wat toont de console voor `3.2 * 3`, zonder `toFixed`? Waar komt dat vandaan?
9.600000000000001, computers rekenen binair, en 0.1 is binair een breuk die oneindig doorloopt, zoals 1/3 in het tientallig stelsel.
- Wat geven `"5" + 5` en `"5" * 5`, en waarom verschillen ze?
55 als string, en 25 als getal. JS gaat ervan uit dat je geen string kan vermenigvuldigen, dus tovert het de berekening naar een getal.

## 3. Beslissen

- Eén `break` weg uit de `switch`, met de waarde van die `case`: wat toont de console, en waarom?
Dagen worden samengevoegd en toont 2 dagen. Doordat er geen break is kan men niet stoppen na een case.
- De eerste voorwaarde van 3.1 vervangen door `a = b`: wat gebeurt er als `a` een `const` is, en wat als `a` een `let` is?
Als a een const is, krijg je een foutmelding (TypeError), omdat een constante niet mag veranderen.
Als a een let is, wordt a aangepast naar 5. Omdat 5 in JS als waar (truthy) geldt, voert de if het eerste blok uit en print hij foutief a is groter dan b.

## 4. Lussen

- In welke volgorde staan je voorwaarden in FizzBuzz? Wat toont de console voor 15 als je de volgorde omkeert?
De voorwaarde voor een veelvoud van 3 en 5 moet eerst staan, anders toont 15 "Fizz" in plaats van "FizzBuzz".
- Hoeveel regels toont opdracht 4.1 met `<` in plaats van `<=`?
Met < in plaats van <= toont de opdracht 99 regels in plaats van 100.

## 5. Arrays

- `kunstenaars` is een `const`, en toch werken `push` en `splice`: waarom?
kunstenaars is een const, maar push en splice werken omdat je de inhoud van de array mag aanpassen. Je mag alleen de variabele zelf niet opnieuw toewijzen.
- Wat geeft `deStijl[deStijl.length]`, en welk foutnummer hoort daarbij?
deStijl[deStijl.length] geeft undefined, omdat arrays vanaf index 0 tellen en de laatste geldige index dus length - 1. Dit veroorzaakt geen foutmelding.

## 6. Functies

- Wat toont de console voor `console.log(maakGroet)`, zonder haakjes?
Het toont de functie zelf, omdat je ze niet aanroept met haakjes.
- `return` weg uit `berekenOppervlakte`: wat toont de console, en welk foutnummer is dat?
Zonder return geeft de functie undefined terug. Dit is geen foutmelding.

## 7. De foutenjacht

Vul de tabel in voor je een script herstelt.

| Script | Melding of symptoom | Diagnose                                                    | Foutnummer           |
| ------ | ------------------- | ----------------------------------------------------------- | -------------------- |
| fout-1 |   ReferenceError    | gebruikersNaam is niet gedefinieerd                         | 1, regel 6, kolom 24 |
| fout-2 |    foute werking    | verkeerde wijze optelling                                   |  /                   |
| fout-3 |      foute werking  | undefined na index 2 in array                               |    /                 |
| fout-4 |     foute werking   | altijd true, omdat toegewezen in if                         |  /                   |
| fout-5 |     foute werking   | geen return in functie en is nutteloze lokale variabele     |   /                  |
| fout-6 |     foute werking   | programma blijft spammen met tellerwaarde in de achtergrond |    /                 |

## Thuis: de uitlegger (R10.3, met AI) en B10.1

De twee foutmeldingen die ik liet uitleggen staan in `labo-10/uitleg/`. Hier klopte de uitleg, en hier bleef ze vaag of fout:

1.
2.

Wat doet het script van mijn site?
