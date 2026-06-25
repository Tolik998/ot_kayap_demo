'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Menu as MenuIcon, X, MessageCircle } from 'lucide-react';
import Logo from './ui/Logo';
import LocaleSwitcher from './ui/LocaleSwitcher';
import HalalBadge from './ui/HalalBadge';
import { restaurant, WHATSAPP_DEFAULT } from '@/lib/restaurant';

const NAV = ['about', 'menu', 'signature', 'how', 'gallery', 'contact'] as const;

export default function Header() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b-2 border-fire/40 bg-coal-950/92 backdrop-blur-md'
          : 'bg-gradient-to-b from-coal-950/80 to-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-3 sm:h-20">
        <a href="#top" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="font-cond text-sm font-bold uppercase tracking-wide text-bone/70 transition-colors hover:text-fire"
            >
              {t(id)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <HalalBadge className="hidden sm:inline-flex" />
          <span className="hidden items-center gap-1.5 rounded-sm border border-ember/40 bg-ember/10 px-2.5 py-1 md:flex">
            <Star className="h-3.5 w-3.5 fill-ember text-ember" />
            <span className="font-cond text-xs font-bold text-bone">{restaurant.rating.value}</span>
          </span>
          <LocaleSwitcher />
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary animate-pulse-fire hidden !px-4 !py-2.5 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            {t('order')}
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-bone/15 bg-coal-800 text-bone lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-2 border-fire/30 bg-coal-950/97 backdrop-blur-md lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              <div className="mb-2 flex items-center gap-2">
                <HalalBadge />
              </div>
              {NAV.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-3 py-3 font-cond text-base font-bold uppercase tracking-wide text-bone/80 transition-colors hover:bg-coal-800 hover:text-fire"
                >
                  {t(id)}
                </a>
              ))}
              <a
                href={WHATSAPP_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-2"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="h-4 w-4" />
                {t('order')}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
