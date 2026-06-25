'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Flame, Truck, MessageCircle, ChevronDown } from 'lucide-react';
import { restaurant, WHATSAPP_DEFAULT } from '@/lib/restaurant';
import { IMG } from '@/lib/menu';
import HalalBadge from './ui/HalalBadge';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={IMG.hero}
          alt="Шашлык на углях Ot Kauap"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coal-950 via-coal-950/85 to-coal-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-transparent to-coal-950/60" />
      </div>

      {/* Fire glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-fire/25 blur-[120px]" />

      <div className="container-x relative z-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-5 flex flex-wrap items-center gap-3"
        >
          <HalalBadge className="!text-sm !px-4 !py-1.5" />
          <span className="font-cond text-sm font-bold uppercase tracking-[0.2em] text-bone/55">
            {t('kind')}
          </span>
        </motion.div>

        {/* Stacked poster headline */}
        <div className="space-y-0">
          <motion.h1
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="heading text-6xl sm:text-8xl lg:text-9xl"
          >
            {t('title')}
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.13 }}
            className="heading text-fire-grad text-6xl sm:text-8xl lg:text-9xl"
          >
            {t('titleAccent')}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.21 }}
            className="heading text-outline mt-1 text-3xl sm:text-5xl lg:text-6xl"
          >
            {t('titleEnd')}
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-bone/70 sm:text-lg"
        >
          {t('subtitle')}
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          <div className="pill !border-ember/40">
            <Star className="h-4 w-4 fill-ember text-ember" />
            <span className="font-cond text-sm font-bold text-bone">
              {restaurant.rating.value} · {restaurant.rating.count}+ {t('ratingSuffix')}
            </span>
          </div>
          <div className="pill">
            <Flame className="h-4 w-4 text-fire" />
            <span className="font-cond text-sm font-bold uppercase text-bone">{t('badgeRaw')}</span>
          </div>
          <div className="pill">
            <Truck className="h-4 w-4 text-fire" />
            <span className="font-cond text-sm font-bold uppercase text-bone">{t('badgeDelivery')}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary animate-pulse-fire !px-8 !py-4 !text-base"
          >
            <MessageCircle className="h-5 w-5" />
            {t('cta')}
          </a>
          <a href="#menu" className="btn-ghost !px-8 !py-4 !text-base">
            {t('ctaMenu')}
          </a>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-bone/40 transition-colors hover:text-fire"
      >
        <span className="font-cond text-xs font-bold uppercase tracking-[0.2em]">{t('scroll')}</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
