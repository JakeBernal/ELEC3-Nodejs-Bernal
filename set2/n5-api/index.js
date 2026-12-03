// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N5 - REST-style API
// Date: December 3, 2026

const http = require("http");
const PORT = 8000;
let students = [
  { id: 1, name: "Noel Jake Bernal", course: "BSIT" },
  { id: 2, name: "Juan Dela Cruz", course: "BSIT" },
  { id: 3, name: "Maria Santos", course: "BSCS" },
];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
const server = http.createServer((req, res) => {
  const parts = req.url.split("/"); // e.g. ["", "api", "students", "1"]
  const id = Number(parts[3]);
 
});