import { Link } from 'react-router-dom';
import { Crosshair } from 'lucide-react';

export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/15 shadow-[0_0_18px_rgba(47,107,255,0.35)] transition-shadow group-hover:shadow-[0_0_26px_rgba(47,107,255,0.55)]">
        <Crosshair className="h-4 w-4 text-accent-light" />
      </span>
      <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
        SILENT<span className="text-accent-light">X</span>
      </span>
    </Link>
  );
}
