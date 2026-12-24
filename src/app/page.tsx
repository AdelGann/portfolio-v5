import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Capabilities } from "@/components/capabilities";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";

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
      <Capabilities />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
