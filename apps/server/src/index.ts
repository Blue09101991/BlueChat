import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/auth.js";
import usersRoutes from "./routes/users.js";
import conversationsRoutes from "./routes/conversations.js";
import { requireAuth } from "./middleware/auth.js";
import { attachSocket } from "./socket.js";

const app = express();
const server = http.createServer(app);

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "256kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", requireAuth, usersRoutes);
app.use("/api/conversations", requireAuth, conversationsRoutes);

attachSocket(server);

const port = Number(process.env.PORT) || 3001;

server.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code === "EADDRINUSE") {
    console.error(
      `[bluechat] Port ${port} is already in use. Stop the other process (e.g. npm run dev), change PORT in apps/server/.env, or run: lsof -i :${port}`
    );
  } else {
    console.error("[bluechat] HTTP server error:", err);
  }
  process.exit(1);
});

server.listen(port, () => {
  console.log(`API + WebSocket listening on http://localhost:${port}`);
});
