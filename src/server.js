
import http from "node:http";

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: "healthy",
      project: "Nexora AI",
      version: "1.0.0"
    }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    message: "Welcome to Nexora AI",
    status: "running",
    vision: "Intelligence Beyond Imagination."
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Nexora server running on port ${PORT}`);
});
