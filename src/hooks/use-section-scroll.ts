import { useEffect } from "react";

const SLIDE_DURATION = 900;
const WHEEL_THRESHOLD = 8;
const TOUCH_THRESHOLD = 24;
const INPUT_COOLDOWN = 350;

export function useSectionScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame: number | undefined;
    let isAnimating = false;
    let inputCooldown: ReturnType<typeof setTimeout> | undefined;
    let wheelResetTimer: ReturnType<typeof setTimeout> | undefined;
    let anchorNavigationTimer: ReturnType<typeof setTimeout> | undefined;
    let anchorNavigationTarget: HTMLElement | null = null;
    let accumulatedWheelDelta = 0;
    let touchStart: { x: number; y: number } | undefined;
    let touchHandled = false;

    const getTargets = () => [
      ...document.querySelectorAll<HTMLElement>(".page-sections > section"),
      ...Array.from(document.querySelectorAll<HTMLElement>(".page-footer")),
    ];

    const cancelAnimation = () => {
      if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
      animationFrame = undefined;
      isAnimating = false;
      document.documentElement.classList.remove("section-sliding");
    };

    const navigateOneSection = (direction: 1 | -1) => {
      if (isAnimating) return;

      const targets = getTargets();
      if (!targets.length) return;

      const currentY = Math.max(0, window.scrollY);
      const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const currentIndex = maxScrollY - currentY <= 1
        ? targets.length - 1
        : targets.reduce((nearest, target, index) => {
        const nearestDistance = Math.abs(targets[nearest].getBoundingClientRect().top);
        const distance = Math.abs(target.getBoundingClientRect().top);
        return distance < nearestDistance ? index : nearest;
      }, 0);
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= targets.length) return;

      const targetY = Math.min(
        Math.max(0, targets[nextIndex].getBoundingClientRect().top + currentY),
        maxScrollY,
      );
      if (Math.abs(targetY - currentY) < 1) return;

      if (reducedMotion.matches) {
        window.scrollTo(0, targetY);
        return;
      }

      isAnimating = true;
      document.documentElement.classList.add("section-sliding");
      let startTime: number | undefined;
      const animate = (time: number) => {
        startTime ??= time;
        const progress = Math.min((time - startTime) / SLIDE_DURATION, 1);
        const eased = progress < 0.5
          ? 4 * progress ** 3
          : 1 - (-2 * progress + 2) ** 3 / 2;
        window.scrollTo(0, currentY + (targetY - currentY) * eased);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          animationFrame = undefined;
          document.documentElement.classList.remove("section-sliding");
          inputCooldown = setTimeout(() => {
            isAnimating = false;
          }, INPUT_COOLDOWN);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const finishAnchorNavigation = () => {
      clearTimeout(anchorNavigationTimer);
      anchorNavigationTimer = undefined;
      anchorNavigationTarget = null;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;
      event.preventDefault();
      if (anchorNavigationTarget) return;
      if (isAnimating) return;

      accumulatedWheelDelta += event.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        accumulatedWheelDelta = 0;
      }, 120);

      if (Math.abs(accumulatedWheelDelta) >= WHEEL_THRESHOLD) {
        const direction = accumulatedWheelDelta > 0 ? 1 : -1;
        accumulatedWheelDelta = 0;
        clearTimeout(wheelResetTimer);
        navigateOneSection(direction);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (anchorNavigationTarget) finishAnchorNavigation();
      const touch = event.touches[0];
      if (!touch) return;
      touchStart = { x: touch.clientX, y: touch.clientY };
      touchHandled = false;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch || !touchStart || touchHandled) return;

      const deltaX = touch.clientX - touchStart.x;
      const deltaY = touch.clientY - touchStart.y;
      if (Math.abs(deltaY) < TOUCH_THRESHOLD || Math.abs(deltaY) <= Math.abs(deltaX)) return;

      // Take over vertical swipes entirely, including at the page edges, so
      // native mobile rubber-band bounce can never trigger a false section jump.
      event.preventDefault();
      touchHandled = true;
      if (!isAnimating) navigateOneSection(deltaY < 0 ? 1 : -1);
    };

    const onTouchEnd = () => {
      touchStart = undefined;
      touchHandled = false;
    };

    const onAnchorClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const targetId = anchor?.hash.slice(1);
      if (!targetId) return;
      const target = document.getElementById(decodeURIComponent(targetId));
      if (!target) return;

      event.preventDefault();
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      finishAnchorNavigation();
      anchorNavigationTarget = target;
      anchorNavigationTimer = setTimeout(finishAnchorNavigation, 3000);
      clearTimeout(inputCooldown);
      cancelAnimation();
      isAnimating = false;
      target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    };

    const onScrollEnd = () => {
      if (!anchorNavigationTarget) return;
      const targetTop = anchorNavigationTarget.getBoundingClientRect().top;
      if (Math.abs(targetTop) <= 2) finishAnchorNavigation();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) return;

      const direction = ["ArrowDown", "PageDown"].includes(event.key)
        ? 1
        : ["ArrowUp", "PageUp"].includes(event.key)
          ? -1
          : 0;
      if (!direction) return;

      event.preventDefault();
      if (anchorNavigationTarget) finishAnchorNavigation();
      navigateOneSection(direction);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelAnimation();
      clearTimeout(inputCooldown);
      clearTimeout(wheelResetTimer);
      clearTimeout(anchorNavigationTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);
}