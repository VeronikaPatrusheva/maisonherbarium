import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BackToTop } from "@/components/maison/BackToTop";

const TAB_NAME = "Back to the top of the page";

const setScroll = (y: number) =>
  Object.defineProperty(window, "scrollY", { value: y, configurable: true, writable: true });

const visibleTab = () => screen.getByRole("button", { name: TAB_NAME });

describe("Back to top", () => {
  afterEach(() => {
    setScroll(0);
    vi.restoreAllMocks();
  });

  it("stays out of the reader's way until the reader has scrolled past 450px", () => {
    setScroll(0);
    render(<BackToTop />);
    expect(screen.queryByRole("button", { name: TAB_NAME })).toBeNull();

    setScroll(450);
    fireEvent.scroll(window);
    expect(screen.queryByRole("button", { name: TAB_NAME })).toBeNull();

    setScroll(451);
    fireEvent.scroll(window);
    expect(visibleTab()).toHaveAttribute("tabindex", "0");

    setScroll(0);
    fireEvent.scroll(window);
    expect(screen.queryByRole("button", { name: TAB_NAME })).toBeNull();
  });

  it("goes back to the top of the page when pressed", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    setScroll(1200);
    render(<BackToTop />);

    fireEvent.click(visibleTab());

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
