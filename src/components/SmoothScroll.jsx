import Lenis from "lenis";
import { useEffect } from "react";

const easeOutExpo = (value) => Math.min(1, 1.001 - 2 ** (-10 * value));

export default function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      document.documentElement.dataset.lenis = "reduced";
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: easeOutExpo,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.15,
      infinite: false,
    });

    window.lenis = lenis;
    document.documentElement.dataset.lenis = "active";

    let frameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest?.("a[href*='#']");
      if (!anchor) return;

      const url = new URL(anchor.getAttribute("href"), window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.querySelector(url.hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        offset: -88,
        duration: 1.1,
      });
      window.history.pushState(null, "", url.hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener("click", handleAnchorClick);
      delete window.lenis;
      delete document.documentElement.dataset.lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
