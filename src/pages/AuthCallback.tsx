import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, XCircle } from 'lucide-react';
import Logo from '../components/Logo';
import { consumeState, setUser } from '../lib/auth';

export default function AuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const run = async () => {
      const errParam = params.get('error');
      if (errParam) {
        setError('Discord authorization was cancelled or denied.');
        return;
      }

      const code = params.get('code');
      const flow = consumeState(params.get('state'));
      if (!code || !flow) {
        setError('Invalid or expired authorization state. Please try again.');
        return;
      }

      try {
        const res = await fetch('/api/auth/discord', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            flow,
            redirectUri: `${window.location.origin}/auth/callback`,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Authentication failed. Please try again.');
        }
        setUser(data.user);
        navigate('/dashboard', { replace: true });
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Authentication failed. Please try again.');
      }
    };

    run();
  }, [params, navigate]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-void px-6 font-sans text-white">
      <div className="dot-grid fade-hero absolute inset-0" />
      <div className="absolute left-1/2 top-[-160px] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />
      <div className="relative w-full max-w-sm rounded-3xl border border-line bg-panel/80 p-10 text-center shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex justify-center">
          <Logo />
        </div>
        {error ? (
          <>
            <XCircle className="mx-auto mt-8 h-10 w-10 text-red-400" />
            <h1 className="mt-4 font-display text-xl font-bold">Authentication failed</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">{error}</p>
            <div className="mt-7 flex gap-3">
              <Link
                to="/login"
                className="flex-1 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/5"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="flex-1 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4d7fff]"
              >
                Register
              </Link>
            </div>
          </>
        ) : (
          <>
            <Loader2 className="mx-auto mt-8 h-10 w-10 animate-spin text-accent-light" />
            <h1 className="mt-4 font-display text-xl font-bold">Connecting your Discord…</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Hold tight while we verify your account.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
