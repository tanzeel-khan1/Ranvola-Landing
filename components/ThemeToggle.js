"use client";

import { LuSun, LuMoon } from "react-icons/lu";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("rv-theme", next); } catch (e) {}
  }

  return (
    <button className="tg" onClick={toggle} aria-label="Switch between dark and light mode" title="Switch theme">
      <LuSun className="sun" aria-hidden="true" />
      <LuMoon className="moon" aria-hidden="true" />
    </button>
  );
}
