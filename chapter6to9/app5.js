// This is a simple calculator program

// Step 1: Ask the user for the first number
let firstNumber = prompt("Enter the first number:");

// Step 2: Convert the input from text to number
firstNumber = parseFloat(firstNumber);  // parseFloat changes "5" into 5

// Step 3: Ask the user for the second number
let secondNumber = prompt("Enter the second number:");
secondNumber = parseFloat(secondNumber); // convert to number

// Step 4: Ask the user for the operation
let operator = prompt("Enter the operation (+, -, *, /):");

// Step 5: Calculate the result based on the operator
let result;

if (operator === "+") {
    result = firstNumber + secondNumber;
} else if (operator === "-") {
    result = firstNumber - secondNumber;
} else if (operator === "*") {
    result = firstNumber * secondNumber;
} else if (operator === "/") {
    result = firstNumber / secondNumber;
} else {
    alert("Oops! You entered an invalid operator.");
}

// Step 6: Show the result
if (result !== undefined) {
    alert("The result is: " + result);
    document.write("The result of " + firstNumber + " " + operator + " " + secondNumber + " = " + result);
}

// now for the next one
// This program takes a user's name and greets them

// Step 1: Ask the user for their name
let userName = prompt("Please enter your name:");

// Step 2: Create a greeting message
let greetingMessage = "Hello, " + userName + "! Welcome to JavaScript.";

// Step 3: Show the greeting message
alert(greetingMessage);          
document.write(greetingMessage); 





// now for the table one 
// Ask the user for a number
let num = prompt("Enter a number to display its multiplication table:");

// If user doesn't enter a number, default to 5
if (num === "" || num === null) {
    num = 5;
} else {
    num = parseInt(num); // Convert input to number
}

// Display multiplication table
document.write("<h2>Multiplication Table of " + num + "</h2>");
document.write("<ul>");

for (let i = 1; i <= 10; i++) {
    document.write("<li>" + num + " x " + i + " = " + (num * i) + "</li>");
}

document.write("</ul>");





// Step 1: Take 3 subject names from the user
let subject1 = prompt("Enter the name of the first subject:");
let subject2 = prompt("Enter the name of the second subject:");
let subject3 = prompt("Enter the name of the third subject:");

// Step 2: Total marks for each subject
let totalMarksPerSubject = 100;

// Step 3: Take obtained marks for each subject
let marks1 = parseFloat(prompt("Enter obtained marks for " + subject1 + ":"));
let marks2 = parseFloat(prompt("Enter obtained marks for " + subject2 + ":"));
let marks3 = parseFloat(prompt("Enter obtained marks for " + subject3 + ":"));

// Step 4: Calculate total obtained marks and percentage
let totalObtained = marks1 + marks2 + marks3;
let totalMarks = totalMarksPerSubject * 3;
let percentage = (totalObtained / totalMarks) * 100;

// Step 5: Display the result in a table
document.write("<table border='1' cellpadding='5' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks1 + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks2 + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks3 + "</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th></tr>");
document.write("<tr><th colspan='2'>Percentage</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");

