
import http from "node:http";
import { Nexora } from "./nexora.js";

const PORT = process.env.PORT || 3000;
const nexora = new Nexora();

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify(nexora.getStatus()));
    return;
  }

  if (req.method === "POST" && req.url === "/chat") {
    try {
      let body = "";
      
      for await (const chunk of req) {
        body += chunk;

        if (body.length > 20000) {
          res.writeHead(413);
          res.end(JSON.stringify({
            error: "Message is too large."
          }));
          return;
        }
      }

      const data = JSON.parse(body);
      const reply = await nexora.respond(data.message);

      res.writeHead(200);
      res.end(JSON.stringify({ reply }));
    } catch (error) {
      res.writeHead(400);
      res.end(JSON.stringify({
        error: "Unable to process your message."
      }));
    }

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    error: "Route not found."
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Nexora running on port ${PORT}`);
});
