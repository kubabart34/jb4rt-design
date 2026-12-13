"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cx } from "./cx.js";
import { IconButton } from "./IconButton.js";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export type ThemeToggleProps = {
  storageKey?: string;
  label?: string;
  glass?: boolean;
  className?: string;
};

export function ThemeToggle({ storageKey = "jb-theme", label = "Zmień motyw", glass = true, className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
  }, []);

  function toggle() {
    const next: Theme = (theme ?? currentTheme()) === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage can be unavailable (private mode); the theme still switches for this page.
    }
    setTheme(next);
  }

  return (
    <IconButton
      icon={theme === "light" ? Moon : Sun}
      label={label}
      glass={glass}
      className={cx(className)}
      onClick={toggle}
    />
  );
}
