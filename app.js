// Question Nmbr 1

// let age = 20;

// if (age >= 18) {
//   console.log("You are eligible");
// } else {
//   console.log("You are not eligible");
// }

// Question Nmbr 2

// let fullName = "muhammad hasan ashraf";

// 1. Convert name to uppercase
// let upperName = fullName.toUpperCase();
// console.log("Uppercase:", upperName);

// 2. Count total characters (including spaces)
// let totalCharacters = fullName.length;
// console.log("Total Characters:", totalCharacters);

// 3. Check if "hasan" word is available in the name
// let hasHasan = fullName.includes("hasan");
// console.log('Contains "hasan":', hasHasan);

// Question Nmbr 3

// let number = -8;

// if (number === 0) {
//     console.log("Zero");
// } else {
//     // Check Positive or Negative
//     if (number > 0) {
//         console.log("Positive");
//     } else {
//         console.log("Negative");
//     }

//     // Check Even or Odd
//     if (number % 2 === 0) {
//         console.log("Even");
//     } else {
//         console.log("Odd");
//     }
// }

// Question Nmbr 4

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 !== 0) {
//         continue; // Skip odd numbers
//     }
//     console.log(i);
// }

// Question Nmbr 5

// let students = ["Ali", "Ahmed", "Sara", "Usman"];

// 1. Add a new student to the array
// students.push("Bilal");

// 2. Remove the first student from the array
// students.shift();

// 3. Print the total length of the array
// console.log("Total Students:", students.length);

// 4. Print the complete array
// console.log("Updated Array:", students);

// Question Nmbr 6

// function calculateGrade(marks) {
//   if (marks >= 80) {
//     return "A Grade";
//   } else if (marks >= 70) {
//     return "B Grade";
//   } else if (marks >= 60) {
//     return "C Grade";
//   } else if (marks >= 50) {
//     return "D Grade";
//   } else {
//     return "Fail";
//   }
// }


// console.log("Marks 85:", calculateGrade(85)); // A Grade
// console.log("Marks 74:", calculateGrade(74)); // B Grade
// console.log("Marks 62:", calculateGrade(62)); // C Grade
// console.log("Marks 50:", calculateGrade(50)); // D Grade
// console.log("Marks 42:", calculateGrade(42)); // Fail

// Question Nmbr 7

// let numbers = [10, 25, 30, 45, 50, 65, 70];
// let sum = 0;

// console.log("Numbers greater than 30:");

// for (let i = 0; i < numbers.length; i++) {
  
//   if (numbers[i] > 30) {
//     console.log(numbers[i]);
//   }

  
//   sum += numbers[i];
// }

// 3. Calculate the average
// let average = sum / numbers.length;

// console.log("Total Sum:", sum);       // 295
// console.log("Average:", average);     // 42.142857142857146

// Question Nmbr 8

// let text = "javascript";
// let vowelCount = 0;

// for (let i = 0; i < text.length; i++) {
//   let char = text[i];

  // 1. Print each character individually
//   console.log(char);

  // 2. Check if the character is a vowel (a, e, i, o, u)
//   if (
//     char === "a" ||
//     char === "e" ||
//     char === "i" ||
//     char === "o" ||
//     char === "u"
//   ) {
//     vowelCount++;
//   }
// }

// 3. Print total vowels
// console.log("Total Vowels:", vowelCount); // 3 ('a', 'a', 'i')

// Question Nmbr 9

// var numbers = [12, 45, 7, 89, 34, 2, 56];

// var largest = numbers[0];
// var smallest = numbers[0];

// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] > largest) {
//     largest = numbers[i];
//   }
//   if (numbers[i] < smallest) {
//     smallest = numbers[i];
//   }
// }

// console.log("Largest Number:", largest);   // 89
// console.log("Smallest Number:", smallest); // 2

