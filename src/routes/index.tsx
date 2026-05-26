import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amanda Almeida — Desenvolvedora Full Stack" },
      {
        name: "description",
        content:
          "Portfólio de Amanda Almeida, desenvolvedora Full Stack. React, Next.js, Node.js, APIs e interfaces modernas.",
      },
      { property: "og:title", content: "Amanda Almeida — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Construo produtos digitais com React, Node e foco em design e performance.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
