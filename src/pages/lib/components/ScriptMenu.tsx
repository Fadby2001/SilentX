import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crosshair, Eye, Puzzle } from 'lucide-react';
import { SCRIPT_VERSION } from '../lib/site';

interface Row {
  label: string;
  desc: string;
  on: boolean;
}

const INITIAL_ROWS: Row[] = [
  { label: 'Silent Aim', desc: 'Legit-look smoothing enabled', on: true },
  { label: 'Triggerbot', desc: '18ms human-like delay', on: false },
  { label: 'Hitbox Expander', desc: 'Head 1.6x · Torso 1.4x', on: true },
  { label: 'Visible Check', desc: 'Only engage visible targets', on: true },
  { label: 'Team Check', desc: 'Never target teammates', on: false },
];

const INITIAL_SLIDERS = [
  { label: 'FOV Radius', value: 65, display: '130px' },
  { label: 'Smoothness', value: 35, display: '0.35' },
  { label: 'Hit Chance', value: 100, display: '100%' },
];

const TABS = [
  { label: 'Aimbot', icon: Crosshair },
  { label: 'Visuals', icon: Eye },
  { label: 'Misc', icon: Puzzle },
];

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Toggle option"
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300 ${
        on ? 'bg-accent shadow-[0_0_12px_rgba(47,107,255,0.5)]' : 'bg-white/10'
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all duration-300 ${
          on ? 'left-[18px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}

export default function ScriptMenu() {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [sliders, setSliders] = useState(INITIAL_SLIDERS);
  const [tab, setTab] = useState('Aimbot');

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-20 max-w-3xl [perspective:1400px]"
    >
      <div className="absolute -inset-8 rounded-[2.5rem] bg-accent/15 blur-[70px]" />
      <div className="animate-float relative overflow-hidden rounded-2xl border border-white/10 bg-panel/90 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-display text-xs font-semibold tracking-[0.25em] text-white/60">
            SILENT X — {SCRIPT_VERSION}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            UNDETECTED
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/5 px-5 py-3">
          {TABS.map((t) => (
            <button
              key={t.label}
              onClick={() => setTab(t.label)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                tab === t.label
                  ? 'bg-accent/15 text-accent-light shadow-[inset_0_0_0_1px_rgba(47,107,255,0.3)]'
                  : 'text-white/40 hover:bg-white/5 hover:text-white/70'
              }`}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid gap-0 sm:grid-cols-2">
          {/* Toggles */}
          <div className="divide-y divide-white/5 border-b border-white/5 sm:border-b-0 sm:border-r">
            {rows.map((row, i) => (
              <div key={row.label} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div>
                  <div className="text-sm font-medium text-white/90">{row.label}</div>
                  <div className="text-[11px] text-white/35">{row.desc}</div>
                </div>
                <Toggle
                  on={row.on}
                  onClick={() =>
                    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, on: !r.on } : r)))
                  }
                />
              </div>
            ))}
          </div>

          {/* Sliders */}
          <div className="flex flex-col justify-center gap-6 px-5 py-6">
            {sliders.map((s, i) => (
              <div key={s.label}>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-white/70">{s.label}</span>
                  <span className="rounded-md border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-light">
                    {s.display}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={s.value}
                  onChange={(e) =>
                    setSliders((prev) =>
                      prev.map((sl, j) =>
                        j === i
                          ? {
                              ...sl,
                              value: Number(e.target.value),
                              display:
                                sl.label === 'FOV Radius'
                                  ? `${Math.round(Number(e.target.value) * 2)}px`
                                  : sl.label === 'Smoothness'
                                    ? (Number(e.target.value) / 100).toFixed(2)
                                    : `${e.target.value}%`,
                            }
                          : sl,
                      ),
                    )
                  }
                  className="h-1.5 w-full cursor-pointer rounded-full bg-white/10"
                  style={{
                    background: `linear-gradient(to right, #2f6bff ${s.value}%, rgba(255,255,255,0.1) ${s.value}%)`,
                  }}
                />
              </div>
            ))}
            <div className="rounded-xl border border-white/5 bg-black/30 px-4 py-3 font-mono text-[11px] leading-relaxed text-white/40">
              <span className="text-accent-light">&gt;</span> config.{tab.toLowerCase()}.save(
              <span className="text-[#7ee787]">"auto"</span>)
              <br />
              <span className="text-white/25">// saved to cloud profile</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/5 px-5 py-3 text-[10px] text-white/30">
          <span>
            Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-white/60">X</kbd> to toggle UI
          </span>
          <span className="font-mono">key: ••••-••••-7X2Q</span>
        </div>
      </div>
    </motion.div>
  );
}
