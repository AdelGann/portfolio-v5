import { Link } from "@amazing-router/react";
import { Mail, ArrowDown, MapPin, FileDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroDecorations } from "@/components/decorations";
import { RotatingRole } from "@/components/rotating-role";
import { TechMarquee } from "@/components/tech-marquee";
import { useInView } from "@/hooks/use-in-view";
import { useCountUp } from "@/hooks/use-count-up";

const stats = [
  { value: 4, suffix: "+", label: "Años de experiencia" },
  { value: 4, suffix: "", label: "Empresas" },
  { value: 3, suffix: "", label: "Proyectos destacados" },
];

function Stat({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(value, active);
  return (
    <div className="group">
      <p className="text-3xl md:text-4xl font-bold text-primary transition-transform duration-300 group-hover:scale-110 origin-left">
        {count}
        {suffix}
      </p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function Hero() {
  const { ref: statsRef, inView } = useInView<HTMLDivElement>({
    threshold: 0.4,
  });

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 md:px-12 lg:px-24">
      <HeroDecorations />

      <div className="relative z-10 w-full max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-signal absolute inline-flex h-full w-full rounded-full bg-primary" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Disponible para proyectos
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            Venezuela · Remoto / Híbrido
          </span>
        </div>

        <p className="mb-3 text-lg text-muted-foreground">Hola, soy</p>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-7xl lg:text-8xl">
          <span className="text-gradient">Adel Gannem</span>
        </h1>

        <div className="mb-8 max-w-3xl">
          <p className="text-xl font-light leading-tight text-muted-foreground sm:text-2xl md:text-3xl lg:text-4xl">
            Ingeniero Fullstack
          </p>
          <div className="mt-1 text-2xl font-light leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
            <RotatingRole />
          </div>
        </div>

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Diseño y construyo productos digitales que conectan personas, datos y
          procesos. Especializado en{" "}
          <span className="font-medium text-foreground">
            automatización, IA aplicada y desarrollo fullstack
          </span>{" "}
          para impulsar la transformación digital de las organizaciones.
        </p>

        <div className="mb-12 flex flex-wrap gap-4">
          <Button
            size="lg"
            asChild
            className="group glow-ring w-full justify-center sm:w-auto"
          >
            <a
              href="mailto:imadelg14@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail className="h-4 w-4" />
              Hablemos
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full cursor-pointer justify-center sm:w-auto"
            onClick={() => window.open("/CV_Adel_Gannem.pdf", "_blank")}
          >
            <FileDown className="h-4 w-4" />
            Descargar CV
          </Button>
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="w-full justify-center sm:w-auto"
          >
            <Link to="/#proyectos">
              <Sparkles className="h-4 w-4" />
              Ver mi trabajo
            </Link>
          </Button>
        </div>

        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            Stack & herramientas
          </p>
          <TechMarquee />
        </div>

        <div
          ref={statsRef}
          className="grid max-w-xl grid-cols-3 gap-8 border-t border-border/60 pt-8"
        >
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} active={inView} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground sm:flex">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="inline-block animate-bounce">
          <ArrowDown className="h-4 w-4" />
        </span>
      </div>
    </section>
  );
}
