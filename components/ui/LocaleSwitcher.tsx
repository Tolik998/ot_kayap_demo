'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { useTransition } from 'react';

const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
] as const;

export default function LocaleSwitcher() {
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      className="flex items-center rounded-sm border border-bone/15 bg-coal-800 p-0.5 font-cond text-xs font-bold"
      role="group"
      aria-label="Язык / Тіл"
    >
      {locales.map((l) => {
        const isActive = active === l.code;
        return (
          <button
            key={l.code}
            disabled={isPending}
            onClick={() =>
              startTransition(() => {
                router.replace(pathname, { locale: l.code });
              })
            }
            className={`rounded-sm px-2.5 py-1 transition-colors ${
              isActive ? 'bg-fire text-coal-950' : 'text-bone/55 hover:text-bone'
            }`}
            aria-pressed={isActive}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
