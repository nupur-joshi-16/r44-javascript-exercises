// Exercise 7
// Swap Two Variables
// Initial values:
// a = 10
// b = 20
// Expected output:

// Before Swapping
// ---------------
// a: 10
// b: 20

// After Swapping
// --------------
// a: 20
// b: 10


let a = 10;
let b = 20;

console.log(" ");
console.log("Before Swapping");
console.log("---------------");
console.log(`a: ${a}\nb: ${b}`);

let c = a;
a = b;
b = c;

console.log(" ");
console.log("After Swapping");
console.log("---------------");
console.log(`a: ${a}\nb: ${b}`);