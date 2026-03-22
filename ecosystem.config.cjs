/**
 * PM2: API + production web (Vite preview with /api + /socket.io proxy to the API).
 *
 * Before first start:
 *   npm run build
 *   cd apps/server && npx prisma migrate deploy   # production DB
 *
 * Start from repo root:
 *   pm2 start ecosystem.config.cjs
 *   pm2 save
 *
 * Open: http://localhost:4173  (or http://YOUR_LAN_IP:4173)
 * API port comes from apps/server/.env (PORT); preview proxies to 127.0.0.1:PORT.
 */
const path = require("path");

const root = __dirname;

module.exports = {
  apps: [
    {
      name: "bluechat-api",
      cwd: path.join(root, "apps/server"),
      script: "dist/index.js",
      interpreter: "node",
      instances: 1,
      autorestart: true,
      max_memory_restart: "400M",
      env: {
        NODE_ENV: "production",
      },
    },
    {
      name: "bluechat-web",
      cwd: path.join(root, "apps/web"),
      script: "npm",
      args: "run start",
      interpreter: "none",
      instances: 1,
      autorestart: true,
      max_memory_restart: "250M",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
