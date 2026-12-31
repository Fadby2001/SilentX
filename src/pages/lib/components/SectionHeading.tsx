import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}

export default function SectionHeading({ eyebrow, title, sub }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-light">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-5 leading-relaxed text-muted">{sub}</p>}
    </Reveal>
  );
}
