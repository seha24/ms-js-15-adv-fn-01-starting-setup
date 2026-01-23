function add(num1, num2) {
  return num1 + num2;
}

console.log(add(1, 5));
console.log(add(1, 10));

function addRandom(num1, num2) {
  return num1 + num2 + Math.random();
}

console.log(addRandom(1, 5));
console.log(addRandom(1, 10));

let previousResult = 0;

function addMoreNumbers(num1, num2) {
  const sum = num1 + num2;
  previousResult = sum;
  return sum;
}

console.log(addMoreNumbers(1, 5));

const hobbies = ['Sports', 'Cooking'];

function printHobbies(h) {
  h.push('Coding');
  console.log(h);
}
printHobbies(hobbies);

let multipiler = 1.1;

function createTaxCalculator(tax) {
  function calculateTax(amount) {
    console.log(multipiler);
    return amount * tax * multipiler;
  }

  return calculateTax;
}

// const vatAmount = calculateTax(100, 0.19);
// const incomeTax = calculateTax(100, 0.25);

const calculateVatAmount = createTaxCalculator(0.19);
const calculateIncomeTaxAmount = createTaxCalculator(0.25);

multipiler = 1.2;

console.log(calculateVatAmount(100));
console.log(calculateIncomeTaxAmount(300));

let userName = 'John';

function greetUser() {
  let name = 'Anna';
  console.log('Hi ' + name);
}

let name = 'MAX';

userName = 'Jack';

greetUser();

/*
function powerOf(x, n) {
  let result = 1;

  for (let i = 0; i < n; i++) {
    result *= x;
  }

  return result;
}
*/

/*
function powerOf(x, n) {
  if (n === 1) {
    return x;
  }

  return x * powerOf(x, n - 1);
}
*/

function powerOf(x, n) {
  return n === 1 ? x : x * powerOf(x, n - 1);
}

console.log(powerOf(2, 3));
console.log(powerOf(4, 3));
