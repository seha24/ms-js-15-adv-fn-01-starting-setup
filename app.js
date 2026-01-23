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
