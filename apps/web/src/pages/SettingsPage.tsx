import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar } from "../components/Avatar";
import { useAuth } from "../context/AuthContext";

export function SettingsPage() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!user) return;
    setDisplayName(user.displayName ?? "");
    setBio(user.bio ?? "");
    setAvatarUrl(user.avatarUrl ?? "");
  }, [user]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setSaved(false);
    setPending(true);
    try {
      await updateProfile({ displayName, bio, avatarUrl });
      setSaved(true);
      setTimeout(() => setSaved(false), 2400);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setPending(false);
    }
  }

  if (!user) return null;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-ocean-950/98 text-white motion-safe:animate-page-in">
      <header className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-4 backdrop-blur-md md:px-8">
        <div className="flex items-center gap-3">
          <Link
            to="/app"
            className="rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 font-display text-sm font-medium text-mist-200 transition duration-200 hover:border-lagoon-400/35 hover:text-white"
          >
            ← Back
          </Link>
          <h1 className="font-display text-lg font-semibold md:text-xl">Profile & settings</h1>
        </div>
      </header>

      <div className="mx-auto w-full max-w-xl flex-1 px-4 py-8 md:px-8">
        <div className="rounded-[1.75rem] border border-white/[0.12] bg-ocean-850/65 p-6 shadow-panel backdrop-blur-xl motion-safe:animate-scale-in md:p-8">
          <div className="flex flex-col items-center gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-start">
            <Avatar
              username={user.username}
              src={avatarUrl || user.avatarUrl}
              size="xl"
              className="ring-offset-ocean-850"
            />
            <div className="text-center sm:text-left">
              <p className="font-display text-xl font-semibold text-white">
                {displayName.trim() || user.username}
              </p>
              <p className="text-sm text-mist-300">@{user.username}</p>
              <p className="mt-1 text-xs text-mist-400">{user.email}</p>
              <p className="mt-3 text-xs text-mist-400">
                Username and email can’t be changed here yet. Update your display name and photo
                below.
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-mist-200">
                Display name
              </label>
              <input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={64}
                placeholder="How your name appears in chats"
                className="mt-2 w-full rounded-xl border border-white/[0.12] bg-ocean-900/90 px-4 py-3 text-white outline-none ring-lagoon-500/25 transition duration-200 placeholder:text-mist-500 focus:border-lagoon-400/45 focus:ring-2"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-mist-200">
                Bio
              </label>
              <textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={280}
                rows={3}
                placeholder="A short line about you (optional)"
                className="mt-2 w-full resize-none rounded-xl border border-white/[0.12] bg-ocean-900/90 px-4 py-3 text-white outline-none ring-lagoon-500/25 transition duration-200 placeholder:text-mist-500 focus:border-lagoon-400/45 focus:ring-2"
              />
              <p className="mt-1 text-right text-xs text-mist-400">{bio.length}/280</p>
            </div>

            <div>
              <label htmlFor="avatarUrl" className="block text-sm font-medium text-mist-200">
                Profile photo URL
              </label>
              <input
                id="avatarUrl"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                maxLength={500}
                placeholder="https://… or /images/your-photo.webp"
                className="mt-2 w-full rounded-xl border border-white/[0.12] bg-ocean-900/90 px-4 py-3 text-white outline-none ring-lagoon-500/25 transition duration-200 placeholder:text-mist-500 focus:border-lagoon-400/45 focus:ring-2"
              />
              <p className="mt-2 text-xs leading-relaxed text-mist-300">
                Paste a secure <span className="text-lagoon-400/90">https://</span> image address, or a
                path on this site such as <span className="text-lagoon-400/90">/images/photo.jpg</span>.
                Leave empty to use your initials avatar.
              </p>
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                {error}
              </p>
            )}
            {saved && (
              <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                Profile saved.
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={pending}
                className="rounded-full bg-gradient-to-r from-wave-500 to-lagoon-500 px-8 py-3 font-display text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5 disabled:opacity-50"
              >
                {pending ? "Saving…" : "Save changes"}
              </button>
              <Link
                to="/app"
                className="inline-flex items-center rounded-full border border-white/18 px-8 py-3 font-display text-sm font-semibold text-mist-200 transition duration-200 hover:border-white/28 hover:text-white"
              >
                Cancel
              </Link>
            </div>
          </form>

          <div className="mt-10 border-t border-white/[0.08] pt-8">
            <p className="text-sm font-medium text-mist-200">Session</p>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate("/", { replace: true });
              }}
              className="mt-3 w-full rounded-xl border border-white/12 py-3 text-sm text-mist-200 transition duration-200 hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-200 sm:w-auto sm:px-8"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
