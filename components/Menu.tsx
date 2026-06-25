'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Info, MessageCircle } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';
import { menu, type MenuItem } from '@/lib/menu';
import { formatPrice } from '@/lib/format';
import { whatsappLink } from '@/lib/restaurant';

function Row({ item }: { item: MenuItem }) {
  const t = useTranslations('menu');
  return (
    <div className="price-row group">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h4 className="font-cond text-base font-semibold leading-tight text-bone">
            {item.name}
          </h4>
          {item.premium && (
            <span className="badge-hit">
              <Flame className="h-3 w-3" />
              {t('premium')}
            </span>
          )}
          {item.note && (
            <span className="label-tag text-fire/70">{item.note}</span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="font-poster text-lg text-ember">
          {formatPrice(item.price)} <span className="font-cond text-xs text-bone/40">{t('currency')}</span>
        </span>
        <a
          href={whatsappLink(`Здравствуйте! Хочу заказать «${item.name}».`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('order')}: ${item.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-sm bg-coal-700 text-fire opacity-0 transition-all hover:bg-fire hover:text-coal-950 group-hover:opacity-100"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function Menu() {
  const t = useTranslations('menu');
  const [active, setActive] = useState(menu[0].id);
  const category = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="section bg-concrete">
      <div className="container-x">
        <SharpReveal className="mb-6">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
        </SharpReveal>

        {/* Demo-menu notice */}
        <SharpReveal className="mb-8">
          <div className="flex items-start gap-3 rounded-sm border-2 border-dashed border-ember/50 bg-ember/10 px-4 py-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-ember" />
            <p className="text-sm text-bone/80">
              <span className="badge-hit mr-2 align-middle">{t('demoBadge')}</span>
              {t('demoNote')}
            </p>
          </div>
        </SharpReveal>

        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 lg:flex-wrap lg:justify-center">
          {menu.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`tab-pill ${
                  isActive
                    ? 'border-fire bg-fire text-coal-950'
                    : 'border-bone/15 text-bone/55 hover:border-fire/50 hover:text-bone'
                }`}
              >
                {t(`categories.${cat.labelKey}`)}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid gap-x-10 lg:grid-cols-[1.4fr_1fr] lg:items-start"
          >
            <div className="order-2 rounded-sm border border-bone/10 bg-coal-800 p-5 sm:p-7 lg:order-1">
              {category.items.map((item) => (
                <Row key={item.name} item={item} />
              ))}
            </div>

            <div className="order-1 mb-5 lg:order-2 lg:sticky lg:top-28 lg:mb-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-fire/30">
                <Image
                  src={category.image}
                  alt={t(`categories.${category.labelKey}`)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coal-950/90 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <span className="font-poster text-3xl uppercase text-bone">
                    {t(`categories.${category.labelKey}`)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
