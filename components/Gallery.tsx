'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import SharpReveal from './ui/SharpReveal';
import { IMG } from '@/lib/menu';

const PHOTOS = [
  { src: IMG.flame, span: 'row-span-2' },
  { src: IMG.lamb, span: '' },
  { src: IMG.steaks, span: '' },
  { src: IMG.assorti, span: 'row-span-2' },
  { src: IMG.beef, span: '' },
  { src: IMG.lyulya, span: '' },
  { src: IMG.chicken, span: '' },
  { src: IMG.raw, span: '' },
] as const;

export default function Gallery() {
  const t = useTranslations('gallery');
  const reduce = useReducedMotion();

  return (
    <section id="gallery" className="section bg-concrete">
      <div className="container-x">
        <SharpReveal className="mb-10">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
          <p className="mt-3 text-bone/60">{t('subtitle')}</p>
        </SharpReveal>

        <div className="grid auto-rows-[170px] grid-cols-2 gap-2.5 sm:auto-rows-[210px] md:grid-cols-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={i}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
              className={`group relative overflow-hidden rounded-sm border-2 border-bone/10 ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt="Ot Kauap"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fire/40 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
