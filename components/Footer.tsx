'use client';

import { useTranslations } from 'next-intl';
import { AtSign, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import Logo from './ui/Logo';
import HalalBadge from './ui/HalalBadge';
import { restaurant, whatsappLink } from '@/lib/restaurant';

const NAV = ['about', 'menu', 'signature', 'how', 'gallery', 'contact'] as const;

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');

  return (
    <footer className="relative border-t-2 border-fire/30 bg-coal-950">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/50">{t('tagline')}</p>
          <div className="mt-4">
            <HalalBadge />
          </div>
          <a
            href={restaurant.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-3 rounded-sm border border-bone/10 bg-coal-800 px-4 py-2.5 transition-colors hover:border-fire/50"
          >
            <AtSign className="h-5 w-5 text-fire" />
            <span className="font-cond text-sm font-bold text-bone">{restaurant.social.instagramHandle}</span>
          </a>
        </div>

        <div>
          <h3 className="label-tag mb-4 text-bone/40">{t('nav')}</h3>
          <ul className="space-y-2.5">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="font-cond text-sm font-semibold uppercase tracking-wide text-bone/60 transition-colors hover:text-fire"
                >
                  {tn(id)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label-tag mb-4 text-bone/40">{t('contacts')}</h3>
          <ul className="space-y-3 text-sm text-bone/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fire" />
              {restaurant.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-fire" />
              <a href={`tel:${restaurant.phoneRaw}`} className="hover:text-fire">
                {restaurant.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-fire" />
              {restaurant.hours.label}
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle className="h-4 w-4" />
            {tn('order')}
          </a>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-bone/40">
            © {new Date().getFullYear()} {restaurant.name}. {t('rights')} {t('demo')}
          </p>
          <p className="text-xs text-bone/30">{t('madeWith')}</p>
        </div>
      </div>
    </footer>
  );
}
