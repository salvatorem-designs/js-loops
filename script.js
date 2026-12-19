// Selfwork 1

// let num = 2;

// for (let i = 1; i <= 10; i++) {
//     console.log(num * i);
// };

// Selfwork 2

// let sum = 0;
// let oddNumbersCounter = 0;

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     } else {
//         sum += i;
//         oddNumbersCounter++;
//     };
//     // else if (i % 2 != 0) { // condition check
//     //     sum += i;
//     //     oddNumbersCounter++;
//     // };
// };

// let oddNumbersAverage = sum / oddNumbersCounter;
// console.log(oddNumbersAverage);


// Selfwork 3
let userInput;

do {
    userInput = Number(prompt("Type a number to choose a drink: 1 - Water, 2 - Coca Cola, 3 - Orange Juice"));

    switch (userInput) {
        case 1:
            console.log("E' stata selezionata l'acqua");
            break;

        case 2:
            console.log("E' stata selezionata la coca cola");
            break;

        case 3:
            console.log("E' stata selezionata l'aranciata");
            break;

        default:
            console.log("La scelta inserita non è valida, riprova");
    }
} while (userInput < 1 || userInput > 3);