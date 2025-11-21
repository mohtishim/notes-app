import React from "react";

export default function NoteCard({ note, onEdit, onDelete, onTogglePin, onUpdate }) {
  const { title, body, tags = [], pinned, color } = note;

  return (
    <article
      className={`glass rounded-2xl soft-card p-4 border border-white/30 dark:border-slate-700 overflow-hidden ${color || ""}`}
      role="article"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-3">
        <div className="flex-1">
          <div className="flex items-start gap-2">
            <h4 className={`text-sm font-semibold ${pinned ? "text-indigo-700 dark:text-indigo-300" : "text-slate-800 dark:text-slate-100"}`}>
              {title || "Untitled"}
            </h4>
            {pinned && <span className="ml-1 text-xs text-indigo-500">📌</span>}
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 mt-2 line-clamp-6 break-words">{body || "—"}</p>

          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {tags.map(t => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">#{t}</span>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0 flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={onTogglePin}
              className="w-8 h-8 rounded-full flex items-center justify-center btn-focus border border-white/40 dark:border-slate-700"
              aria-label={pinned ? "Unpin note" : "Pin note"}
              title={pinned ? "Unpin" : "Pin"}
            >
              {pinned ? "★" : "☆"}
            </button>
            <div className="hidden sm:flex flex-col gap-1">
              <button onClick={onEdit} className="text-xs px-2 py-1 rounded-md bg-white/70 dark:bg-slate-800/60">Edit</button>
              <button onClick={onDelete} className="text-xs px-2 py-1 rounded-md text-rose-500">Delete</button>
            </div>
          </div>

          <div className="text-xs text-slate-400 mt-2">
            {new Date(note.editedAt || note.createdAt).toLocaleString()}
          </div>

          {/* small-screen actions */}
          <div className="mt-2 sm:hidden flex gap-2">
            <button onClick={onEdit} className="text-xs px-2 py-1 rounded-md bg-white/70 dark:bg-slate-800/60">Edit</button>
            <button onClick={onDelete} className="text-xs px-2 py-1 rounded-md text-rose-500">Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}
