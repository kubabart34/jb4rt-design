"use client";
import { jsx } from "react/jsx-runtime";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cx } from "./cx.js";
import { IconButton } from "./IconButton.js";
function themeInitScript(storageKey = "jb-theme") {
  return `try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
}
function currentTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
function ThemeToggle({ storageKey = "jb-theme", label = "Zmie\u0144 motyw", glass = true, className }) {
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    setTheme(currentTheme());
  }, []);
  function toggle() {
    const next = (theme ?? currentTheme()) === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
    }
    setTheme(next);
  }
  return /* @__PURE__ */ jsx(
    IconButton,
    {
      icon: theme === "light" ? Moon : Sun,
      label,
      glass,
      className: cx(className),
      onClick: toggle
    }
  );
}
export {
  ThemeToggle,
  themeInitScript
};
