import React from "react";
import ThemeToggle from "./ThemeToggle";

export default function Header({ theme, setTheme }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-sky-400">Notes & Breeze</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Cute, pastel, and organized — pin, tag and color your notes.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm glass soft-card border border-white/40 dark:border-slate-700">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-xs text-slate-600 dark:text-slate-300">All changes saved locally</span>
        </div>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </header>
  );
}
