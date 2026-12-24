import { useState, useEffect, useRef } from "react";
import { Link } from "@amazing-router/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Enfoque", href: "/#capacidades" },
  { label: "Experiencia", href: "/#experiencia" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Artículos", href: "/articulos" },
  { label: "Contacto", href: "/#contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const isScrolled = scrollTop > 50;

      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const width = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${width}%`;
      }
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          update();
        });
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/95"
          : "bg-transparent",
      )}
    >
      <div
        ref={progressRef}
        className="absolute left-0 top-0 h-0.5 bg-gradient-to-r from-primary via-primary/70 to-primary/20"
        style={{ width: "0%" }}
      />

      <div className="flex items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <Link
          to="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <img
            src="/logo.svg"
            alt="AdelGann Logo"
            width="32"
            height="32"
            className="block h-8 w-auto dark:hidden"
          />
          <img
            src="/logo-dark.svg"
            alt="AdelGann Logo"
            width="32"
            height="32"
            className="hidden h-8 w-auto dark:block"
          />
          <span className="hidden text-lg font-medium sm:inline-block">
            AdelGann
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="mailto:imadelg14@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-primary lg:block"
          >
            imadelg14@gmail.com
          </a>
          <ModeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-border bg-background transition-all duration-300 md:hidden",
          menuOpen ? "max-h-96 border-t" : "max-h-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="mailto:imadelg14@gmail.com"
            onClick={() => setMenuOpen(false)}
            className="mt-1 rounded-lg bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground"
          >
            Hablemos
          </a>
        </nav>
      </div>
    </header>
  );
}
