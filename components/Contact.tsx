'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Clock, Star, MessageCircle } from 'lucide-react';
import SharpReveal from './ui/SharpReveal';
import HalalBadge from './ui/HalalBadge';
import { restaurant, whatsappLink } from '@/lib/restaurant';

export default function Contact() {
  const t = useTranslations('contact');

  const rows = [
    { Icon: MapPin, label: t('addressLabel'), value: restaurant.addressFull },
    { Icon: Phone, label: t('phoneLabel'), value: restaurant.phone, href: `tel:${restaurant.phoneRaw}` },
    { Icon: Clock, label: t('hoursLabel'), value: restaurant.hours.label },
    {
      Icon: Star,
      label: t('ratingLabel'),
      value: `${restaurant.rating.value} · ${restaurant.rating.count}+`,
    },
  ];

  return (
    <section id="contact" className="section bg-concrete">
      <div className="container-x">
        <SharpReveal className="mb-10">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
          <p className="mt-3 text-bone/60">{t('subtitle')}</p>
        </SharpReveal>

        <div className="grid gap-5 lg:grid-cols-2">
          <SharpReveal>
            <div className="flex h-full flex-col rounded-sm border-2 border-bone/10 bg-coal-800 p-6 sm:p-8">
              <HalalBadge className="mb-6 w-fit !text-sm" />
              <ul className="space-y-5">
                {rows.map(({ Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-fire/15 text-fire">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="label-tag text-bone/40">{label}</p>
                      {href ? (
                        <a href={href} className="font-cond text-lg font-semibold text-bone hover:text-fire">
                          {value}
                        </a>
                      ) : (
                        <p className="font-cond text-lg font-semibold text-bone">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary animate-pulse-fire mt-8"
              >
                <MessageCircle className="h-4 w-4" />
                {t('whatsappCta')}
              </a>
            </div>
          </SharpReveal>

          <SharpReveal delay={0.1}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-sm border-2 border-bone/10">
              {/* TODO: заменить на реальный iframe карты */}
              <iframe
                title={t('mapNote')}
                className="absolute inset-0 h-full w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${restaurant.geo.lat},${restaurant.geo.lng}&z=15&output=embed`}
              />
              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-sm bg-coal-950/90 px-4 py-2 backdrop-blur">
                <MapPin className="h-4 w-4 text-fire" />
                <span className="font-cond text-sm font-semibold text-bone">{restaurant.address}</span>
              </div>
            </div>
          </SharpReveal>
        </div>
      </div>
    </section>
  );
}
