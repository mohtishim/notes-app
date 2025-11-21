import React from "react";

export default function EmptyState({ onCreate }) {
  return (
    <div className="py-12 text-center glass rounded-2xl soft-card">
      <h3 className="text-lg font-semibold">No notes yet</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Create your first note — pin it, color it, and add tags.</p>
      <div className="mt-4">
        <button onClick={onCreate} className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-400 to-sky-400 text-white">Create note</button>
      </div>
    </div>
  );
}
