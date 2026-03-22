import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Dev proxy must match `PORT` in `apps/server/.env` (default 3001). */
export default defineConfig(({ mode }) => {
  const serverEnvDir = path.resolve(__dirname, "../server");
  const env = loadEnv(mode, serverEnvDir, "");
  const port = env.PORT || process.env.PORT || "3001";
  const target = `http://127.0.0.1:${port}`;

  const repoPublic = path.resolve(__dirname, "../../public");

  /** Same-origin API + Socket.IO in dev (`vite`) and production preview (`vite preview` / PM2). */
  const apiProxy = {
    "/api": { target, changeOrigin: true },
    "/socket.io": {
      target,
      ws: true,
      changeOrigin: true,
    },
  };

  return {
    publicDir: repoPublic,
    plugins: [react()],
    server: {
      port: 5173,
      /** Allow other devices on your LAN to open http://YOUR_LAN_IP:5173 */
      host: true,
      proxy: apiProxy,
    },
    preview: {
      port: 4173,
      host: true,
      proxy: apiProxy,
    },
  };
});
