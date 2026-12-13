// Exercise 3
// Print Numbers and Text
// Write a JavaScript program that prints the following output exactly:

// Student Details
// ---------------
// Name: Nupur
// Age: 30
// Learning: JavaScript
// Experience: Beginner


// Solution 1
console.log("Student Details");
console.log("---------------");
console.log("Name: Nupur\nAge: 30\nLearning: JavaScript\nExperience: Beginner");

// Solution 2
console.log(`Student Details
---------------
Name: Nupur
Age: 30
Learning: JavaScript
Experience: Beginner`);

// Solution 3
let userName = "Nupur";
let age = 30;
let learning = "JavaScript";
let experiance = "Beginner";

console.log(`Student Details
---------------
Name: ${userName}
Age: ${age}
Learning: ${learning}
Experience: ${experiance}`);