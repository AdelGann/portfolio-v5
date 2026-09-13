import { ExternalLink } from "lucide-react";

const experiences = [
  {
    period: "2026 — Presente",
    detailed: "Ago 2026 - Actual",
    role: "Desarrollador Web",
    company: "Ciotech",
    description:
      "Desarrollo full stack de plataformas web de alto rendimiento, diseñando arquitecturas modulares con Next.js y TypeScript e integrando flujos de trabajo asistidos por IA.",
    technologies: ["React", "Next.js", "TypeScript", "Claude Code"],
    current: true,
  },
  {
    period: "2025 — Presente",
    detailed: "Jun 2025 - Actual",
    role: "Frontend Developer",
    company: "Sineryx",
    description:
      "Desarrollo desde cero del sistema de gestión para proyectos de arquitectura y construcción, refactorización integral del flujo de citas médicas y soporte en automatizaciones con IA.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "WebSockets"],
    current: true,
  },
  {
    period: "2024 — 2025",
    detailed: "May 2024 - Jul 2025",
    role: "Frontend Developer",
    company: "Sempiterno Group",
    description:
      "Desarrollo de módulos clínicos hospitalarios, backoffice logístico con tracking en tiempo real y plataforma de incubación con IA. Liderazgo del equipo frontend y dirección de la migración de un sistema legacy en PHP a React y TypeScript.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "WebSockets", "REST APIs", "Git"],
    current: false,
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-4xl">
        <h2 className="text-sm text-muted-foreground uppercase tracking-widest mb-12">
          Experiencia
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="group grid md:grid-cols-[180px_1fr] gap-4 md:gap-8">
              <div>
                <div className="text-sm text-muted-foreground">
                  {exp.period}
                  {exp.current && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary">
                      Actual
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">{exp.detailed}</div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-1 group-hover:text-primary transition-colors">
                  {exp.role} · {exp.company}
                  <ExternalLink className="inline-block w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
