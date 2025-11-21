import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import NotesPage from "./pages/NotesPage";

const THEME_KEY = "theme_v1";

export default function App() {
  const [theme, setTheme] = useState("system"); // 'light' | 'dark' | 'system'

  useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored) setTheme(stored);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
    const root = document.documentElement;
    if (theme === "system") {
      const isDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", isDark);
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-900 dark:via-slate-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <div className="glass soft-card border border-white/40 dark:border-slate-800 p-4 md:p-6">
          <Header theme={theme} setTheme={setTheme} />
          <NotesPage />
        </div>
        <footer className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Built with pastel gradients ✨ glassy cards ✨ localStorage persistence
        </footer>
      </div>
    </div>
  );
}
