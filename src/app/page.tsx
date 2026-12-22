import { Suspense, lazy } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";

const Capabilities = lazy(() =>
  import("@/components/capabilities").then((m) => ({
    default: m.Capabilities,
  })),
);
const Experience = lazy(() =>
  import("@/components/experience").then((m) => ({ default: m.Experience })),
);
const Projects = lazy(() =>
  import("@/components/projects").then((m) => ({ default: m.Projects })),
);
const Articles = lazy(() =>
  import("@/components/articles").then((m) => ({ default: m.Articles })),
);
const Contact = lazy(() =>
  import("@/components/contact").then((m) => ({ default: m.Contact })),
);

export const metadata = {
  title: "Adel Gannem - Fullstack · Automatización e IA",
  description:
    "Ingeniero fullstack especializado en automatización, inteligencia artificial y transformación digital. Construyo soluciones con React, Next.js, TypeScript y Python.",
  requiresAuth: false,
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Suspense
        fallback={
          <div className="flex h-screen w-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        }
      >
        <Capabilities />
        <Experience />
        <Projects />
        <Articles />
        <Contact />
      </Suspense>
    </main>
  );
}
