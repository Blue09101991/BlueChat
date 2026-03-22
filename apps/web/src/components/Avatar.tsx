import { useState } from "react";
import { avatarGradient, initialsFromUsername } from "../lib/avatarStyle";

const sizeMap = {
  xs: "h-8 w-8 min-h-8 min-w-8 text-[11px] ring-2",
  sm: "h-10 w-10 min-h-10 min-w-10 text-sm ring-2",
  md: "h-12 w-12 min-h-12 min-w-12 text-base ring-[3px]",
  lg: "h-14 w-14 min-h-14 min-w-14 text-lg ring-[3px]",
  xl: "h-[4.5rem] w-[4.5rem] min-h-[4.5rem] min-w-[4.5rem] text-2xl ring-4",
} as const;

type Size = keyof typeof sizeMap;

type AvatarProps = {
  username: string;
  /** Optional profile photo URL or site path (e.g. `/images/photo.webp`) */
  src?: string | null;
  size?: Size;
  className?: string;
  title?: string;
};

export function Avatar({ username, src, size = "md", className = "", title }: AvatarProps) {
  const [imgOk, setImgOk] = useState(Boolean(src));
  const g = avatarGradient(username.toLowerCase());
  const initials = initialsFromUsername(username);
  const ringOffset = size === "xl" ? "ring-offset-4" : "ring-offset-2";

  const base = `${sizeMap[size]} flex shrink-0 items-center justify-center rounded-full font-display font-bold uppercase tracking-tight text-white ring-white/20 ${ringOffset} ring-offset-ocean-950 ${className}`;

  if (src && imgOk) {
    return (
      <span
        className={`${base} overflow-hidden bg-ocean-800 p-0 ring-cyan-400/40`}
        style={{ backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
        title={title ?? username}
      >
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setImgOk(false)}
        />
      </span>
    );
  }

  return (
    <span
      className={base}
      style={{
        backgroundImage: `linear-gradient(145deg, ${g.from}, ${g.to})`,
        boxShadow: `0 0 0 1px ${g.ring}40, 0 14px 32px -10px rgba(2, 6, 23, 0.55)`,
      }}
      title={title ?? username}
      aria-hidden={title ? undefined : true}
    >
      {initials}
    </span>
  );
}
