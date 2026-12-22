import { useEffect } from "react";

export function ScrollToHash() {
  useEffect(() => {
    let frame = 0;
    let attempts = 0;

    const tryScroll = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (attempts < 90) {
        attempts += 1;
        frame = requestAnimationFrame(tryScroll);
      }
    };

    const handleHashChange = () => {
      attempts = 0;
      cancelAnimationFrame(frame);
      tryScroll();
    };

    tryScroll();
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return null;
}
