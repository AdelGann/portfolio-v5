import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
};

export function TiltCard({
  children,
  className,
  intensity = 8,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const state = useRef({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const apply = () => {
    frame.current = 0;
    const el = ref.current;
    if (!el) return;

    const { rx, ry, px, py, active } = state.current;
    el.style.transform = active
      ? `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`
      : "";
    el.style.setProperty("--mx", `${px}%`);
    el.style.setProperty("--my", `${py}%`);
  };

  const schedule = () => {
    if (!frame.current) frame.current = requestAnimationFrame(apply);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    state.current = {
      rx: (0.5 - py) * intensity * 2,
      ry: (px - 0.5) * intensity * 2,
      px: px * 100,
      py: py * 100,
      active: true,
    };
    schedule();
  };

  const reset = () => {
    state.current = { rx: 0, ry: 0, px: 50, py: 50, active: false };
    schedule();
  };

  useEffect(
    () => () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={cn("tilt-card relative", className)}
    >
      {glare && <div className="tilt-glare" aria-hidden="true" />}
      {children}
    </div>
  );
}
