import { Link } from 'react-router-dom';
import Logo from './Logo';
import DiscordIcon from './DiscordIcon';
import { DISCORD_INVITE } from '../lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            The all-in-one silent aim script. Pixel-perfect accuracy, full ESP and zero
            detection — free forever.
          </p>
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/70 transition hover:border-blurple/50 hover:text-white"
          >
            <DiscordIcon className="h-3.5 w-3.5 text-blurple" />
            discord.gg/CYjT23ctJD
          </a>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">Product</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href="/#features" className="text-white/60 transition hover:text-white">
                Features
              </a>
            </li>
            <li>
              <a href="/#how" className="text-white/60 transition hover:text-white">
                How it works
              </a>
            </li>
            <li>
              <a href="/#faq" className="text-white/60 transition hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">Account</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/login" className="text-white/60 transition hover:text-white">
                Log in
              </Link>
            </li>
            <li>
              <Link to="/register" className="text-white/60 transition hover:text-white">
                Register
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-white/60 transition hover:text-white">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/35 sm:flex-row">
          <span>© 2026 Silent X. All rights reserved.</span>
          <span>Not affiliated with Roblox Corporation or Discord Inc.</span>
        </div>
      </div>
    </footer>
  );
}
