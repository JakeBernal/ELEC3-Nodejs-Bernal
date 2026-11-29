// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

// Formats the calculation for display (e.g., "12 + 8 = 20")
function formatResult(operation, a, b, result) {
  if (operation === "add") return `${a} + ${b} = ${result}`;
  if (operation === "subtract") return `${a} - ${b} = ${result}`;
  if (operation === "multiply") return `${a} * ${b} = ${result}`;
  if (operation === "divide") return `${a} / ${b} = ${result}`;
  if (operation === "average") return `Average of ${a} and ${b} = ${result}`;
}

module.exports = {
  formatResult,
};
