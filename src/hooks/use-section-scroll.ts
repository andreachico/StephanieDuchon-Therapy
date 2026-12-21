import { useEffect } from "react";

export function useSectionLinks() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    const onAnchorClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const targetId = anchor?.hash.slice(1);
      if (!targetId) return;
      const target = document.getElementById(decodeURIComponent(targetId));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
      }
      // Wait until the mobile menu has closed before starting the page scroll.
      // Removing the focused menu link during a smooth scroll can cancel it.
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrollTimer = undefined;
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
      }, 0);
    };

    // Handle the link before React closes and unmounts the mobile menu.
    document.addEventListener("click", onAnchorClick, true);

    return () => {
      document.removeEventListener("click", onAnchorClick, true);
      clearTimeout(scrollTimer);
    };
  }, []);
}