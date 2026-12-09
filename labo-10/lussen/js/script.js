// js/script.js - oefening 4: lussen

// 4.1 Toon de getallen van 1 tot en met 100, elk op een eigen regel.
for (let i = 1; i <= 100; i++){
    console.log(i);
}

// 4.2 Toon alle veelvouden van 5 tot en met 100: 5, 10, 15, ...
for (let i = 1; i <= 100; i++){
    if (i % 5 === 0){
        console.log(i);
    }
}

// 4.3 De som van alle getallen onder 10 die een veelvoud zijn van 3 of van 5, is 23
//     (3 + 5 + 6 + 9). Bereken dezelfde som voor alle getallen onder 1000.
//     Toon: De som is ...
let totaal = 0;
for (let i = 1; i < 10; i++){
    if (i % 3 === 0 || i % 5 === 0){
        totaal += i;
    }
}
console.log(`De som is ${totaal}`);

totaal = 0;
for (let i = 1; i < 1000; i++){
    if (i % 3 === 0 || i % 5 === 0){
        totaal += i;
    }
}
console.log(`De som is ${totaal}`);

// 4.4 FizzBuzz. Loop van 1 tot en met 100. Een veelvoud van 3 toont "Fizz",
//     een veelvoud van 5 toont "Buzz", een veelvoud van 3 en van 5 toont "FizzBuzz",
//     elk ander getal toont zichzelf.
for (let i = 1; i <= 100; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0){
        console.log("Fizz");
    }
    else if (i % 5 === 0){
        console.log("Buzz");
    }
    else{
        console.log(i);
    }
}

// 4.5 Je hebt 50 euro. Een koffie kost 3.2 euro. Koop koffies zolang je saldo
//     volstaat (while). Toon: ... koffies, nog ... euro over
let saldo = 50;
const prijsKoffie = 3.2;
let aantal = 0;
while (saldo >= prijsKoffie){
    saldo -= prijsKoffie;
    aantal++;
    if (aantal !== 1){
        console.log(`${aantal} koffies, nog ${saldo.toFixed(2)} euro over`);
    }
    else{
        console.log(`${aantal} koffie, nog ${saldo.toFixed(2)} euro over`);
    }
}
