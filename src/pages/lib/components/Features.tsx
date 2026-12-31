import { Crosshair, Eye, Maximize2, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: Crosshair,
    title: 'Silent Aim',
    desc: 'Every shot connects without your crosshair ever touching the target. Smoothing and hit-chance keep it looking completely legit.',
  },
  {
    icon: Maximize2,
    title: 'Hitbox Expander',
    desc: 'Stretch any hitbox exactly how you want it — per-player, per-team, with priority targets and whitelists.',
  },
  {
    icon: Eye,
    title: 'ESP & Chams',
    desc: 'Boxes, skeletons, names, health, distance and tool ESP through any wall. Every element is fully customizable.',
  },
  {
    icon: Zap,
    title: 'Triggerbot',
    desc: 'Fires the instant an enemy crosses your aim, with human-like delay control so it never looks like a bot.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Total Customization',
    desc: 'FOV circles, keybinds, smoothing curves and per-weapon configs — all inside a clean, blazing-fast UI.',
  },
  {
    icon: ShieldCheck,
    title: 'Undetected',
    desc: 'Rewritten after every patch. Silent X has survived 40+ consecutive detection waves without a single ban.',
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
                dominate
              </span>
            </>
          }
          sub="One script, every advantage. Silent X packs a full suite of combat and visual tools into a single loadstring."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-line bg-panel/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-panel-2 hover:shadow-[0_24px_60px_-24px_rgba(47,107,255,0.35)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 transition-transform duration-300 group-hover:scale-110">
                  <f.icon className="h-5 w-5 text-accent-light" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
