import { useEffect } from "react";

const SETTLE_DELAY = 140;
const SLIDE_DURATION = 850;

export function useSectionScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let frame: number | undefined;
    let pointerDown = false;
    let animating = false;
    let gestureStart: number | undefined;

    const cancelSlide = () => {
      clearTimeout(timer);
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      animating = false;
      document.documentElement.classList.remove("section-sliding");
    };

    const settle = () => {
      if (motionPreference.matches || pointerDown || gestureStart === undefined) return;
      const startY = gestureStart;
      gestureStart = undefined;
      // Avoid moving keyboard focus out of view while navigating controls.
      if (document.activeElement !== document.body && document.activeElement?.matches(":focus-visible")) return;

      const sections = Array.from(document.querySelectorAll<HTMLElement>(".page-sections > section"));
      if (sections.length === 0) return;
      const scrollY = window.scrollY;
      const distance = scrollY - startY;
      if (Math.abs(distance) < 1) return;
      const viewportHeight = window.innerHeight;
      const bounds = sections.map((section) => ({
        top: section.getBoundingClientRect().top + scrollY,
        height: section.offsetHeight,
      }));

      const currentIndex = bounds.reduce((index, section, i) =>
        section.top <= startY + 1 ? i : index, 0);
      const current = bounds[currentIndex];
      const lastReadablePosition = current.top + current.height - viewportHeight;

      // Allow scrolling through content that is taller than the viewport.
      if (current.height > viewportHeight && scrollY > current.top && scrollY < lastReadablePosition) return;

      let target: number;
      if (distance > 0) {
        target = bounds[currentIndex + 1]?.top ?? document.documentElement.scrollHeight - viewportHeight;
      } else {
        target = startY > current.top + 1 ? current.top : bounds[Math.max(0, currentIndex - 1)].top;
      }
      if (Math.abs(target - scrollY) < 1) return;

      animating = true;
      document.documentElement.classList.add("section-sliding");
      let start: number | undefined;
      const slide = (time: number) => {
        start ??= time;
        const progress = Math.min((time - start) / SLIDE_DURATION, 1);
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
        window.scrollTo(0, scrollY + (target - scrollY) * eased);
        if (progress < 1) {
          frame = requestAnimationFrame(slide);
        } else {
          frame = undefined;
          animating = false;
          document.documentElement.classList.remove("section-sliding");
        }
      };
      frame = requestAnimationFrame(slide);
    };

    const scheduleSettle = () => {
      if (animating || motionPreference.matches || gestureStart === undefined) return;
      clearTimeout(timer);
      timer = setTimeout(settle, SETTLE_DELAY);
    };
    const beginGesture = () => {
      if (!motionPreference.matches && gestureStart === undefined) gestureStart = window.scrollY;
    };
    const onPointerDown = (event: PointerEvent) => {
      pointerDown = true;
      cancelSlide();
      gestureStart = undefined;
      if (event.pointerType === "touch" || event.pointerType === "pen") beginGesture();
    };
    const onPointerUp = () => {
      pointerDown = false;
      scheduleSettle();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;
      cancelSlide();
      beginGesture();
      scheduleSettle();
    };
    const onTouchStart = () => {
      cancelSlide();
      beginGesture();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      cancelSlide();
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) {
        beginGesture();
        scheduleSettle();
      }
    };
    const onMotionChange = () => {
      cancelSlide();
      gestureStart = undefined;
    };

    window.addEventListener("scroll", scheduleSettle, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    motionPreference.addEventListener("change", onMotionChange);

    return () => {
      cancelSlide();
      window.removeEventListener("scroll", scheduleSettle);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      motionPreference.removeEventListener("change", onMotionChange);
    };
  }, []);
}