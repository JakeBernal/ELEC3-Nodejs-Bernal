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

// Middleware 2: Sets Content-Type: application/json for all API responses
function jsonMiddleware(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
}


// Helper to send JSON without repeating the Content-Type header
function sendJSON(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

function handleRoutes(req, res) {
  const parts = req.url.split("/");
  const id = Number(parts[3]);
  // GET /api/students
  if (req.url === "/api/students" && req.method === "GET") {
    return sendJSON(res, 200, students);
  }
  // GET /api/students/:id
  if (req.url.startsWith("/api/students/") && req.method === "GET") {
    const student = students.find((s) => s.id === id);
    if (!student) return sendJSON(res, 404, { message: "Student not found" });
    return sendJSON(res, 200, student);
  }
  // POST /api/students
  if (req.url === "/api/students" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const { name, course } = JSON.parse(body);
      const newStudent = { id: students.length + 1, name, course };
      students.push(newStudent);
      sendJSON(res, 201, newStudent);
    });
    return;
  }
  // PUT /api/students/:id
  if (req.url.startsWith("/api/students/") && req.method === "PUT") {
    const student = students.find((s) => s.id === id);
    if (!student) return sendJSON(res, 404, { message: "Student not found" });
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const { name, course } = JSON.parse(body);
      if (name) student.name = name;
      if (course) student.course = course;
      sendJSON(res, 200, student);
    });
    return;
  }
  // DELETE /api/students/:id
  if (req.url.startsWith("/api/students/") && req.method === "DELETE") {
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) return sendJSON(res, 404, { message: "Student not found" });
    const deleted = students.splice(index, 1)[0];
    return sendJSON(res, 200, { message: "Student deleted", student: deleted });
  }
  sendJSON(res, 404, { message: "Route not found" });
}
const server = http.createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      handleRoutes(req, res);
    });
  });
});

server.listen(PORT, () => {
  console.log(`API with middleware running at http://localhost:${PORT}`);
});
