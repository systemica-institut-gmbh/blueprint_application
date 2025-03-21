// blueprint_application/server.ts
import express from "express";
import next from "next";
import path from "path";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  // Serve static files from the "public" directory
  server.use(express.static(path.join(__dirname, "public")));

  // Serve static files from blueprint
  server.use(express.static(path.join(__dirname, "blueprint/frontend/public")));

  // All other routes handled by Next.js
  server.all("*", (req, res) => {
    return handle(req, res);
  });

  server.listen(3000, (err?: Error) => {
    if (err) {
      console.error("Error starting server:", err);
      process.exit(1);
    }
    console.log("> Ready on http://localhost:3000");
  });
});
