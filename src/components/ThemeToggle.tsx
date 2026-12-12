import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { THEME_KEY } from "@/lib/theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.dataset["theme"] === "dark");
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_KEY && event.key !== null) return;
      document.documentElement.dataset["theme"] = event.newValue === "dark" ? "dark" : "light";
      document.documentElement.style.colorScheme = document.documentElement.dataset["theme"];
    };
    sync();
    window.addEventListener("storage", onStorage);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <Button
      variant="ghost"
      size="icon"
      className="theme-toggle"
      aria-label={label}
      title={label}
      aria-pressed={dark}
      onClick={() => {
        const theme = dark ? "light" : "dark";
        document.documentElement.dataset["theme"] = theme;
        document.documentElement.style.colorScheme = theme;
        setDark(!dark);
        try {
          localStorage.setItem(THEME_KEY, theme);
        } catch {
          /* The toggle works without storage. */
        }
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        {dark ? (
          <>
            <path d="M12 6 18 12 12 18 6 12Z" />
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
          </>
        ) : (
          <>
            <path d="M18.5 15.5A8 8 0 0 1 8.5 5.5 8 8 0 1 0 18.5 15.5Z" />
            <path d="m17 3 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" />
          </>
        )}
      </svg>
    </Button>
  );
}

// Both the imported homepage and native About page expose the same navigation slot.
export function NavigationThemeToggle() {
  const [target, setTarget] = useState<Element | null>(null);
  useEffect(() => {
    const sync = () => setTarget(document.querySelector("[data-theme-toggle]"));
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });
    sync();
    return () => observer.disconnect();
  }, []);
  return target ? createPortal(<ThemeToggle />, target) : null;
}
