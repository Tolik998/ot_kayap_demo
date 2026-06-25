import { Flame } from 'lucide-react';

/* TODO: заменить на реальный логотип */
export default function Logo() {
  return (
    <span className="flex select-none items-center gap-2" aria-label="Ot Kauap">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-fire">
        <Flame className="h-6 w-6 text-coal-950" fill="currentColor" />
      </span>
      <span className="font-poster text-2xl uppercase leading-none tracking-tight text-bone sm:text-3xl">
        OT <span className="text-fire">KAUAP</span>
      </span>
    </span>
  );
}
