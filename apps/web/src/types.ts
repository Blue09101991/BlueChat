export type User = {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
};

export type PeerPreview = {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
};

export type ConversationListItem = {
  id: string;
  type: "DIRECT" | "GROUP";
  title: string;
  peer: PeerPreview | null;
  lastMessage: {
    id: string;
    body: string;
    createdAt: string;
    senderId: string;
    senderUsername: string;
    senderDisplayName: string | null;
    senderAvatarUrl: string | null;
  } | null;
  updatedAt: string;
};

export type Message = {
  id: string;
  body: string;
  createdAt: string;
  senderId: string;
  senderUsername: string;
  senderDisplayName?: string | null;
  senderAvatarUrl?: string | null;
  conversationId?: string;
};

export type UserSearchHit = PeerPreview;
