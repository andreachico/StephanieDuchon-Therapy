import { useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useSectionLinks } from "@/hooks/use-section-scroll";

function MobileMenu() {
  const [open, setOpen] = useState(true);
  useSectionLinks();

  return (
    <>
      {open && <a href="#kontakt" onClick={() => setOpen(false)}>Kontakt</a>}
      <section id="kontakt">Kontakt section</section>
    </>
  );
}

describe("mobile section links", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("scrolls to the target even when clicking closes the menu", () => {
    vi.useFakeTimers();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<MobileMenu />);

    fireEvent.click(screen.getByRole("link", { name: "Kontakt" }));

    expect(screen.queryByRole("link", { name: "Kontakt" })).not.toBeInTheDocument();
    expect(scrollTo).not.toHaveBeenCalled();
    act(() => vi.runAllTimers());
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(window.location.hash).toBe("");
  });
});