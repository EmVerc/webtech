// js/script.js - oefening 5: arrays

// 5.1 Maak een array deStijl met "Theo van Doesburg", "Piet Mondriaan",
//     "Bart van der Leck", "Gerrit Rietveld" en "Georges Vantongerloo".
//     Toon elk element met for...of.
const deStijl = ["Theo van Doesburg", "Piet Mondriaan", "Bart van der Leck", "Gerrit Rietveld", "Georges Vantongerloo"];
for (let i = 0; i < deStijl.length; i++){
    console.log(deStijl[i]);
}
for (element of deStijl){
    console.log(element);
}

// 5.2 Maak een array kunstenaars met "Pablo Picasso", "Amedeo Modigliani" en
//     "Edouard Manet". Doe daarna, elk in een eigen statement:
//     - voeg vooraan "Claude Monet" toe
//     - haal "Pablo Picasso" weg
//     - haal "Amedeo Modigliani" weg
//     - voeg achteraan "Edgar Degas" toe
//     Toon het resultaat als één string, met een komma en een spatie tussen de namen.
const kunstenaars = ["Pablo Picasso", "Amedeo Modigliani", "Edouard Manet"];
kunstenaars.unshift("Claude Monet");
kunstenaars.splice(1, 1);
kunstenaars.splice(1, 1);
kunstenaars.push("Edgar Degas");
console.log(kunstenaars.join(", "));

// 5.3 Maak een lege array kwadraten. Voeg met een lus de kwadraten van 1 tot en
//     met 20 toe (1, 4, 9, ...). Bereken daarna met een tweede lus de som.
//     Toon: 20 kwadraten, samen ...
const kwadraten = [];
for (let i = 1; i <= 20; i++){
    kwadraten.push(i * i);
}
let som = 0;
for (let i = 0; i < kwadraten.length; i++){
    som += kwadraten[i];
}
console.log(`${kwadraten.length} kwadraten, samen ${som}`)

// 5.4 Een array kan arrays bevatten.
const juichen = [[3, "hoera"], [2, "joehoe"], [4, "hehe"]];
//     Toon elk woord zo vaak als het getal ervoor zegt: 3 keer hoera, 2 keer joehoe,
//     4 keer hehe. Je hebt een lus in een lus nodig. Tip: juichen[1][1] is "joehoe".
for (let i = 0; i < juichen.length; i++){
    const aantal = juichen[i][0];
    const woord = juichen[i][1];
    
    for (let j = 0; j < aantal; j++){
        console.log(woord);
    }
}

// 5.5 Tel en reken over een hele rij.
const scores = [14, 8, 17, 9, 12, 10];
//     Tel hoeveel scores 10 of meer zijn, en bereken het gemiddelde.
//     Toon: 4 van de 6 geslaagd, gemiddelde 11.7
let aantal = 0;
let somScores = 0;
for (score of scores){
    if (score >= 10){
        aantal++;
    }
    somScores += score;
}
const gemiddelde = somScores / scores.length;
console.log(`${aantal} van de ${scores.length} geslaagd, gemiddelde ${gemiddelde.toFixed(1)}`);