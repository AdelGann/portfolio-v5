import { useLayoutEffect, useRef } from "react";
import { useLocation } from "@amazing-router/react";

export function ScrollToHash() {
  const location = useLocation();
  const previousPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    let frame = 0;
    let attempts = 0;
    let cancelled = false;

    const pathChanged =
      previousPath.current !== null &&
      previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const targetId = decodeURIComponent(location.hash.slice(1));

    const tryScroll = () => {
      if (cancelled) return;

      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({
          behavior: pathChanged ? "instant" : "smooth",
          block: "start",
        });
        return;
      }

      if (attempts < 120) {
        attempts += 1;
        frame = requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [location.key, location.pathname, location.hash]);

  return null;
}
