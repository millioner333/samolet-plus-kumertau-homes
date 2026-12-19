import { ArrowRight, MapPin, Pause, Phone, Play, Plane } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import portrait from "@/assets/agent-portrait.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { SITE } from "@/lib/site";

export function Hero() {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAutoPlay(true);
    video.muted = true;
    video.play().catch(() => {
      // Keep the portrait visible if the browser blocks automatic playback.
    });
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => setPlaying(false));
  }

  return (
    <section className="relative overflow-hidden bg-background bg-hero text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <Plane className="animate-fly absolute left-0 top-0 size-7 text-sun" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.3em] text-sun sm:text-sm">{t.hero.badge}</p>
          <h1 className="animate-rise text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
            {t.hero.title1} <span className="block italic text-sun">{t.hero.title2}</span>
          </h1>
          <p className="animate-rise max-w-xl text-lg text-ink-muted">{t.hero.text}</p>
          <div className="animate-rise flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-14 rounded-full bg-sun px-8 text-base font-semibold text-sun-foreground shadow-elegant hover:bg-sun/90"
            >
              <a href={SITE.phoneHref}>
                {t.hero.cta}
                <ArrowRight />
              </a>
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
          <div aria-hidden="true" className="absolute -inset-8 rounded-[3rem] bg-gradient-primary opacity-25 blur-3xl" />
          <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-sun/25 shadow-elegant">
            <video
              ref={videoRef}
              className="size-full object-cover"
              poster={portrait.url}
              src="/videos/agent-portrait-smile.mp4"
              autoPlay={autoPlay}
              muted
              playsInline
              preload="auto"
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              aria-label={t.hero.photoAlt}
            />
            <Button
              type="button"
              size="icon"
              onClick={togglePlayback}
              aria-label={playing ? t.hero.pause : t.hero.play}
              title={playing ? t.hero.pause : t.hero.play}
              className="absolute bottom-4 right-4 size-12 rounded-full border border-sun/40 bg-ink/80 text-sun shadow-elegant backdrop-blur-sm hover:bg-ink hover:text-sun focus-visible:ring-sun"
            >
              {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
