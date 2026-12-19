import { LANGS, useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("inline-flex shrink-0 rounded-full border border-border bg-card p-0.5", className)}
    >
      {LANGS.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          title={item.name}
          aria-pressed={lang === item.code}
          onClick={() => setLang(item.code)}
          className={cn(
            "cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
            lang === item.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {item.short}
        </button>
      ))}
    </div>
  );
}
