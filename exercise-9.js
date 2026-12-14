// Exercise 9
// Calculate Average Marks
// Write a JavaScript program to calculate the average marks of a student.

// Use these marks:
// Mathematics: 85
// Science: 90
// English: 78
// Computer: 95
// History: 82

// Expected output:
// Student Marks
// -------------
// Mathematics: 85
// Science: 90
// English: 78
// Computer: 95
// History: 82
// ----------------
// Total Marks: 430
// Average Marks: 86


let mathematics = 85;
let science= 90;
let english= 78;
let computer= 95;
let history= 82;
let totalMarks= mathematics + science + english + computer + history;
let subjectCount = 5;
let averageMarks = totalMarks / subjectCount;

console.log(`
Student Marks
-------------
Mathematics: ${mathematics}
Science: ${science}
English: ${english}
Computer: ${computer}
History: ${history}
----------------
Total Marks: ${totalMarks}
Average Marks: ${averageMarks}
`);