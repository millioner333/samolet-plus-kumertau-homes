import type { ReactNode } from "react";

import { useI18n } from "@/i18n";

import { Footer } from "./Footer";
import { Header } from "./Header";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {t.legal.notice ? (
          <p className="mb-8 rounded-2xl bg-secondary px-5 py-4 text-sm text-secondary-foreground">{t.legal.notice}</p>
        ) : null}
        <article lang="ru">
          <h1 className="text-4xl font-medium sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">Редакция от {updated}</p>
          <div className="mt-10 space-y-10 leading-relaxed [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
