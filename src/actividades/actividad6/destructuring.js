const person = {
    firstName: 'Rob',
    lastName: 'Riv',
    age: 23
}

let { firstName, lastName, country = "México" } = person;

console.log({ firstName }, lastName, 'País:', country);

let { lastName: myLastName } = person;
console.log(myLastName);

console.log('----- Destructuring de cadenas de texto -----');
let text = 'Esta es una cadena de texto';
let [s1, s2, s3, s4] = text;
console.log(s1, s2, s3, s4);
console.log([s1, s2, s3, s4]);

// Crear un arreglo
const fruts = ["Banana", "Orange", "Apple", "Mango", "Watermelon"];

let [frut1, frut2,,,frut5] = fruts;
console.log(frut5);

// Crear un array nuevo
const numbers = [10, 20, 30, 40, 50, 60, 70, 80];

// Destructuring
const [a, b, ...rest] = numbers;
console.log(...rest);

// Acceder a varias variables de entorno
const { PORT=3000, HOST="localhost" } = process.env;

console.log(`Server running at http://${HOST}:${PORT}`);