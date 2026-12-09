import {
  Workflow,
  BrainCircuit,
  Layers3,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { SectionGlow } from "@/components/decorations";

const capabilities = [
  {
    icon: Workflow,
    title: "Automatización de procesos",
    description:
      "Diseño y coordinación de flujos que eliminan trabajo manual: RPA, integraciones entre sistemas, orquestación de tareas y monitoreo de procesos críticos.",
    tags: ["RPA", "n8n", "Power Automate", "APIs"],
  },
  {
    icon: BrainCircuit,
    title: "IA aplicada",
    description:
      "Construyo asistentes y soluciones con LLMs, pipelines de datos e integraciones de IA que resuelven problemas reales del negocio, no demos.",
    tags: ["LLMs", "LangChain", "RAG", "OpenAI API"],
  },
  {
    icon: Layers3,
    title: "Ingeniería fullstack",
    description:
      "Aplicaciones web modernas, escalables y mantenibles. Del modelado de datos a la interfaz, con foco en rendimiento y experiencia de usuario.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    icon: Rocket,
    title: "Transformación digital",
    description:
      "Traduzco objetivos de negocio en hojas de ruta técnicas: diagnóstico de procesos, priorización de iniciativas y acompañamiento a los equipos.",
    tags: ["Estrategia", "Coordinación", "Procesos", "Cambio"],
  },
];

export function Capabilities() {
  return (
    <section
      id="capacidades"
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 lg:px-24"
    >
      <SectionGlow className="left-1/2 top-0 -translate-x-1/2" />

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
              Enfoque
            </h2>
            <p className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              Donde la{" "}
              <span className="text-gradient-primary">automatización</span> y la{" "}
              <span className="text-gradient-primary">IA</span> se encuentran con
              el producto.
            </p>
            <p className="mt-4 text-muted-foreground">
              Mi trabajo combina ingeniería de software, inteligencia artificial
              y mejora de procesos para que los equipos trabajen mejor y más
              rápido.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Reveal key={capability.title} delay={index * 100}>
                <TiltCard className="h-full rounded-2xl">
                  <div className="group relative flex h-full flex-col rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-primary/40">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-medium">
                      {capability.title}
                    </h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {capability.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border/60 bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
