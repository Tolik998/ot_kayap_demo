'use client';

import { useTranslations } from 'next-intl';
import { Flame } from 'lucide-react';

export default function Marquee() {
  const t = useTranslations();
  const items = t.raw('marquee') as string[];
  const loop = [...items, ...items];

  return (
    <div className="relative border-y-2 border-fire bg-fire py-3">
      <div className="flex w-max animate-marquee items-center gap-6 will-change-transform">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-6">
            <span className="font-poster text-xl uppercase tracking-wide text-coal-950 sm:text-2xl">
              {item}
            </span>
            <Flame className="h-5 w-5 shrink-0 text-coal-950" fill="currentColor" />
          </div>
        ))}
      </div>
    </div>
  );
}
