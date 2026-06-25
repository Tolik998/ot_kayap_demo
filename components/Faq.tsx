'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';

const ITEMS = ['delivery', 'min', 'time', 'halal', 'raw'] as const;

export default function Faq() {
  const t = useTranslations('faq');
  const [open, setOpen] = useState<string | null>('delivery');

  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <SharpReveal className="mb-10">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
        </SharpReveal>

        <div className="space-y-2.5">
          {ITEMS.map((id, i) => {
            const isOpen = open === id;
            return (
              <SharpReveal key={id} delay={i * 0.04}>
                <div
                  className={`overflow-hidden rounded-sm border-2 transition-colors ${
                    isOpen ? 'border-fire bg-coal-800' : 'border-bone/10 bg-coal-800'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-cond text-base font-bold uppercase tracking-wide text-bone sm:text-lg">
                      {t(`items.${id}.q`)}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm transition-all duration-200 ${
                        isOpen ? 'rotate-45 bg-fire text-coal-950' : 'bg-coal-700 text-fire'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-bone/60">
                          {t(`items.${id}.a`)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SharpReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
