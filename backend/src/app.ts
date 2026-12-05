import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import path from "node:path";
import { config } from "./config";
import { errorHandler } from "./middleware/error";
import { routes } from "./routes";

export const app = express();
app.use(cors({ origin: config.WEB_ORIGIN, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.get("/healthz", (_req, res) => res.status(200).json({ status: "ok" }));
app.use("/api", routes);

if (config.isProd) {
  const frontendDir = path.resolve(__dirname, "../../../frontend/dist");
  app.use(express.static(frontendDir));
  app.get("*", (req, res, next) => {
    if (req.path === "/api" || req.path.startsWith("/api/") || !req.accepts("html")) return next();
    res.sendFile(path.join(frontendDir, "index.html"), (error) => {
      if (error) next(error);
    });
  });
}

app.use(errorHandler);
