import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../lib/auth.js";

export type AuthedRequest = Request & { userId?: string };

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const { sub } = verifyToken(token);
    req.userId = sub;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}
