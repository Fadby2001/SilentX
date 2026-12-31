import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import DiscordIcon from './DiscordIcon';
import Logo from './Logo';
import SetupNotice from './SetupNotice';
import { getConfig, startOAuth, type AuthConfig, type Flow } from '../lib/auth';

export default function AuthCard({ mode }: { mode: Flow }) {
  const isLogin = mode === 'login';
  const [config, setConfig] = useState<AuthConfig | null>(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getConfig().then(setConfig);
  }, []);

  const start = () => {
    if (!config?.configured || !config.clientId) return;
    setStarting(true);
    setError(null);
    try {
      startOAuth(config.clientId, mode);
    } catch {
      setError('Could not start Discord authorization. Please try again.');
      setStarting(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-line bg-panel/80 p-8 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="mt-8 text-center font-display text-2xl font-bold text-white">
          {isLogin ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-muted">
          {isLogin
            ? 'Log in with your Discord account to open your Silent X dashboard.'
            : 'Registration happens entirely through Discord — one click, no passwords, no email.'}
        </p>

        <button
          onClick={start}
          disabled={!config?.configured || starting}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-blurple px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(88,101,242,0.35)] transition hover:bg-[#4752c4] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {starting ? <Loader2 className="h-5 w-5 animate-spin" /> : <DiscordIcon className="h-5 w-5" />}
          {starting
            ? 'Redirecting to Discord…'
            : isLogin
              ? 'Continue with Discord'
              : 'Register with Discord'}
        </button>

        {!isLogin && (
          <p className="mt-4 text-center text-[11px] leading-relaxed text-white/35">
            Registering creates your Silent X account and notifies our team via webhook with your
            Discord ID & username, so your key can be delivered instantly.
          </p>
        )}

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-xs text-red-300">
            {error}
          </div>
        )}

        {config && !config.configured && <SetupNotice />}

        <div className="mt-8 border-t border-white/5 pt-6 text-center text-sm text-white/50">
          {isLogin ? (
            <>
              New to Silent X?{' '}
              <Link to="/register" className="font-semibold text-accent-light hover:underline">
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-accent-light hover:underline">
                Log in
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link to="/" className="text-xs text-white/40 transition hover:text-white/70">
          ← Back to homepage
        </Link>
      </div>
    </div>
  );
}
