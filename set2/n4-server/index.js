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
  }else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>About</h1><p>Short description of yourself here.</p>");
  }else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Contact</h1><p>Your contact details here.</p>");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404</h1><p>" + `${req.url} Page not found:</p>`);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});