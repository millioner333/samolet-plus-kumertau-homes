import {
  Building2,
  Calculator,
  Compass,
  FileCheck2,
  Handshake,
  Home,
  KeyRound,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { SITE } from "@/lib/site";

import { BookingForm } from "./BookingForm";

const SERVICE_ICONS: LucideIcon[] = [KeyRound, Home, Landmark, Building2, FileCheck2, Calculator];
const WHY_ICONS: LucideIcon[] = [Compass, Handshake, ShieldCheck, UserCheck];

function Heading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-medium sm:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-lg text-muted-foreground">{text}</p> : null}
    </div>
  );
}

export function Services() {
  const { t } = useI18n();
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Heading eyebrow={t.services.eyebrow} title={t.services.title} text={t.services.text} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((item, index) => {
          const Icon = SERVICE_ICONS[index] ?? Home;
          return (
            <li
              key={item.title}
              className="group rounded-3xl border border-border bg-card p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 rounded-2xl bg-secondary px-5 py-4 text-sm text-secondary-foreground">{t.services.noRent}</p>
    </section>
  );
}

export function WhyUs() {
  const { t } = useI18n();
  return (
    <section id="why" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Heading eyebrow={t.why.eyebrow} title={t.why.title} />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((item, index) => {
            const Icon = WHY_ICONS[index] ?? ShieldCheck;
            return (
              <li key={item.title}>
                <Icon className="size-8 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  const { t } = useI18n();
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Heading eyebrow={t.process.eyebrow} title={t.process.title} />
      <ol className="mt-12 grid gap-6 md:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.title} className="relative rounded-3xl border border-border bg-card p-6">
            <span className="font-display text-6xl font-medium italic text-primary/60">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Booking() {
  const { t } = useI18n();
  return (
    <section id="booking" className="border-t border-border bg-ink bg-hero text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">{t.booking.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">{t.booking.title}</h2>
          <p className="mt-4 text-lg text-ink-muted">{t.booking.text}</p>

          <div id="contacts" className="mt-10 space-y-5">
            <h3 className="text-xl font-bold">{t.contacts.title}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-sun" />
                <div>
                  <p className="text-sm text-ink-muted">{t.contacts.phone}</p>
                  <a href={SITE.phoneHref} className="text-lg font-bold hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-sun" />
                <div>
                  <p className="text-sm text-ink-muted">{t.contacts.address}</p>
                  <p className="text-lg font-bold">{t.contacts.addressValue}</p>
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink-foreground"
                  >
                    {t.contacts.map}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-sun" />
                <div className="min-w-0">
                  <p className="text-sm text-ink-muted">{t.contacts.email}</p>
                  <a href={`mailto:${SITE.email}`} className="break-all text-lg font-bold hover:underline">
                    {SITE.email}
                  </a>
                </div>
              </li>
            </ul>
            <Button asChild className="h-14 rounded-full bg-sun px-7 text-base font-bold text-sun-foreground hover:bg-sun/90">
              <a href={SITE.phoneHref}>
                <Phone />
                {t.nav.book} {SITE.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
