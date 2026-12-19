import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { useI18n } from "@/i18n";
import { OPEN_COOKIE_SETTINGS_EVENT, SITE } from "@/lib/site";

import { Logo } from "./Logo";

export function CookieSettingsLink({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
    >
      {t.footer.cookies}
    </button>
  );
}

export function Footer() {
  const { t } = useI18n();
  const link = "cursor-pointer text-left text-sm text-ink-muted underline-offset-4 hover:text-ink-foreground hover:underline";

  return (
    <footer className="border-t border-border bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-ink-muted">{t.footer.about}</p>
        </div>
        <div className="space-y-3">
          <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-sun">{t.contacts.title}</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-sun" />
              <a href={SITE.phoneHref} className="font-semibold hover:underline">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sun" />
              <span>{t.contacts.addressValue}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-sun" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:underline">
                {SITE.email}
              </a>
            </li>
            <li className="text-ink-muted">
              {t.contacts.inn} {SITE.inn}
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-sun">{t.footer.docs}</h2>
          <ul className="flex flex-col items-start gap-3">
            <li>
              <Link to="/privacy" className={link}>
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link to="/terms" className={link}>
                {t.footer.terms}
              </Link>
            </li>
            <li>
              <Link to="/privacy" hash="withdraw" className={link}>
                {t.footer.dataRequest}
              </Link>
            </li>
            <li>
              <CookieSettingsLink className={link} />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-muted sm:px-6">
          © 2026 «{t.brand.name}» {t.brand.city}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
