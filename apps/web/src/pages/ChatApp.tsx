import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar } from "../components/Avatar";
import { BrandLogo } from "../components/BrandLogo";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import { useChatSocket } from "../hooks/useChatSocket";
import type { ConversationListItem, Message, UserSearchHit } from "../types";

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const sameDay =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  return sameDay
    ? d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
    : d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function listAvatarName(c: ConversationListItem): string {
  if (c.peer?.username) return c.peer.username;
  return c.title || "chat";
}

function senderLabel(m: Message) {
  return m.senderDisplayName?.trim() || m.senderUsername;
}

export function ChatApp() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const { socket, connected } = useChatSocket(token);
  const [conversations, setConversations] = useState<ConversationListItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState<UserSearchHit[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [newError, setNewError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const prevRoomRef = useRef<string | null>(null);

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId]
  );

  const loadConversations = useCallback(async () => {
    if (!token) return;
    setLoadingList(true);
    try {
      const res = await api<{ conversations: ConversationListItem[] }>("/api/conversations", {
        token,
      });
      setConversations(res.conversations);
    } finally {
      setLoadingList(false);
    }
  }, [token]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    if (!socket || !activeId) return;
    const prev = prevRoomRef.current;
    if (prev && prev !== activeId) {
      socket.emit("conversation:leave", prev);
    }
    socket.emit("conversation:join", activeId);
    prevRoomRef.current = activeId;
    return () => {
      socket.emit("conversation:leave", activeId);
    };
  }, [socket, activeId]);

  useEffect(() => {
    if (!socket || !token || !activeId) return;
    const onNew = (msg: Message) => {
      if (msg.conversationId !== activeId) return;
      setMessages((prev) => {
        if (prev.some((m) => m.id === msg.id)) return prev;
        return [...prev, msg];
      });
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? {
                ...c,
                lastMessage: {
                  id: msg.id,
                  body: msg.body,
                  createdAt: msg.createdAt,
                  senderId: msg.senderId,
                  senderUsername: msg.senderUsername,
                  senderDisplayName: msg.senderDisplayName ?? null,
                  senderAvatarUrl: msg.senderAvatarUrl ?? null,
                },
                updatedAt: msg.createdAt,
              }
            : c
        )
      );
    };
    socket.on("message:new", onNew);
    return () => {
      socket.off("message:new", onNew);
    };
  }, [socket, token, activeId]);

  useEffect(() => {
    if (!token || !activeId) {
      setMessages([]);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoadingMessages(true);
      try {
        const res = await api<{ messages: Message[] }>(
          `/api/conversations/${activeId}/messages?limit=50`,
          { token }
        );
        if (!cancelled) setMessages(res.messages);
      } finally {
        if (!cancelled) setLoadingMessages(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, activeId]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeId]);

  useEffect(() => {
    if (!newOpen || searchQ.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    const t = setTimeout(async () => {
      setSearchLoading(true);
      setNewError(null);
      try {
        const res = await api<{ users: UserSearchHit[] }>(
          `/api/users/search?q=${encodeURIComponent(searchQ.trim())}`,
          { token: token! }
        );
        setSearchResults(res.users);
      } catch {
        setSearchResults([]);
      } finally {
        setSearchLoading(false);
      }
    }, 280);
    return () => clearTimeout(t);
  }, [newOpen, searchQ, token]);

  async function startChat(username: string) {
    if (!token) return;
    setNewError(null);
    try {
      const res = await api<{ conversationId: string }>("/api/conversations/direct", {
        method: "POST",
        token,
        body: JSON.stringify({ peerUsername: username }),
      });
      setNewOpen(false);
      setSearchQ("");
      setSearchResults([]);
      await loadConversations();
      setActiveId(res.conversationId);
      setSidebarOpen(false);
    } catch (e) {
      setNewError(e instanceof Error ? e.message : "Could not start chat");
    }
  }

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const body = draft.trim();
    if (!body || !socket || !activeId || sending) return;
    setSending(true);
    socket.emit("message:send", { conversationId: activeId, body }, (err: string | null) => {
      setSending(false);
      if (!err) setDraft("");
    });
  }

  const headerPeerName = active?.peer
    ? active.peer.displayName?.trim() || active.peer.username
    : active
      ? listAvatarName(active)
      : null;

  if (!user) return null;

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-ocean-950/98 text-white motion-safe:animate-page-in">
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-[min(100%,340px)] flex-col border-r border-white/[0.08] bg-ocean-900/95 shadow-panel backdrop-blur-2xl transition-transform duration-300 ease-out md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/[0.08] px-4 pb-5 pt-5">
          <div className="mb-4">
            <BrandLogo compact />
          </div>
          <div className="flex gap-4">
            <Avatar
              username={user.username}
              src={user.avatarUrl}
              size="xl"
              className="shrink-0 ring-offset-ocean-900"
              title={user.displayName?.trim() || user.username}
            />
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-lagoon-400/90">
                Your profile
              </p>
              <p className="truncate font-display text-lg font-semibold text-white">
                {user.displayName?.trim() || user.username}
              </p>
              <p className="truncate text-sm text-mist-300">@{user.username}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    connected
                      ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/25"
                      : "bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/20"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" : "bg-amber-400"}`}
                  />
                  {connected ? "Live" : "Reconnecting…"}
                </span>
                <button
                  type="button"
                  onClick={() => setNewOpen(true)}
                  className="rounded-full bg-gradient-to-r from-wave-500 to-lagoon-500 px-4 py-1.5 font-display text-xs font-semibold text-ocean-950 shadow-glow transition hover:brightness-110"
                >
                  New chat
                </button>
                <Link
                  to="/app/settings"
                  className="rounded-full border border-white/18 px-4 py-1.5 font-display text-xs font-semibold text-mist-200 transition duration-200 hover:border-lagoon-400/35 hover:text-white"
                >
                  Edit profile
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          <p className="mb-2 px-2 font-display text-[11px] font-semibold uppercase tracking-wider text-mist-400">
            Conversations
          </p>
          {loadingList ? (
            <div className="space-y-2 px-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex gap-3 rounded-2xl bg-white/[0.04] p-3"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="h-12 w-12 shrink-0 animate-pulse rounded-full bg-white/10" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
                    <div className="h-3 w-full animate-pulse rounded bg-white/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : conversations.length === 0 ? (
            <p className="px-3 py-10 text-center text-sm leading-relaxed text-mist-300">
              No conversations yet. Tap <strong className="text-lagoon-400">New chat</strong> to find
              someone by username.
            </p>
          ) : (
            <ul className="space-y-1">
              {conversations.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(c.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl px-2 py-2.5 text-left transition duration-200 ${
                      c.id === activeId
                        ? "bg-white/[0.1] ring-1 ring-lagoon-400/35"
                        : "hover:bg-white/[0.06] motion-safe:hover:translate-x-0.5"
                    }`}
                  >
                    <Avatar
                      username={listAvatarName(c)}
                      src={c.peer?.avatarUrl ?? undefined}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block truncate font-display font-semibold text-white">
                        {c.title}
                      </span>
                      {c.lastMessage && (
                        <span className="mt-0.5 block truncate text-sm text-mist-300">
                          <span className="text-mist-200">
                            {c.lastMessage.senderDisplayName?.trim() ||
                              c.lastMessage.senderUsername}
                            :
                          </span>{" "}
                          {c.lastMessage.body}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-white/[0.08] p-3">
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/", { replace: true });
            }}
            className="w-full rounded-xl border border-white/12 py-2.5 text-sm text-mist-200 transition duration-200 hover:border-lagoon-400/30 hover:bg-white/[0.05] hover:text-white"
          >
            Sign out
          </button>
        </footer>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-ocean-950/70 backdrop-blur-sm md:hidden"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-white/[0.08] bg-ocean-950/85 px-3 py-3 backdrop-blur-md md:gap-4 md:px-6">
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2 md:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open conversations"
          >
            <svg className="h-5 w-5 text-lagoon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          {active?.peer ? (
            <Avatar
              username={active.peer.username}
              src={active.peer.avatarUrl ?? undefined}
              size="lg"
              className="hidden sm:flex"
              title={headerPeerName ?? undefined}
            />
          ) : headerPeerName ? (
            <Avatar username={headerPeerName} size="lg" className="hidden sm:flex" />
          ) : (
            <div className="hidden h-14 w-14 shrink-0 rounded-full border border-dashed border-white/15 sm:block" />
          )}
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-lg font-semibold">
              {active ? active.title : "Select a chat"}
            </h2>
            {active?.peer && (
              <p className="text-xs text-mist-400">Direct message · @{active.peer.username}</p>
            )}
            {!active?.peer && active && (
              <p className="text-xs text-mist-400">Conversation</p>
            )}
          </div>
        </header>

        <div className="relative flex flex-1 flex-col overflow-hidden bg-gradient-to-b from-ocean-950/40 via-ocean-900/30 to-ocean-950/90">
          {!activeId ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
              <div className="max-w-md rounded-[1.75rem] border border-white/[0.1] bg-ocean-850/50 px-8 py-12 shadow-panel backdrop-blur-xl">
                <p className="font-display text-2xl font-semibold text-white">Your inbox is ready</p>
                <p className="mt-3 text-mist-200">
                  Pick a conversation from the list or start a new one to see messages here.
                </p>
                <button
                  type="button"
                  onClick={() => setNewOpen(true)}
                  className="mt-8 rounded-full bg-gradient-to-r from-wave-500 to-lagoon-500 px-8 py-3 font-display text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5"
                >
                  Start a chat
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-4 overflow-y-auto px-3 py-5 md:px-8">
                {loadingMessages ? (
                  <div className="flex justify-center py-16 text-mist-400">Loading messages…</div>
                ) : (
                  messages.map((m) => {
                    const mine = m.senderId === user.id;
                    return (
                      <div
                        key={m.id}
                        className={`flex gap-2.5 ${mine ? "flex-row-reverse" : "flex-row"} motion-safe:animate-message-in`}
                      >
                        {!mine && (
                          <Avatar
                            username={m.senderUsername}
                            src={m.senderAvatarUrl ?? undefined}
                            size="sm"
                            className="mt-1 self-end"
                            title={senderLabel(m)}
                          />
                        )}
                        {mine && <div className="w-10 shrink-0 sm:w-0" aria-hidden />}
                        <div
                          className={`max-w-[min(100%,30rem)] rounded-2xl px-4 py-3 ${
                            mine
                              ? "rounded-br-md bg-gradient-to-br from-wave-600 via-wave-500 to-lagoon-500 text-white shadow-glow"
                              : "rounded-bl-md border border-white/[0.12] bg-ocean-850/90 text-mist-200"
                          }`}
                        >
                          {!mine && (
                            <p className="mb-1.5 font-display text-xs font-semibold text-lagoon-400">
                              {senderLabel(m)}
                            </p>
                          )}
                          <p
                            className={`whitespace-pre-wrap text-[15px] leading-relaxed ${mine ? "text-white/95" : "text-mist-100"}`}
                          >
                            {m.body}
                          </p>
                          <p
                            className={`mt-2 text-right text-[10px] uppercase tracking-wider ${
                              mine ? "text-white/60" : "text-mist-500"
                            }`}
                          >
                            {formatTime(m.createdAt)}
                          </p>
                        </div>
                        {mine && (
                          <Avatar
                            username={user.username}
                            src={user.avatarUrl ?? undefined}
                            size="sm"
                            className="mt-1 hidden self-end sm:flex"
                          />
                        )}
                      </div>
                    );
                  })
                )}
                <div ref={listEndRef} />
              </div>

              <form
                onSubmit={sendMessage}
                className="border-t border-white/[0.08] bg-ocean-950/90 p-3 backdrop-blur-md md:p-5"
              >
                <div className="mx-auto flex max-w-4xl gap-3">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a message…"
                    maxLength={4000}
                    className="min-h-[52px] flex-1 rounded-2xl border border-white/[0.12] bg-ocean-900/90 px-5 py-3.5 text-white outline-none ring-lagoon-500/25 transition duration-200 placeholder:text-mist-500 focus:border-lagoon-400/40 focus:ring-2"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim() || sending || !connected}
                    className="rounded-2xl bg-gradient-to-r from-wave-500 to-lagoon-500 px-6 font-display text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:opacity-40"
                  >
                    Send
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>

      {newOpen && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-ocean-950/75 p-4 backdrop-blur-sm motion-safe:animate-fade-in sm:items-center sm:p-6">
          <div
            className="w-full max-w-md rounded-[1.75rem] border border-white/[0.12] bg-ocean-850/95 p-6 shadow-panel backdrop-blur-2xl motion-safe:animate-scale-in"
            role="dialog"
            aria-labelledby="new-chat-title"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 id="new-chat-title" className="font-display text-lg font-semibold text-white">
                New message
              </h3>
              <button
                type="button"
                onClick={() => {
                  setNewOpen(false);
                  setSearchQ("");
                  setNewError(null);
                }}
                className="rounded-full p-2 text-mist-300 transition duration-200 hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="mt-1 text-sm text-mist-300">Search people by username.</p>
            <input
              autoFocus
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Type at least 2 characters…"
              className="mt-4 w-full rounded-xl border border-white/[0.1] bg-ocean-900/90 px-4 py-3 text-white outline-none ring-lagoon-500/25 focus:border-lagoon-400/40 focus:ring-2"
            />
            {newError && <p className="mt-3 text-sm text-red-300">{newError}</p>}
            <ul className="mt-4 max-h-56 space-y-1 overflow-y-auto">
              {searchLoading && (
                <li className="py-4 text-center text-sm text-mist-400">Searching…</li>
              )}
              {!searchLoading &&
                searchResults.map((u) => (
                  <li key={u.id}>
                    <button
                      type="button"
                      onClick={() => startChat(u.username)}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-white/[0.06]"
                    >
                      <Avatar
                        username={u.username}
                        src={u.avatarUrl ?? undefined}
                        size="md"
                        title={u.displayName?.trim() || u.username}
                      />
                      <span className="min-w-0 font-medium text-white">
                        <span className="block truncate">
                          {u.displayName?.trim() || `@${u.username}`}
                        </span>
                        <span className="block truncate text-sm font-normal text-mist-400">
                          @{u.username}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
