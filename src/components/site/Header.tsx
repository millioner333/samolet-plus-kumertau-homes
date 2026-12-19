import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n";
import { SITE } from "@/lib/site";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const SECTIONS = ["services", "why", "process", "contacts"] as const;

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-18 sm:px-6">
        <Logo className="mr-auto lg:mr-0" />
        <nav className="mx-auto hidden items-center gap-7 lg:flex">
          {SECTIONS.map((id) => (
            <Link
              key={id}
              to="/"
              hash={id}
              className="text-[15px] font-medium text-foreground/85 transition-colors hover:text-primary"
            >
              {t.nav[id]}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher className="hidden sm:inline-flex" />
        <Button asChild className="hidden h-11 rounded-full px-5 font-semibold shadow-elegant md:inline-flex">
          <a href={SITE.phoneHref}>
            <Phone />
            {t.nav.book} {SITE.phoneDisplay}
          </a>
        </Button>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-lg" className="rounded-full lg:hidden" aria-label={t.nav.menu}>
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-80 max-w-full flex-col gap-6 p-6">
            <SheetTitle>{t.nav.menu}</SheetTitle>
            <nav className="flex flex-col gap-1">
              {SECTIONS.map((id) => (
                <Link
                  key={id}
                  to="/"
                  hash={id}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium hover:bg-accent"
                >
                  {t.nav[id]}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher className="self-start" />
            <Button asChild className="h-12 rounded-full font-semibold">
              <a href={SITE.phoneHref}>
                <Phone />
                {t.nav.book} {SITE.phoneDisplay}
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
