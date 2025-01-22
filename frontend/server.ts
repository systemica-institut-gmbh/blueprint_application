import express from "express";
import next from "next";
import path from "path";
import logger, { LoggerStream } from "@blueprint/shared/utils/logger";
import morgan from "morgan";
import {
  globalErrorHandler,
  notFoundHandler,
} from "@blueprint/shared/middleware/error.middleware";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  // Serve static files from the "public" directory
  server.use(express.static(path.join(__dirname, "public")));

  server.use(morgan("combined", { stream: new LoggerStream() }));

  // All other routes handled by Next.js
  server.all("*", (req, res) => {
    return handle(req, res);
  });

  server.use(globalErrorHandler);
  server.use(notFoundHandler);

  server.listen(3000, (err?: Error) => {
    if (err) {
      logger.error("Error starting server:", err);
      process.exit(1);
    }
  });
});
