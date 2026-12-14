// Exercise 14
// Time Converter
// A person has worked for 5,400 seconds.
// Write a JavaScript program to convert the total seconds into hours, minutes and remaining seconds.

let workingTime = 5400;
let hours = ((workingTime / 60) / 60);
console.log(hours);
let minutes = (hours % 1) * 60;
console.log(minutes);
let seconds = (minutes % 1) * 60;
console.log(seconds);

console.log(`Total working Time is ${String(Math.floor(hours)).padStart(2, '0')}:${String(Math.floor(minutes)).padStart(2, '0')}:${String (Math.floor(seconds)).padStart(2, '0')}`);


// Math.floor(): Rounds a number down to the nearest integer.
// String.padStart(): Adds characters at the beginning of a string until it reaches the specified length.