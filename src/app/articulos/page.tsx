import { Suspense, lazy } from "react";
import { Header } from "@/components/header";

const Articles = lazy(() =>
  import("@/components/articles").then((m) => ({ default: m.Articles })),
);
const Contact = lazy(() =>
  import("@/components/contact").then((m) => ({ default: m.Contact })),
);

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
      <Suspense
        fallback={
          <div className="flex min-h-screen w-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        }
      >
        <Articles />
        <Contact />
      </Suspense>
    </main>
  );
}
