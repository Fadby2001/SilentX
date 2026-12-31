import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { DISCORD_INVITE } from '../lib/site';
import DiscordIcon from './DiscordIcon';
import ScriptMenu from './ScriptMenu';

const STATS = [
  { value: '128K+', label: 'Active users' },
  { value: '40+', label: 'Waves survived' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9/5', label: 'User rating' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      {/* Background layers */}
      <div className="dot-grid fade-hero absolute inset-0" />
      <div className="absolute left-1/2 top-[-220px] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      <div className="absolute bottom-[-100px] left-1/2 h-[320px] w-[920px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-5xl px-6 text-center"
      >
        <motion.div variants={item}>
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent-light transition hover:border-accent/50 hover:bg-accent/15"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            v4.2 is live — undetected on every major executor
            <ArrowRight className="h-3 w-3" />
          </a>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-8 font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[6.5rem]"
        >
          NEVER MISS.
          <span className="hero-glow block bg-gradient-to-r from-accent-light via-accent to-accent-light bg-clip-text text-transparent">
            NEVER BE SEEN.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          Silent X is the all-in-one script with pixel-perfect silent aim, full ESP and a
          hitbox expander — free forever, keyless-friendly, and rewritten after every patch.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/register"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(47,107,255,0.4)] transition hover:bg-[#4d7fff] hover:shadow-[0_0_46px_rgba(47,107,255,0.55)] sm:w-auto"
          >
            Get Silent X — it's free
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
        </motion.div>

        <motion.div variants={item} className="mt-6 flex items-center justify-center gap-2 text-xs text-white/40">
          <span className="flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-accent-light text-accent-light" />
            ))}
          </span>
          Trusted by 128,000+ players worldwide
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-white/5"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-4">
              <div className="font-display text-3xl font-bold text-white">{s.value}</div>
              <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/35">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        <ScriptMenu />
      </motion.div>
    </section>
  );
}
