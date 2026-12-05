// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N6 - Middleware and API Testing
// Date: December 5, 2026

const http = require("http");
const PORT = 8000;

let students = [
  { id: 1, name: "Noel Jake Bernal", course: "BSIT" },
  { id: 2, name: "Juan Dela Cruz", course: "BSIT" },
  { id: 3, name: "Maria Santos", course: "BSCS" },
];
// Middleware 1: Logs HTTP method, URL, and date/time for every request
function logger(req, res, next) {
  const timestamp = new Date().toLocaleString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
}

server.listen(PORT, () => {
  console.log(`API with middleware running at http://localhost:${PORT}`);
});
