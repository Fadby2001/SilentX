import { Navigate, useNavigate } from 'react-router-dom';
import { KeyRound, LogOut, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import CopyButton from '../components/CopyButton';
import DiscordIcon from '../components/DiscordIcon';
import { clearUser, getSince, getUser } from '../lib/auth';
import { DISCORD_INVITE, LOADSTRING, SCRIPT_VERSION } from '../lib/site';

const PERKS = [
  { icon: ShieldCheck, title: 'Undetected', desc: 'Status: clear — last wave survived 2 days ago' },
  { icon: RefreshCw, title: 'Updated today', desc: `${SCRIPT_VERSION} shipped with new smoothing curves` },
  { icon: Zap, title: 'Instant delivery', desc: 'Your key is live the second you register' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const since = getSince();
  const sinceLabel = since
    ? new Date(since).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'today';

  const logout = () => {
    clearUser();
    navigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-void font-sans text-white">
      <Navbar />
      <div className="dot-grid fade-hero absolute inset-x-0 top-0 h-[640px]" />
      <div className="absolute left-1/2 top-[-180px] h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />

      <main className="relative mx-auto max-w-5xl px-6 pb-24 pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-light">Dashboard</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome back, {user.globalName || user.username}.
        </h1>
        <p className="mt-3 max-w-xl text-muted">
          Your Silent X account is active and linked to Discord. Grab the script below and get
          back to dominating.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-5">
          {/* Profile card */}
          <div className="rounded-2xl border border-line bg-panel/70 p-7 backdrop-blur md:col-span-2">
            <div className="flex items-center gap-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="h-16 w-16 rounded-2xl border border-accent/30 object-cover shadow-[0_0_24px_rgba(47,107,255,0.3)]"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 font-display text-2xl font-bold text-accent-light">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold text-white">
                  {user.globalName || user.username}
                </div>
                <div className="truncate text-sm text-white/45">@{user.username}</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/30 px-4 py-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Discord ID
                  </div>
                  <div className="truncate font-mono text-sm text-white/80">{user.id}</div>
                </div>
                <CopyButton text={user.id} small />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/30 px-4 py-3">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Member since
                  </div>
                  <div className="text-sm text-white/80">{sinceLabel}</div>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                  ACTIVE
                </span>
              </div>
            </div>

            <button
              onClick={logout}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/25 bg-red-500/5 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:border-red-500/40 hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>

          {/* Script access card */}
          <div className="rounded-2xl border border-accent/20 bg-panel/70 p-7 backdrop-blur md:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/15">
                  <KeyRound className="h-5 w-5 text-accent-light" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Your script</h2>
                  <p className="text-xs text-white/40">Licensed to @{user.username}</p>
                </div>
              </div>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold text-accent-light">
                {SCRIPT_VERSION}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/40 px-4 py-3.5">
              <code className="min-w-0 flex-1 truncate font-mono text-xs text-white/70 sm:text-sm">
                {LOADSTRING}
              </code>
              <CopyButton text={LOADSTRING} />
            </div>

            <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
              <li className="flex gap-3">
                <span className="font-display font-bold text-accent-light">1.</span>
                Copy the loadstring above and paste it into your executor.
              </li>
              <li className="flex gap-3">
                <span className="font-display font-bold text-accent-light">2.</span>
                Grab your key from the{' '}
                <a
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent-light hover:underline"
                >
                  #get-key
                </a>{' '}
                channel in Discord — it's delivered instantly to your account.
              </li>
              <li className="flex gap-3">
                <span className="font-display font-bold text-accent-light">3.</span>
                Execute, press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-white/70">X</kbd>, and tune Silent X to your playstyle.
              </li>
            </ol>

            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-blurple px-4 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(88,101,242,0.35)] transition hover:bg-[#4752c4]"
            >
              <DiscordIcon className="h-4.5 w-4.5" />
              Open the Discord server
            </a>
          </div>
        </div>

        {/* Perks */}
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {PERKS.map((p) => (
            <div
              key={p.title}
              className="flex items-start gap-4 rounded-2xl border border-line bg-panel/50 p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10">
                <p.icon className="h-4 w-4 text-accent-light" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">{p.title}</div>
                <div className="mt-1 text-xs leading-relaxed text-white/40">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
