import { cn } from "@/lib/utils";

export function HeroDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Gradient blobs */}
      <div className="animate-blob absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-primary/20 blur-[110px] dark:bg-primary/10" />
      <div className="animate-blob absolute bottom-[5%] left-[4%] h-96 w-96 rounded-full bg-primary/15 blur-[130px] dark:bg-primary/10 [animation-delay:-6s]" />

      {/* Perspective grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] [perspective:700px] [perspective-origin:50%_100%]">
        <div className="grid-floor opacity-60 dark:opacity-40" />
      </div>

      {/* 3D gyroscope */}
      <div className="absolute -right-10 top-16 scale-[0.5] opacity-50 [perspective:1400px] sm:-right-8 sm:top-20 sm:scale-[0.65] sm:opacity-60 md:right-0 md:top-1/2 md:-translate-y-1/2 md:scale-[0.85] md:opacity-100 lg:right-[4%] lg:scale-100">
        <div className="scene-3d">
          <span className="ring" />
          <span className="ring" />
          <span className="ring" />
          <span className="ring" />
          <span className="core" />
          <span className="orbit-dot" />
          <span className="orbit-dot" />
          <span className="orbit-dot" />
        </div>
      </div>

      {/* Wireframe cube */}
      <div className="absolute -left-8 bottom-24 scale-[0.6] opacity-40 [perspective:800px] sm:left-2 sm:bottom-28 sm:scale-75 sm:opacity-50 md:opacity-70 xl:bottom-auto xl:left-[6%] xl:top-[14%] xl:scale-100 xl:opacity-100">
        <div className="animate-float [animation-duration:10s]">
          <div className="cube-3d">
            <span className="face" />
            <span className="face" />
            <span className="face" />
            <span className="face" />
            <span className="face" />
            <span className="face" />
          </div>
        </div>
      </div>

      {/* Floating geometric chips */}
      <div className="animate-float absolute left-[6%] top-[22%] h-8 w-8 rotate-12 opacity-50 sm:h-12 sm:w-12 sm:opacity-100 md:left-[42%] md:top-[12%] md:h-14 md:w-14">
        <div className="geo-chip h-full w-full" />
      </div>
      <div className="animate-float-reverse absolute right-[8%] top-[38%] h-6 w-6 rotate-45 opacity-50 sm:h-8 sm:w-8 sm:opacity-100 md:right-[26%] md:top-[12%]">
        <div className="geo-chip h-full w-full" />
      </div>
      <div className="animate-float absolute bottom-[30%] right-[10%] h-7 w-7 -rotate-12 opacity-40 [animation-delay:-3s] sm:h-10 sm:w-10 sm:opacity-100 lg:bottom-[18%] lg:right-[22%]">
        <div className="geo-chip h-full w-full" />
      </div>

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}

export function SectionGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[130px] dark:bg-primary/5",
        className,
      )}
    />
  );
}
