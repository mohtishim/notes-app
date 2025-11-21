import React, { useEffect, useState } from "react";

const COLOR_OPTIONS = ["note-color-0","note-color-1","note-color-2","note-color-3","note-color-4"];

export default function EditNoteDialog({ note, onClose, onUpdate }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [color, setColor] = useState(COLOR_OPTIONS[0]);

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setBody(note.body || "");
      setTags((note.tags || []).join(", "));
      setColor(note.color || COLOR_OPTIONS[0]);
    }
  }, [note]);

  if (!note) return null;

  const submit = (e) => {
    e.preventDefault();
    onUpdate(note.id, {
      title: title.trim(),
      body: body.trim(),
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      color,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <form onSubmit={submit} className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl p-5 soft-card z-10">
        <h3 className="text-lg font-semibold">Edit note</h3>

        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full mt-4 px-3 py-2 rounded-lg input-focus border glass" />

        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} className="w-full mt-3 px-3 py-2 rounded-lg input-focus border glass"></textarea>

        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <input value={tags} onChange={(e) => setTags(e.target.value)} className="flex-1 px-3 py-2 rounded-lg input-focus border glass" />

          <div className="flex gap-2 flex-wrap">
            {COLOR_OPTIONS.map((c) => (
              <button key={c} type="button" onClick={() => setColor(c)} className={`w-8 h-8 rounded-lg border ${color === c ? "ring-2 ring-indigo-400" : "border-white/30 dark:border-slate-700"} ${c}`} />
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-2xl">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-400 to-sky-400 text-white">Save</button>
        </div>
      </form>
    </div>
  );
}
