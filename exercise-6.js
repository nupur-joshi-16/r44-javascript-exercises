// Exercise 6
// Write a JavaScript program that converts a temperature from Celsius to Fahrenheit.
// Use the following value:
// - Celsius: 35
// Expected output:

// Temperature Converter
// ---------------------
// Celsius: 35°C
// Fahrenheit: 95°F

// The formula to convert Celsius (°C) to Fahrenheit (°F) is:
// °F = (°C × 9/5) + 32 or °F = (°C × 1.8) + 32

const celsius = 35;
const fahrenheit = (celsius * 9/5) + 32;

console.log("Temperature Converter");
console.log("---------------------");
console.log(`Celsius: ${celsius}°C
Fahrenheit: ${fahrenheit}°F`);