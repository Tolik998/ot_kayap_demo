'use client';

import { useTranslations } from 'next-intl';
import { ListChecks, MessageCircle, PackageCheck } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';
import { WHATSAPP_DEFAULT } from '@/lib/restaurant';

const STEPS = [
  { key: 'one', Icon: ListChecks },
  { key: 'two', Icon: MessageCircle },
  { key: 'three', Icon: PackageCheck },
] as const;

export default function HowToOrder() {
  const t = useTranslations('how');

  return (
    <section id="how" className="section bg-fire-dark slash-top slash-bottom -my-6 py-28">
      <div className="container-x">
        <SharpReveal className="mb-12 text-center">
          <span className="font-cond text-sm font-bold uppercase tracking-[0.25em] text-coal-950/70">
            {t('kicker')}
          </span>
          <h2 className="font-poster text-4xl uppercase text-coal-950 sm:text-6xl">
            {t('title')}
          </h2>
        </SharpReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map(({ key, Icon }, i) => (
            <SharpReveal key={key} delay={i * 0.1}>
              <div className="relative h-full rounded-sm border-2 border-coal-950/20 bg-coal-950 p-7">
                <span className="absolute right-4 top-3 font-poster text-6xl text-fire/20">
                  {i + 1}
                </span>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-sm bg-fire text-coal-950">
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="font-poster text-2xl uppercase leading-tight text-bone">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">
                  {t(`steps.${key}.text`)}
                </p>
              </div>
            </SharpReveal>
          ))}
        </div>

        <SharpReveal className="mt-10 text-center" delay={0.2}>
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-coal-950 px-8 py-4 font-cond text-base font-bold uppercase tracking-[0.12em] text-bone transition-transform hover:scale-105 active:scale-95"
          >
            <MessageCircle className="h-5 w-5 text-fire" />
            {t('cta')}
          </a>
        </SharpReveal>
      </div>
    </section>
  );
}
