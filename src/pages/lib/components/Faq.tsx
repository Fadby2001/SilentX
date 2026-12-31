import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const FAQS = [
  {
    q: 'Is Silent X really free?',
    a: 'Yes — the full script is free forever. An optional Premium tier skips the key system and unlocks priority support, but nothing gameplay-related is ever paywalled.',
  },
  {
    q: 'Which executors are supported?',
    a: 'Wave, Solara, Delta, Codex, Fluxus, Volcano and any executor with 90%+ sUNC. Mobile executors are fully supported too — the UI adapts automatically.',
  },
  {
    q: 'Will I get banned?',
    a: 'Silent X is rewritten after every patch and has survived 40+ consecutive detection waves with zero reported bans. That said, no script is 100% risk-free — use an alt account if you want to be extra careful.',
  },
  {
    q: 'How do I get the script?',
    a: 'Join the Discord server, grab your key from the key channel, register your account here with Discord, then paste the loadstring into your executor. The whole setup takes about 60 seconds.',
  },
  {
    q: 'What games are supported?',
    a: 'Rivals, Da Hood, Arsenal, Phantom Forces, Combat Warriors, Blade Ball, Murder Mystery 2, The Streets and 50+ more — plus a universal fallback module that works in virtually any shooter.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/5 py-28 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          sub="Everything you need to know before going silent."
        />

        <Reveal className="mt-14">
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel/50">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white/[0.02]"
                >
                  <span className="font-medium text-white">{f.q}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-accent-light transition-transform duration-300 ${
                      open === i ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
