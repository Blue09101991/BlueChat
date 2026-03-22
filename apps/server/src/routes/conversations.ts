import { Router } from "express";
import { z } from "zod";
import { ConversationType } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import type { AuthedRequest } from "../middleware/auth.js";

const router = Router();

async function ensureMember(conversationId: string, userId: string) {
  return prisma.conversationMember.findUnique({
    where: {
      conversationId_userId: { conversationId, userId },
    },
  });
}

router.get("/", async (req: AuthedRequest, res) => {
  const userId = req.userId!;
  const memberships = await prisma.conversationMember.findMany({
    where: { userId },
    include: {
      conversation: {
        include: {
          members: {
            include: { user: { select: { id: true, username: true, displayName: true, avatarUrl: true } } },
          },
          messages: {
            orderBy: { createdAt: "desc" },
            take: 1,
            include: {
              sender: { select: { id: true, username: true, displayName: true, avatarUrl: true } },
            },
          },
        },
      },
    },
    orderBy: { joinedAt: "desc" },
  });

  type Row = (typeof memberships)[number];
  const items = memberships.map((m: Row) => {
    const c = m.conversation;
    const last = c.messages[0];
    const peer =
      c.type === ConversationType.DIRECT
        ? c.members
            .map((x: Row["conversation"]["members"][number]) => x.user)
            .find((u: Row["conversation"]["members"][number]["user"]) => u.id !== userId)
        : null;
    const peerTitle =
      peer?.displayName?.trim() || peer?.username;
    const title =
      c.type === ConversationType.GROUP
        ? c.name ?? "Group"
        : peerTitle ?? "Chat";
    return {
      id: c.id,
      type: c.type,
      title,
      peer: peer
        ? {
            id: peer.id,
            username: peer.username,
            displayName: peer.displayName,
            avatarUrl: peer.avatarUrl,
          }
        : null,
      lastMessage: last
        ? {
            id: last.id,
            body: last.body,
            createdAt: last.createdAt,
            senderId: last.senderId,
            senderUsername: last.sender.username,
            senderDisplayName: last.sender.displayName,
            senderAvatarUrl: last.sender.avatarUrl,
          }
        : null,
      updatedAt: last?.createdAt ?? c.createdAt,
    };
  });

  items.sort((a: (typeof items)[number], b: (typeof items)[number]) => b.updatedAt.getTime() - a.updatedAt.getTime());
  res.json({ conversations: items });
});

const directSchema = z.object({
  peerUsername: z.string().min(1).max(32),
});

router.post("/direct", async (req: AuthedRequest, res) => {
  const parsed = directSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const me = req.userId!;
  const peer = await prisma.user.findUnique({
    where: { username: parsed.data.peerUsername.toLowerCase() },
  });
  if (!peer || peer.id === me) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const existing = await prisma.conversation.findFirst({
    where: {
      type: ConversationType.DIRECT,
      AND: [
        { members: { some: { userId: me } } },
        { members: { some: { userId: peer.id } } },
      ],
    },
  });

  let convId = existing?.id;
  if (!convId) {
    const conv = await prisma.conversation.create({
      data: {
        type: ConversationType.DIRECT,
        members: {
          create: [{ userId: me }, { userId: peer.id }],
        },
      },
    });
    convId = conv.id;
  }

  res.status(existing ? 200 : 201).json({
    conversationId: convId,
    peer: {
      id: peer.id,
      username: peer.username,
      displayName: peer.displayName,
      avatarUrl: peer.avatarUrl,
    },
  });
});

router.get("/:id/messages", async (req: AuthedRequest, res) => {
  const raw = req.params.id;
  const conversationId = typeof raw === "string" ? raw : raw?.[0];
  if (!conversationId) {
    res.status(400).json({ error: "Invalid conversation id" });
    return;
  }
  const member = await ensureMember(conversationId, req.userId!);
  if (!member) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const before = typeof req.query.before === "string" ? req.query.before : undefined;
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30));

  const messages = await prisma.message.findMany({
    where: {
      conversationId,
      ...(before ? { id: { lt: before } } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      sender: { select: { id: true, username: true, displayName: true, avatarUrl: true } },
    },
  });

  res.json({
    messages: messages.reverse().map((m: (typeof messages)[number]) => ({
      id: m.id,
      body: m.body,
      createdAt: m.createdAt,
      senderId: m.senderId,
      senderUsername: m.sender.username,
      senderDisplayName: m.sender.displayName,
      senderAvatarUrl: m.sender.avatarUrl,
    })),
  });
});

export default router;
