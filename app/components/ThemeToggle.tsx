"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("koptum-theme", theme); } catch { /* Theme still works when storage is unavailable. */ }
  }
  return <button className="theme-toggle" onClick={toggleTheme}>
    <span className="theme-to-dark">☾ <span>Tema gelap</span></span>
    <span className="theme-to-light">☀ <span>Tema terang</span></span>
  </button>;
}
