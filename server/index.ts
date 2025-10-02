import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

let serverPromise: Promise<any>;

if (process.env.NODE_ENV === 'development') {
    serverPromise = (async () => {
        const server = await registerRoutes(app);
        await setupVite(app, server);
        const port = parseInt(process.env.PORT || '5000', 10);
        server.listen({ port, host: '0.0.0.0', reusePort: true }, () => {
            log(`serving on port ${port}`);
        });
        return app;
    })();
} else {
    serverPromise = (async () => {
        await registerRoutes(app);
        serveStatic(app);
        return app;
    })();
}

export default await serverPromise;
