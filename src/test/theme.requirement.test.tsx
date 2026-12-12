import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle, NavigationThemeToggle } from "@/components/ThemeToggle";
import { THEME_KEY, themeBootstrap } from "@/lib/theme";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Visitors can switch between light and dark mode and keep their preference", () => {
  it("A new visitor sees light mode even when their device prefers dark mode", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    window.eval(themeBootstrap);
    render(<ThemeToggle />);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
  it("A visitor switches to dark mode and saves that choice", () => {
    window.eval(themeBootstrap);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
  it("A returning visitor gets their saved dark theme before page content renders", () => {
    localStorage.setItem(THEME_KEY, "dark");
    window.eval(themeBootstrap);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });
  it("A visitor can switch back to light mode and retain it on the next visit", () => {
    localStorage.setItem(THEME_KEY, "dark");
    window.eval(themeBootstrap);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    act(() => {
      window.eval(themeBootstrap);
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem(THEME_KEY)).toBe("light");
  });
  it("A visitor can still change themes when browser storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    window.eval(themeBootstrap);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
  it("A visitor finds the theme toggle in the shared navigation", () => {
    render(
      <>
        <nav aria-label="Main">
          <span data-theme-toggle />
        </nav>
        <NavigationThemeToggle />
      </>,
    );
    const button = screen.getByRole("button", { name: "Switch to dark mode" });
    expect(screen.getByRole("navigation", { name: "Main" })).toContainElement(button);
    fireEvent.click(button);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
