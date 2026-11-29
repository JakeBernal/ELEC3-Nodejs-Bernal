// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

const path = require("path");
const operations = require("./operations");
const { formatResult } = require("./formatter");

// Read the operation and two numbers from command-line arguments
const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

// Check if inputs are missing or not numbers
if (!operation || isNaN(num1) || isNaN(num2)) {
  console.log(`Usage: node ${path.basename(__filename)} <operation> <num1> <num2>`);
  console.log("Operations: add, subtract, multiply, divide, average");
  process.exit(1);
}

let result;

// Run the chosen operation
if (operation === "add") {
  result = operations.add(num1, num2);
} else if (operation === "subtract") {
  result = operations.subtract(num1, num2);
} else if (operation === "multiply") {
  result = operations.multiply(num1, num2);
} else if (operation === "divide") {
  result = operations.divide(num1, num2);
  if (result === null) {
    console.log("Error: Cannot divide by zero.");
    process.exit(1);
  }
} else if (operation === "average") {
  result = operations.average(num1, num2);
} else {
  console.log(`Error: Unknown operation "${operation}".`);
  process.exit(1);
}

console.log(`File: ${path.basename(__filename)} | Noel Jake Bernal`);
console.log(formatResult(operation, num1, num2, result));
