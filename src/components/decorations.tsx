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
      <div className="absolute right-[4%] top-1/2 hidden -translate-y-1/2 [perspective:1400px] lg:block">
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
      <div className="absolute left-[6%] top-[14%] hidden xl:block [perspective:800px]">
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
      <div className="animate-float absolute left-[42%] top-[12%] hidden h-14 w-14 rotate-12 md:block">
        <div className="geo-chip h-full w-full" />
      </div>
      <div className="animate-float-reverse absolute right-[26%] top-[12%] hidden h-8 w-8 rotate-45 md:block">
        <div className="geo-chip h-full w-full" />
      </div>
      <div className="animate-float absolute bottom-[18%] right-[22%] hidden h-10 w-10 -rotate-12 lg:block [animation-delay:-3s]">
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
