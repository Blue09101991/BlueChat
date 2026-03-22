import type { Server as HttpServer } from "http";
import { Server, type Socket } from "socket.io";
import { verifyToken } from "./lib/auth.js";
import { prisma } from "./lib/prisma.js";

function roomForConversation(id: string) {
  return `conv:${id}`;
}

export function attachSocket(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    path: "/socket.io",
    cors: { origin: true, credentials: true },
  });

  io.use((socket, next) => {
    const token =
      (socket.handshake.auth?.token as string | undefined) ||
      (typeof socket.handshake.query.token === "string" ? socket.handshake.query.token : undefined);
    if (!token) {
      next(new Error("Unauthorized"));
      return;
    }
    try {
      const { sub } = verifyToken(token);
      (socket as Socket & { userId?: string }).userId = sub;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket: Socket & { userId?: string }) => {
    const userId = socket.userId!;

    socket.on("conversation:join", async (conversationId: string, cb?: (err?: string) => void) => {
      const member = await prisma.conversationMember.findUnique({
        where: { conversationId_userId: { conversationId, userId } },
      });
      if (!member) {
        cb?.("Forbidden");
        return;
      }
      await socket.join(roomForConversation(conversationId));
      cb?.();
    });

    socket.on("conversation:leave", async (conversationId: string) => {
      await socket.leave(roomForConversation(conversationId));
    });

    socket.on(
      "message:send",
      async (
        payload: { conversationId: string; body: string },
        cb?: (err: string | null, msg?: unknown) => void
      ) => {
        const body = typeof payload?.body === "string" ? payload.body.trim() : "";
        const conversationId = payload?.conversationId;
        if (!conversationId || !body || body.length > 4000) {
          cb?.("Invalid message");
          return;
        }
        const member = await prisma.conversationMember.findUnique({
          where: { conversationId_userId: { conversationId, userId } },
        });
        if (!member) {
          cb?.("Forbidden");
          return;
        }
        const message = await prisma.message.create({
          data: { conversationId, senderId: userId, body },
          include: {
            sender: { select: { id: true, username: true, displayName: true, avatarUrl: true } },
          },
        });
        const out = {
          id: message.id,
          body: message.body,
          createdAt: message.createdAt,
          senderId: message.senderId,
          senderUsername: message.sender.username,
          senderDisplayName: message.sender.displayName,
          senderAvatarUrl: message.sender.avatarUrl,
          conversationId,
        };
        io.to(roomForConversation(conversationId)).emit("message:new", out);
        cb?.(null, out);
      }
    );
  });

  return io;
}
