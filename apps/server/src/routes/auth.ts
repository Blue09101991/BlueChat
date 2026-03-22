import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { signToken, userPublic } from "../lib/auth.js";
import type { AuthedRequest } from "../middleware/auth.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const registerSchema = z.object({
  email: z.string().email(),
  username: z
    .string()
    .min(2)
    .max(32)
    .regex(/^[a-zA-Z0-9_]+$/, "Letters, numbers, underscore only"),
  password: z.string().min(8).max(128),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { email, username, password } = parsed.data;
  const passwordHash = await bcrypt.hash(password, 12);
  try {
    const user = await prisma.user.create({
      data: { email: email.toLowerCase(), username: username.toLowerCase(), passwordHash },
    });
    const token = signToken(user.id);
    res.status(201).json({ token, user: userPublic(user) });
  } catch (e: unknown) {
    const code = e && typeof e === "object" && "code" in e ? (e as { code: string }).code : "";
    if (code === "P2002") {
      res.status(409).json({ error: "Email or username already taken" });
      return;
    }
    throw e;
  }
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  const token = signToken(user.id);
  res.json({ token, user: userPublic(user) });
});

router.get("/me", requireAuth, async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId! } });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(userPublic(user));
});

const avatarUrlValue = z.union([
  z.literal(""),
  z.string().url(),
  z
    .string()
    .max(500)
    .refine(
      (s) =>
        s.startsWith("/") &&
        !s.includes("..") &&
        !/\s/.test(s) &&
        !s.toLowerCase().startsWith("//"),
      "Avatar must be https URL or a safe path like /images/photo.webp"
    ),
]);

const patchProfileSchema = z.object({
  displayName: z.union([z.string().max(64), z.literal(""), z.null()]).optional(),
  bio: z.union([z.string().max(280), z.literal(""), z.null()]).optional(),
  avatarUrl: z.union([avatarUrlValue, z.null()]).optional(),
});

router.patch("/me", requireAuth, async (req: AuthedRequest, res) => {
  const parsed = patchProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { displayName, bio, avatarUrl } = parsed.data;
  const data: {
    displayName?: string | null;
    bio?: string | null;
    avatarUrl?: string | null;
  } = {};
  if (displayName !== undefined) {
    const t = typeof displayName === "string" ? displayName.trim() : "";
    data.displayName = displayName === null || t === "" ? null : t;
  }
  if (bio !== undefined) {
    const t = typeof bio === "string" ? bio.trim() : "";
    data.bio = bio === null || t === "" ? null : t;
  }
  if (avatarUrl !== undefined) {
    if (avatarUrl === null || avatarUrl === "") {
      data.avatarUrl = null;
    } else {
      data.avatarUrl = typeof avatarUrl === "string" ? avatarUrl.trim() : null;
    }
  }
  if (Object.keys(data).length === 0) {
    const user = await prisma.user.findUnique({ where: { id: req.userId! } });
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json(userPublic(user));
    return;
  }
  try {
    const user = await prisma.user.update({
      where: { id: req.userId! },
      data,
    });
    res.json(userPublic(user));
  } catch {
    res.status(500).json({ error: "Could not update profile" });
  }
});

export default router;
