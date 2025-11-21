import React from "react";

export default function SearchBar({ value, onChange, onAdd }) {
  return (
    <div className="flex items-center gap-2 flex-1">
      <div className="flex items-center flex-1 glass rounded-2xl p-2">
        <svg className="w-5 h-5 text-slate-400 mr-2" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2"/></svg>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search notes, tags, text..."
          className="w-full bg-transparent placeholder:text-slate-400 text-slate-800 dark:text-slate-100 input-focus"
        />
      </div>
      <button onClick={onAdd} className="px-3 py-2 rounded-2xl glass soft-card">+ New</button>
    </div>
  );
}
