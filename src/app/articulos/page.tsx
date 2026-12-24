import { Header } from "@/components/header";
import { Articles } from "@/components/articles";
import { Contact } from "@/components/contact";

export const metadata = {
  title: "Artículos - Adel Gannem",
  description:
    "Artículos científicos y notas de aprendizaje sobre automatización, IA, arquitectura de software y transformación digital.",
  requiresAuth: false,
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Articles />
      <Contact />
    </main>
  );
}
