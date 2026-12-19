import { Link } from "@tanstack/react-router";

import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link to="/" className={cn("flex min-w-0 items-center gap-3", className)}>
      <img src="/favicon.svg" alt="" width={40} height={40} className="size-10 shrink-0 rounded-xl" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-base font-extrabold tracking-tight">{t.brand.name}</span>
        <span className="block truncate text-xs opacity-70">
          {t.brand.tagline} · {t.brand.city}
        </span>
      </span>
    </Link>
  );
}
