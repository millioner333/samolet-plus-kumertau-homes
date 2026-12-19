import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Contacts, Process, Services, WhyUs } from "@/components/site/Sections";

const TITLE = "Самолет Плюс Кумертау — агентство недвижимости";
const DESCRIPTION =
  "Агентство недвижимости «Самолет Плюс» в Кумертау: покупка и продажа квартир, домов и участков, ипотека, сопровождение сделок. Запись: 8 (927) 238-16-77.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
