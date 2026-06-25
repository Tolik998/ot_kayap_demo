'use client';

import { useTranslations } from 'next-intl';
import { BadgeCheck } from 'lucide-react';

/** Always-visible HALAL trust badge with a soft pulsing glow. */
export default function HalalBadge({ className = '' }: { className?: string }) {
  const t = useTranslations('nav');
  return (
    <span className={`badge-halal animate-pulse-fire ${className}`}>
      <BadgeCheck className="h-3.5 w-3.5" />
      {t('halal')}
    </span>
  );
}
