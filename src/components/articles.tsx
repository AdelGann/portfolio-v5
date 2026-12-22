import { useState } from "react";
import {
  BookOpen,
  FlaskConical,
  ArrowUpRight,
  Clock,
  Mail,
  FileText,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { SectionGlow } from "@/components/decorations";
import { cn } from "@/lib/utils";

type ArticleKind = "cientifico" | "aprendizaje";
type ArticleStatus = "published" | "draft" | "soon";

interface Article {
  title: string;
  excerpt: string;
  kind: ArticleKind;
  status: ArticleStatus;
  date?: string;
  readTime?: string;
  tags: string[];
  href?: string;
}

const articles: Article[] = [
  {
    title:
      "Automatización de procesos y su impacto en la eficiencia operativa de pymes",
    excerpt:
      "Una revisión de cómo medir el impacto real de la automatización en procesos administrativos y operativos, y qué métricas considerar antes de invertir en ella.",
    kind: "cientifico",
    status: "draft",
    date: "2026",
    tags: ["Automatización", "Procesos", "Investigación"],
  },
  {
    title: "Lo que aprendí migrando un legacy en PHP a React + TypeScript",
    excerpt:
      "Decisiones de arquitectura, patrones de migración incremental y lecciones que me llevé al modernizar un sistema que seguía en producción.",
    kind: "aprendizaje",
    status: "soon",
    tags: ["React", "TypeScript", "Legacy"],
  },
  {
    title: "Arquitectura de un ERP interno: decisiones que simplifican el mantenimiento",
    excerpt:
      "Notas sobre cómo estructurar módulos, datos y flujos en un ERP para que crecer no signifique volverse inmantenible.",
    kind: "aprendizaje",
    status: "soon",
    tags: ["ERP", "Arquitectura", "SQL"],
  },
];

const filters: { id: "all" | ArticleKind; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "cientifico", label: "Científicos" },
  { id: "aprendizaje", label: "Aprendizaje" },
];

const kindMeta: Record<
  ArticleKind,
  { label: string; icon: typeof FlaskConical }
> = {
  cientifico: { label: "Artículo científico", icon: FlaskConical },
  aprendizaje: { label: "Nota de aprendizaje", icon: BookOpen },
};

const statusMeta: Record<ArticleStatus, { label: string; className: string }> = {
  published: {
    label: "Publicado",
    className: "border-primary/20 bg-primary/10 text-primary",
  },
  draft: {
    label: "En preparación",
    className: "border-border bg-secondary text-muted-foreground",
  },
  soon: {
    label: "Próximamente",
    className: "border-border bg-secondary text-muted-foreground",
  },
};

function ArticleCard({ article }: { article: Article }) {
  const kind = kindMeta[article.kind];
  const status = statusMeta[article.status];
  const KindIcon = kind.icon;

  return (
    <TiltCard className="h-full rounded-2xl" intensity={5}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-primary/40">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex flex-1 flex-col">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
              <KindIcon className="h-3.5 w-3.5" />
              {kind.label}
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px]",
                status.className,
              )}
            >
              {status.label}
            </span>
          </div>

          <h3 className="mb-3 text-lg font-medium leading-snug transition-colors group-hover:text-primary">
            {article.title}
          </h3>
          <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {article.date && (
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                {article.date}
              </span>
            )}
            {article.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {article.href ? (
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                Leer
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground/70">
                En camino
              </span>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function Articles() {
  const [filter, setFilter] = useState<"all" | ArticleKind>("all");

  const visible = articles.filter(
    (article) => filter === "all" || article.kind === filter,
  );

  const countFor = (id: "all" | ArticleKind) =>
    id === "all"
      ? articles.length
      : articles.filter((article) => article.kind === id).length;

  return (
    <section
      id="articulos"
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 lg:px-24"
    >
      <SectionGlow className="left-1/3 top-0" />

      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
                Artículos
              </h2>
              <p className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Escribo para ordenar lo que{" "}
                <span className="text-gradient-primary">aprendo</span>.
              </p>
              <p className="mt-4 text-muted-foreground">
                Artículos científicos y notas sobre automatización, IA,
                arquitectura de software y transformación digital.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300",
                      active
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/30 hover:text-foreground",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "rounded-full px-1.5 text-[10px]",
                        active
                          ? "bg-primary/15 text-primary"
                          : "bg-background/60 text-muted-foreground",
                      )}
                    >
                      {countFor(item.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            Todavía no hay artículos en esta categoría.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {visible.map((article, index) => (
              <Reveal
                key={article.title}
                delay={index * 90}
                className="h-full"
              >
                <div
                  key={`${filter}-${article.title}`}
                  className="animate-role-in h-full"
                >
                  <ArticleCard article={article} />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card/50 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium">
                ¿Tienes un tema que te gustaría que escribiera?
              </p>
              <p className="text-sm text-muted-foreground">
                Escríbeme y lo agrego a la lista.
              </p>
            </div>
            <a
              href="mailto:imadelg14@gmail.com?subject=Ideas%20para%20un%20art%C3%ADculo"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Proponer un tema
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
