import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Pause, Phone, Play, Plane } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import motion from "@/assets/agent-portrait-motion.mp4.asset.json";
import portrait from "@/assets/agent-portrait.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { SITE } from "@/lib/site";

export function Hero() {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setPlaying(true));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-ink bg-hero text-ink-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <Plane className="animate-fly absolute left-0 top-0 size-7 text-sun" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 bg-ink-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <Plane className="size-3.5 text-sun" />
            {t.hero.badge}
          </p>
          <h1 className="animate-rise text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            {t.hero.title1} <span className="text-sun">{t.hero.title2}</span>
          </h1>
          <p className="animate-rise max-w-xl text-lg text-ink-muted">{t.hero.text}</p>
          <div className="animate-rise flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-14 rounded-full bg-sun px-7 text-base font-bold text-sun-foreground shadow-elegant hover:bg-sun/90"
            >
              <Link to="/" hash="booking">
                {t.hero.cta}
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-14 rounded-full border-ink-foreground/30 bg-transparent px-7 text-base font-semibold text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
            >
              <a href={SITE.phoneHref}>
                <Phone />
                {t.nav.book} {SITE.phoneDisplay}
              </a>
            </Button>
          </div>
          <p className="animate-rise flex items-start gap-2 text-sm text-ink-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-sun" />
            <span>
              {t.hero.office}: {t.contacts.addressValue}
            </span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-gradient-primary opacity-40 blur-3xl" />
          <div className="relative aspect-[9/16] overflow-hidden rounded-[2.5rem] border border-ink-foreground/20 shadow-elegant">
            <video
              ref={videoRef}
              className="size-full object-cover"
              poster={portrait.url}
              src={motion.url}
              muted
              loop
              playsInline
              preload="auto"
              aria-label={t.hero.photoAlt}
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.hero.pause : t.hero.play}
              className="absolute bottom-4 right-4 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink/70 text-ink-foreground backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-sun"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          </div>
          <a
            href={SITE.phoneHref}
            className="animate-float absolute -left-3 top-10 flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-card-foreground shadow-card sm:-left-10"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Phone className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-muted-foreground">{t.hero.call}</span>
              <span className="block text-sm font-bold">{SITE.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
