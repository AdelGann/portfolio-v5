import type { ReactNode } from "react";
import { ExternalLink, Folder, Sparkles } from "lucide-react";
import { IoLogoNpm, IoLogoGithub } from "react-icons/io5";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { SectionGlow } from "@/components/decorations";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  npm?: string;
  demo?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Amazing Router React",
    description:
      "Implementación oficial para React de Amazing Router. Facilita la adopción de enrutamiento por carpetas similar a Next.js en aplicaciones Vite/React puras, incluyendo soporte avanzado para layouts anidados, rutas de grupo y hooks de contexto.",
    technologies: ["React", "TypeScript", "React Router", "Vite"],
    github: "https://github.com/AdelGann/amazing-router-react",
    npm: "https://www.npmjs.com/package/@amazing-router/react",
    featured: true,
  },
  {
    title: "Amazing Router Core",
    description:
      "Motor central agnóstico para la generación de rutas mediante el sistema de archivos (File-System Routing). Analiza el árbol de directorios en tiempo de construcción, resuelve rutas dinámicas y construye el mapa de navegación optimizado.",
    technologies: ["TypeScript", "Node.js", "AST", "File System API"],
    github: "https://github.com/AdelGann/amazing-router-core",
    npm: "https://www.npmjs.com/package/@amazing-router/core",
    featured: true,
  },
  {
    title: "Finventa",
    description:
      "Sistema integral de gestión (CRM/ERP) con enfoque financiero. Diseñado para centralizar la administración de clientes, facturación y ventas, incorporando paneles analíticos interactivos y módulos avanzados de recursos humanos.",
    technologies: ["React", "Tailwind CSS", "NestJS", "PostgreSQL", "Prisma"],
    featured: true,
  },
];

function ProjectLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-secondary/50 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
    >
      {children}
    </a>
  );
}

export function Projects() {
  return (
    <section
      id="proyectos"
      className="relative isolate overflow-hidden bg-card/30 px-6 py-24 md:px-12 lg:px-24"
    >
      <SectionGlow className="left-1/4 top-10" />

      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
                Proyectos
              </h2>
              <p className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Cosas que he{" "}
                <span className="text-gradient-primary">construido</span>.
              </p>
            </div>
            <span className="text-sm text-muted-foreground">
              Open source & producto
            </span>
          </div>
        </Reveal>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100}>
              <TiltCard className="rounded-2xl" intensity={4}>
                <div className="gborder rounded-2xl">
                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors duration-500 hover:border-primary/30 md:p-8">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative">
                      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                            <Folder className="h-6 w-6" />
                          </div>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
                              <Sparkles className="h-3 w-3" />
                              Destacado
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {project.npm && (
                            <ProjectLink href={project.npm} label="Ver en NPM">
                              <IoLogoNpm size={18} />
                            </ProjectLink>
                          )}
                          {project.github && (
                            <ProjectLink
                              href={project.github}
                              label="Ver código en GitHub"
                            >
                              <IoLogoGithub size={18} />
                            </ProjectLink>
                          )}
                          {project.demo && (
                            <ProjectLink href={project.demo} label="Ver demo">
                              <ExternalLink className="h-4 w-4" />
                            </ProjectLink>
                          )}
                        </div>
                      </div>

                      <div className="mb-3 flex items-baseline gap-3">
                        <span className="font-mono text-xs text-muted-foreground/50">
                          0{index + 1}
                        </span>
                        <h3 className="text-xl font-medium transition-colors group-hover:text-primary">
                          {project.title}
                        </h3>
                      </div>
                      <p className="mb-6 max-w-3xl leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
