// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // Return null when dividing by zero so index.js can show an error
  if (b === 0) {
    return null;
  }
  return a / b;
}

function average(a, b) {
  return (a + b) / 2;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  average,
};
