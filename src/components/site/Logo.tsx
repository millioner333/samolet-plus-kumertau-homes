import { Link } from "@tanstack/react-router";

import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  const { t } = useI18n();
  const [first, ...rest] = t.brand.name.split(" ");
  return (
    <Link to="/" aria-label={`${t.brand.name} · ${t.brand.city}`} className={cn("flex min-w-0 items-center gap-3", className)}>
      <img src="/favicon.svg" alt="" width={40} height={40} className="size-10 shrink-0 rounded-xl" />
      <span className="truncate font-display text-[1.7rem] font-bold leading-none">
        {first} <span className="text-primary">{rest.join(" ").toLowerCase()}</span>
      </span>
    </Link>
  );
}
