// Name: Noel Jake Bernal
// Section: IV-BSIT A
// Activity: N4 - Basic HTTP Server
// Date: December 3, 2026

const http = require("http");
const PORT = 8000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home</h1><p>Noel Jake Bernal - IV-BSIT A</p>");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});