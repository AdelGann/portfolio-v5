import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

const roles = [
  "Automatización de procesos",
  "IA aplicada al negocio",
  "Aplicaciones fullstack",
  "Transformación digital",
];

export function RotatingRole({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const { ref, inView } = useInView<HTMLSpanElement>({
    once: false,
    threshold: 0,
  });

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [inView]);

  return (
    <span
      ref={ref}
      aria-live="polite"
      className={cn("grid grid-cols-1", className)}
    >
      {roles.map((role, i) => {
        const active = i === index;
        return (
          <span
            key={role}
            aria-hidden={!active}
            className={cn(
              "col-start-1 row-start-1 flex items-center gap-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:gap-3",
              active
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none scale-[0.97] opacity-0",
              !active && (i < index ? "-translate-y-6" : "translate-y-6"),
            )}
          >
            <span className="h-[0.8em] w-1 shrink-0 rounded-full bg-primary sm:w-1.5" />
            <span className="text-gradient-primary">{role}</span>
          </span>
        );
      })}
    </span>
  );
}
