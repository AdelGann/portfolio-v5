import { Mail, ArrowUpRight } from "lucide-react";
import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io5";
import { Reveal } from "@/components/reveal";
import { SectionGlow } from "@/components/decorations";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/AdelGann",
    icon: IoLogoGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/adel-gannem/",
    icon: IoLogoLinkedin,
  },
  {
    name: "Email",
    href: "mailto:imadelg14@gmail.com",
    icon: Mail,
  },
];

const ctaActions = [
  {
    label: "Envíame un correo",
    href: "mailto:imadelg14@gmail.com",
    icon: Mail,
    primary: true,
  },
  {
    label: "Conectar en LinkedIn",
    href: "https://www.linkedin.com/in/adel-gannem/",
    icon: IoLogoLinkedin,
    primary: false,
  },
];

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32 lg:px-24"
    >
      <SectionGlow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

      <Reveal>
        <div className="gborder relative rounded-3xl">
          <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-secondary/30 px-6 py-20 text-center md:py-28 dark:bg-secondary/10">
            <div className="animate-blob pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-signal absolute inline-flex h-full w-full rounded-full bg-primary" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Disponible
            </div>

            <h2 className="mb-6 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-4xl font-bold tracking-tighter text-transparent sm:text-5xl md:text-7xl">
              Trabajemos juntos
            </h2>

            <p className="mx-auto mb-12 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
              ¿Tienes un proceso que automatizar, una idea con IA o un producto
              por construir? Mi bandeja de entrada siempre está abierta.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {ctaActions.map(({ label, href, icon: Icon, primary }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    primary
                      ? "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 sm:w-auto"
                      : "inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-8 py-4 font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-secondary sm:w-auto"
                  }
                >
                  {primary && (
                    <div className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 ease-out group-hover:translate-y-0" />
                  )}
                  <Icon className={`h-5 w-5 ${primary ? "relative z-10" : ""}`} />
                  <span className={primary ? "relative z-10" : ""}>{label}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${primary ? "relative z-10" : ""}`}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-border/50 pt-8 md:mt-24 md:flex-row">
        <div className="flex items-center justify-center gap-6 md:justify-start">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
              aria-label={link.name}
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} AdelGann · Construido con React & Tailwind.
        </p>
      </div>
    </section>
  );
}
