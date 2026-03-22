/** Deterministic “professional” gradient + initials from a handle (no server avatar yet). */
export function initialsFromUsername(username: string): string {
  const t = username.trim();
  if (!t) return "?";
  const parts = t.replace(/[_-]+/g, " ").split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return t.slice(0, 2).toUpperCase();
}

export function avatarGradient(username: string): { from: string; to: string; ring: string } {
  let h = 216218;
  for (let i = 0; i < username.length; i++) {
    h = Math.imul(31, h) + username.charCodeAt(i);
  }
  const hue = ((h >>> 0) % 320) + 160; /* bias toward teals & blues */
  const h2 = (hue + 38) % 360;
  return {
    from: `hsl(${hue} 72% 42%)`,
    to: `hsl(${h2} 65% 32%)`,
    ring: `hsl(${(hue + 18) % 360} 80% 55%)`,
  };
}
