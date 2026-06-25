'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Flame, MessageCircle } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';
import { signatureDishes } from '@/lib/menu';
import { formatPrice } from '@/lib/format';
import { whatsappLink } from '@/lib/restaurant';

export default function SignatureSkewers() {
  const t = useTranslations('signature');
  const tc = useTranslations('common');

  return (
    <section id="signature" className="section">
      <div className="container-x">
        <SharpReveal className="mb-10">
          <span className="kicker">
            <Flame className="h-4 w-4" />
            {t('kicker')}
          </span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
        </SharpReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, i) => (
            <SharpReveal key={dish.descKey} delay={i * 0.07}>
              <article className="group relative h-full overflow-hidden rounded-sm border-2 border-bone/10 bg-coal-800 transition-all duration-200 hover:border-fire hover:shadow-hard">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/20 to-transparent" />
                  {dish.premium && (
                    <span className="badge-hit absolute left-3 top-3">
                      <Flame className="h-3 w-3" />
                      {t('premium')}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-poster text-lg uppercase leading-tight text-bone">
                    {dish.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-bone/50">
                    {t(`descriptions.${dish.descKey}`)}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-poster text-2xl text-ember">
                      {formatPrice(dish.price)}
                      <span className="ml-1 font-cond text-sm text-bone/40">{tc('currency')}</span>
                    </span>
                    <a
                      href={whatsappLink(`Здравствуйте! Хочу заказать «${dish.name}».`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t('premium')}: ${dish.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-sm bg-fire/15 text-fire transition-colors hover:bg-fire hover:text-coal-950"
                    >
                      <MessageCircle className="h-4.5 w-4.5" />
                    </a>
                  </div>
                </div>
              </article>
            </SharpReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
