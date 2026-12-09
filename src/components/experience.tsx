import { CheckCircle2, MapPin, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionGlow } from "@/components/decorations";
import { cn } from "@/lib/utils";

interface ExperienceItem {
  period: string;
  detailed: string;
  role: string;
  company: string;
  department?: string;
  location?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  current?: boolean;
  featured?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    period: "2026 — Presente",
    detailed: "Nov 2026 – Actual",
    role: "Semi-Senior · Coordinador de Automatización e IA",
    company: "Protinal Proagro",
    department: "Transformación Digital",
    location: "Venezuela · Híbrido",
    description:
      "Coordino las iniciativas de automatización e inteligencia artificial del departamento de Transformación Digital, liderando la identificación de oportunidades, el diseño de soluciones y la ejecución técnica de proyectos que digitalizan procesos clave del negocio.",
    highlights: [
      "Coordinación del portafolio de automatización e IA: identificación, priorización y seguimiento de iniciativas de alto impacto.",
      "Liderazgo técnico del equipo de automatización, definiendo estándares, revisiones de código y buenas prácticas.",
      "Diseño e implementación de flujos RPA e integraciones entre sistemas para eliminar tareas manuales en áreas operativas y administrativas.",
      "Desarrollo de asistentes y soluciones con LLMs para consulta de información, generación de documentos y soporte a procesos internos.",
      "Articulación con stakeholders de negocio para traducir necesidades en una hoja de ruta de digitalización medible.",
    ],
    technologies: [
      "Python",
      "n8n",
      "Power Automate",
      "LangChain",
      "OpenAI API",
      "SQL",
      "APIs",
      "React",
      "TypeScript",
    ],
    current: true,
    featured: true,
  },
  {
    period: "2026",
    detailed: "Ago 2026 – Nov 2026",
    role: "Desarrollador Web",
    company: "Ciotech",
    description:
      "Desarrollo full stack de plataformas web de alto rendimiento, diseñando arquitecturas modulares con Next.js y TypeScript e integrando flujos de trabajo asistidos por IA.",
    highlights: [
      "Construcción de aplicaciones web con arquitecturas modulares y componentes reutilizables.",
      "Integración de flujos de desarrollo asistidos por IA para acelerar la entrega de producto.",
      "Colaboración con diseño y producto para interfaces accesibles y de alto rendimiento.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Claude Code"],
    current: false,
  },
  {
    period: "2025 — Presente",
    detailed: "Jun 2025 – Actual",
    role: "Frontend Developer",
    company: "Sineryx",
    description:
      "Desarrollo desde cero del sistema de gestión para proyectos de arquitectura y construcción, refactorización integral del flujo de citas médicas y soporte en automatizaciones con IA.",
    highlights: [
      "Desarrollo desde cero de un sistema de gestión para proyectos de arquitectura y construcción.",
      "Refactorización integral del flujo de citas médicas, mejorando mantenibilidad y experiencia de uso.",
      "Soporte en automatizaciones con IA e integración de APIs REST y WebSockets.",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "WebSockets"],
    current: true,
  },
  {
    period: "2024 — 2025",
    detailed: "May 2024 – Jul 2025",
    role: "Frontend Developer",
    company: "Sempiterno Group",
    description:
      "Desarrollo de módulos clínicos hospitalarios, backoffice logístico con tracking en tiempo real y plataforma de incubación con IA. Liderazgo del equipo frontend y dirección de la migración de un sistema legacy en PHP a React y TypeScript.",
    highlights: [
      "Desarrollo de módulos clínicos hospitalarios y backoffice logístico con tracking en tiempo real.",
      "Liderazgo del equipo frontend y dirección de la migración de un legacy en PHP a React + TypeScript.",
      "Implementación de una plataforma de incubación con IA.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WebSockets",
      "REST APIs",
      "Git",
    ],
  },
];

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card/70 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 md:p-7",
        item.featured
          ? "border-primary/30 shadow-[0_20px_60px_-30px] shadow-primary/40 hover:border-primary/50"
          : "border-border hover:border-primary/30",
      )}
    >
      {item.featured && (
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
      )}

      <div className="relative">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {item.current && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-signal absolute inline-flex h-full w-full rounded-full bg-primary" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Actual
            </span>
          )}
          {item.department && (
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              {item.department}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {item.location}
            </span>
          )}
        </div>

        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h3 className="text-lg font-medium transition-colors group-hover:text-primary md:text-xl">
              {item.role}
            </h3>
            <span className="text-muted-foreground">· {item.company}</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {item.detailed}
          </span>
        </div>
        <p className="mb-4 text-xs uppercase tracking-wide text-muted-foreground">
          {item.period}
        </p>

        <p className="mb-5 leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <ul className="mb-6 space-y-2.5">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 lg:px-24"
    >
      <SectionGlow className="-right-24 top-1/3" />

      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
              Experiencia
            </h2>
            <p className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              Trayectoria construyendo{" "}
              <span className="text-gradient-primary">producto y procesos</span>.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          <div className="timeline-line absolute bottom-2 left-[7px] top-2 w-px" />

          <div className="space-y-8">
            {experiences.map((item, index) => (
              <Reveal key={`${item.company}-${index}`} delay={index * 80}>
                <div className="relative pl-10">
                  <span
                    className={cn(
                      "absolute left-0 top-4 h-3.5 w-3.5 rounded-full border-2",
                      item.current
                        ? "border-primary bg-primary shadow-[0_0_14px] shadow-primary/70"
                        : "border-border bg-background",
                    )}
                  />
                  <ExperienceCard item={item} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
