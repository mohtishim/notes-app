import React from "react";

export default function ThemeToggle({ theme, setTheme }) {
  const opts = [
    { key: "light", label: "Light" },
    { key: "dark", label: "Dark" },
    { key: "system", label: "System" },
  ];
  return (
    <div className="p-1 rounded-full glass soft-card flex">
      {opts.map(o => (
        <button
          key={o.key}
          onClick={() => setTheme(o.key)}
          className={`px-3 py-1 rounded-full text-sm transition ${theme === o.key ? "bg-gradient-to-r from-indigo-400 to-sky-400 text-white" : "text-slate-600 dark:text-slate-300"}`}
          aria-pressed={theme === o.key}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
