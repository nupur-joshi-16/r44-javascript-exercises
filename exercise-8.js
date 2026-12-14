// Exercise 8
// Calculate Simple Interest
// Write a JavaScript program to calculate simple interest.
// Use these values:
// Principal: 10,000
// Rate of Interest: 5%
// Time: 2 years

// Expected output:

// Simple Interest Calculator
// --------------------------
// Principal: 10000
// Rate: 5%
// Time: 2 years
// Simple Interest: 1000
// Total Amount: 11000

let principal = 10000;
let roi = 5;
let time = 2;
let simpleInterest = (principal * roi * time) / 100;
let totalAmount = principal + simpleInterest;

console.log(`
Simple Interest Calculator
--------------------------
Principal: ${principal}
Rate: ${roi}%
Time: ${time} years
Simple Interest: ${simpleInterest}
Total Amount: ${totalAmount}
`);