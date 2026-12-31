import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import DiscordIcon from './DiscordIcon';
import { DISCORD_INVITE } from '../lib/site';

export default function Cta() {
  return (
    <section className="px-6 pb-28 sm:pb-32">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-panel px-6 py-16 text-center sm:py-24">
          <div className="dot-grid-dense fade-panel absolute inset-0" />
          <div className="absolute left-1/2 top-[-80px] h-72 w-[520px] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />

          <div className="relative">
            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              READY TO GO{' '}
              <span className="hero-glow bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
                SILENT?
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
              Join 128,000+ players hitting shots they have no business hitting. Free forever —
              set up in under a minute.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(47,107,255,0.4)] transition hover:bg-[#4d7fff] hover:shadow-[0_0_46px_rgba(47,107,255,0.55)] sm:w-auto"
              >
                Create your account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white/90 backdrop-blur transition hover:border-blurple/60 hover:bg-white/[0.06] sm:w-auto"
              >
                <DiscordIcon className="h-4.5 w-4.5 text-blurple" />
                Join the Discord
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
