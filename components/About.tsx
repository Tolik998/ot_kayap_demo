'use client';

import { useTranslations } from 'next-intl';
import { BadgeCheck, Package, Wallet, Truck } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';

const CARDS: { key: string; Icon: typeof BadgeCheck; accent?: boolean }[] = [
  { key: 'halal', Icon: BadgeCheck, accent: true },
  { key: 'raw', Icon: Package },
  { key: 'price', Icon: Wallet },
  { key: 'delivery', Icon: Truck },
];

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="section bg-concrete">
      <div className="container-x">
        <SharpReveal className="mb-12">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
        </SharpReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ key, Icon, accent }, i) => (
            <SharpReveal key={key} delay={i * 0.06}>
              <div
                className={`group h-full rounded-sm border-2 p-6 transition-all duration-200 hover:-translate-y-1 ${
                  accent
                    ? 'border-fire bg-fire/10'
                    : 'border-bone/10 bg-coal-800 hover:border-fire/50'
                }`}
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-sm ${
                    accent ? 'bg-fire text-coal-950' : 'bg-coal-700 text-fire'
                  }`}
                >
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="font-poster text-xl uppercase leading-tight text-bone">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/55">
                  {t(`cards.${key}.text`)}
                </p>
              </div>
            </SharpReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
