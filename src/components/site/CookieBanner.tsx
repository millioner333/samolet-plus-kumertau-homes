import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/i18n";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/site";
import { cn } from "@/lib/utils";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const CONTENT_ID = "app-content";

function hasPrivacySignal(): boolean {
  return "globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true;
}

export function CookieBanner() {
  const { t } = useI18n();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"main" | "settings">("main");
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  // On the policy page the banner must not block reading the policy.
  const modal = open && pathname !== "/privacy";

  useEffect(() => {
    let alive = true;
    const syncSwitches = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setMarketing(readChoice("advertising") === "granted");
      setGpc(hasPrivacySignal());
    };
    void needsAnswer(PURPOSES).then((needed) => {
      if (alive && needed) {
        syncSwitches();
        setOpen(true);
      }
    });
    const openSettings = () => {
      syncSwitches();
      setView("settings");
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    const stop = onConsentChange(syncSwitches);
    return () => {
      alive = false;
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
      stop();
    };
  }, []);

  useEffect(() => {
    const content = document.getElementById(CONTENT_ID);
    if (modal) {
      content?.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
      panelRef.current?.focus();
    } else if (open) {
      document.body.style.paddingBottom = `${panelRef.current?.offsetHeight ?? 0}px`;
    }
    return () => {
      content?.removeAttribute("inert");
      document.body.style.overflow = "";
      document.body.style.paddingBottom = "";
    };
  }, [modal, open, view]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    setView("main");
  };
  const answerAll = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice, advertising: choice });
    close();
  };
  const saveSettings = () => {
    saveChoices({
      analytics: analytics ? "granted" : "denied",
      advertising: marketing ? "granted" : "denied",
    });
    close();
  };
  const equalButton = "h-11 flex-1 rounded-full border-foreground/25 bg-card text-sm font-semibold text-foreground";

  return (
    <div
      className={cn(
        "fixed z-50",
        modal ? "inset-0 flex items-end justify-center bg-ink/70 p-4 sm:items-center" : "inset-x-0 bottom-0",
      )}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal={modal ? "true" : undefined}
        aria-labelledby="cookie-title"
        className={cn(
          "max-h-[90vh] w-full overflow-y-auto bg-card p-6 text-card-foreground shadow-elegant outline-hidden sm:p-7",
          modal ? "max-w-lg rounded-3xl border border-border" : "border-t border-border",
        )}
      >
        <div className={cn(!modal && "mx-auto max-w-3xl")}>
          {view === "main" ? (
            <>
              <h2 id="cookie-title" className="font-sans text-lg font-bold">
                {t.cookie.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.cookie.text}{" "}
                <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">
                  {t.cookie.policy}
                </Link>
              </p>
              <div className="mt-5 flex gap-3">
                <Button variant="outline" className={equalButton} onClick={() => answerAll("denied")}>
                  {t.cookie.reject}
                </Button>
                <Button variant="outline" className={equalButton} onClick={() => answerAll("granted")}>
                  {t.cookie.accept}
                </Button>
              </div>
              <Button variant="ghost" className="mt-2 h-10 w-full rounded-full text-muted-foreground" onClick={() => setView("settings")}>
                {t.cookie.settings}
              </Button>
            </>
          ) : (
            <>
              <h2 id="cookie-title" className="font-sans text-lg font-bold">
                {t.cookie.settingsTitle}
              </h2>
              {gpc ? <p className="mt-2 text-sm text-muted-foreground">{t.cookie.gpc}</p> : null}
              <ul className="mt-4 divide-y divide-border">
                <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-4">
                  <div className="min-w-0">
                    <p className="font-semibold">{t.cookie.necessary}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{t.cookie.necessaryText}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-muted-foreground">{t.cookie.alwaysOn}</span>
                </li>
                <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-4">
                  <div className="min-w-0">
                    <p id="cookie-analytics" className="font-semibold">
                      {t.cookie.analytics}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{t.cookie.analyticsText}</p>
                  </div>
                  <Switch
                    aria-labelledby="cookie-analytics"
                    checked={!gpc && analytics}
                    disabled={gpc}
                    onCheckedChange={setAnalytics}
                  />
                </li>
                <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-4">
                  <div className="min-w-0">
                    <p id="cookie-marketing" className="font-semibold">
                      {t.cookie.marketing}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{t.cookie.marketingText}</p>
                  </div>
                  <Switch
                    aria-labelledby="cookie-marketing"
                    checked={!gpc && marketing}
                    disabled={gpc}
                    onCheckedChange={setMarketing}
                  />
                </li>
              </ul>
              <p className="text-sm">
                <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">
                  {t.cookie.policy}
                </Link>
              </p>
              <div className="mt-5 flex gap-3">
                <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => setView("main")}>
                  {t.cookie.back}
                </Button>
                <Button className="h-11 flex-1 rounded-full font-semibold" onClick={saveSettings}>
                  {t.cookie.save}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
