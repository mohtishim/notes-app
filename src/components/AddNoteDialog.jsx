import React, { useState } from "react";

const COLOR_OPTIONS = ["note-color-0","note-color-1","note-color-2","note-color-3","note-color-4"];

export default function AddNoteDialog({ open, onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [color, setColor] = useState(COLOR_OPTIONS[0]);

  const reset = () => {
    setTitle("");
    setBody("");
    setTags("");
    setColor(COLOR_OPTIONS[0]);
  };

  const submit = (e) => {
    e.preventDefault();
    onCreate({
      title: title.trim(),
      body: body.trim(),
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      color,
    });
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      <div className="absolute inset-0 bg-black/40" onClick={() => { reset(); onClose(); }} />

      <form
        onSubmit={submit}
        className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl p-5 soft-card z-10"
      >
        <h3 className="text-lg font-semibold">Create new note</h3>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full mt-4 px-3 py-2 rounded-lg input-focus border glass"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write something..."
          rows={6}
          className="w-full mt-3 px-3 py-2 rounded-lg input-focus border glass"
        />

        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="tags (comma separated)"
            className="flex-1 px-3 py-2 rounded-lg input-focus border glass"
          />

          <div className="flex gap-2 flex-wrap">
            {COLOR_OPTIONS.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-lg border ${
                  color === c ? "ring-2 ring-indigo-400" : "border-white/30 dark:border-slate-700"
                } ${c}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={() => { reset(); onClose(); }} className="px-4 py-2 rounded-2xl">Cancel</button>

          <button type="submit" className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-400 to-sky-400 text-white">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
