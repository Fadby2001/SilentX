import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import CopyButton from './CopyButton';
import { DISCORD_INVITE, LOADSTRING, SCRIPT_VERSION } from '../lib/site';

const STEPS = [
  {
    n: '01',
    title: 'Join the Discord',
    desc: '30,000+ members, live support and instant key delivery. Every new build always drops here first.',
    action: { label: 'Open Discord', href: DISCORD_INVITE, external: true },
  },
  {
    n: '02',
    title: 'Create your account',
    desc: 'Register with Discord in one click. No email, no password — your Silent X account is your Discord.',
    action: { label: 'Register now', href: '/register', external: false },
  },
  {
    n: '03',
    title: 'Execute & dominate',
    desc: 'Paste the loadstring into any supported executor, press X, and tune Silent X to your playstyle.',
  },
];

const EXECUTORS = ['Wave', 'Solara', 'Delta', 'Codex', 'Fluxus', 'Volcano'];

export default function Steps() {
  return (
    <section id="how" className="scroll-mt-20 border-t border-white/5 py-28 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-light">
              Get started
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Up and running in{' '}
              <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
                60 seconds
              </span>
            </h2>
          </Reveal>

          <div className="mt-12">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative flex gap-6 pb-12 last:pb-0">
                  {i < STEPS.length - 1 && (
                    <div className="absolute left-[22px] top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-accent/40 to-transparent" />
                  )}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 font-display text-sm font-bold text-accent-light">
                    {s.n}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{s.desc}</p>
                    {s.action &&
                      (s.action.external ? (
                        <a
                          href={s.action.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light transition hover:gap-2.5"
                        >
                          {s.action.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <Link
                          to={s.action.href}
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light transition hover:gap-2.5"
                        >
                          {s.action.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="lg:sticky lg:top-28">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-accent/10 blur-[60px]" />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/5 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[11px] text-white/35">your executor</span>
                <CopyButton text={LOADSTRING} />
              </div>
              <div className="overflow-x-auto p-6 font-mono text-sm leading-8">
                <div>
                  <span className="text-white/30">{'-- '}Silent X {SCRIPT_VERSION} — paste & execute</span>
                </div>
                <div className="mt-1">
                  <span className="text-accent-light">loadstring</span>
                  <span className="text-white/80">(game:</span>
                  <span className="text-[#c586f0]">HttpGet</span>
                  <span className="text-white/80">(</span>
                  <span className="text-[#7ee787]">"https://api.silentx.gg/v4/init"</span>
                  <span className="text-white/80">))()</span>
                </div>
                <div className="mt-3 text-white/30">
                  {'-- '}✓ injected in 0.8s — welcome, silent one
                </div>
              </div>
              <div className="border-t border-white/5 px-6 py-4">
                <div className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Supported executors
                </div>
                <div className="flex flex-wrap gap-2">
                  {EXECUTORS.map((e) => (
                    <span
                      key={e}
                      className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent-light"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
