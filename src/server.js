
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Nexora } from "./src/src/nexora.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const nexora = new Nexora();

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(nexora.getStatus()));
  }

  if (req.method === "GET" && req.url === "/") {
    const filePath = path.join(__dirname, "../public/index.html");

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(500);
        return res.end("Nexora website could not be loaded.");
      }

      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    });

    return;
  }

  if (req.method === "POST" && req.url === "/chat") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;

      if (body.length > 20000) {
        res.writeHead(413);
        res.end(JSON.stringify({ error: "Message too large." }));
        req.destroy();
      }
    });

    req.on("end", async () => {
      try {
        const data = JSON.parse(body);
        const reply = await nexora.respond(data.message);

        res.writeHead(200, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({ reply }));
      } catch (error) {
        res.writeHead(400, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
          error: "Unable to process your message."
        }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Nexora running on port ${PORT}`);
});
