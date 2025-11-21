import React, { useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import NoteCard from "../components/NoteCard";
import AddNoteDialog from "../components/AddNoteDialog";
import EditNoteDialog from "../components/EditNoteDialog";
import EmptyState from "../components/EmptyState";
import useLocalStorage from "../hooks/useLocalStorage";

const STORAGE_KEY = "notes_v1";
const COLORS = ["note-color-0","note-color-1","note-color-2","note-color-3","note-color-4"];

export default function NotesPage() {
  // All hooks at the top
  const [notes, setNotes, loaded] = useLocalStorage(STORAGE_KEY, []);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  /** CRUD */
  const addNote = (note) => {
    setNotes((prev) => [
      {
        ...note,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        editedAt: Date.now(),
        pinned: false,
      },
      ...prev,
    ]);
  };

  const updateNote = (id, patch) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...patch, editedAt: Date.now() } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned } : n
      )
    );
  };

  /** Collect all tags */
  const allTags = useMemo(() => {
    const s = new Set();
    notes.forEach((n) => (n.tags || []).forEach((t) => s.add(t)));
    return [...s];
  }, [notes]);

  /** Filtering */
  const filtered = useMemo(() => {
    if (!loaded) return [];

    let res = [...notes];

    if (query.trim()) {
      const q = query.toLowerCase();
      res = res.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.body.toLowerCase().includes(q) ||
          (n.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }

    if (activeTag) {
      res = res.filter((n) => (n.tags || []).includes(activeTag));
    }

    // pinned first
    res.sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) ||
        b.editedAt - a.editedAt
    );

    return res;
  }, [notes, query, activeTag, loaded]);

  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);

  /** -------------------------
   * SAFE CONDITIONAL RENDER
   * ------------------------- */
  if (!loaded) {
    return (
      <main className="mt-10 text-center text-slate-500 dark:text-slate-400">
        Loading…
      </main>
    );
  }

  return (
    <main className="mt-6">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <div className="flex-1">
          {/* Search / new */}
          <div className="flex items-center gap-3 flex-wrap">
            <SearchBar value={query} onChange={setQuery} onAdd={() => setAddOpen(true)} />
            <button
              onClick={() => setAddOpen(true)}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-400 to-sky-400 text-white shadow-sm"
            >
              New note
            </button>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-3 py-1 rounded-full text-sm ${
                !activeTag
                  ? "bg-gradient-to-r from-indigo-400 to-sky-400 text-white"
                  : "glass text-slate-600 dark:text-slate-300"
              }`}
            >
              All
            </button>

            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeTag === tag
                    ? "bg-gradient-to-r from-indigo-400 to-sky-400 text-white"
                    : "glass text-slate-600 dark:text-slate-300"
                }`}
              >
                #{tag}
              </button>
            ))}

            <div className="ml-auto text-sm text-slate-500 dark:text-slate-400">
              Total: <strong>{notes.length}</strong>
            </div>
          </div>

          {/* Notes */}
          <section className="mt-5 space-y-4">
            {filtered.length === 0 ? (
              <EmptyState onCreate={() => setAddOpen(true)} />
            ) : (
              <>
                {pinned.length > 0 && (
                  <>
                    <h3 className="text-sm text-slate-500 dark:text-slate-400 mb-2">Pinned</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pinned.map((n) => (
                        <NoteCard
                          key={n.id}
                          note={n}
                          onEdit={() => setEditing(n)}
                          onDelete={() => deleteNote(n.id)}
                          onTogglePin={() => togglePin(n.id)}
                        />
                      ))}
                    </div>
                  </>
                )}

                <h3 className="text-sm text-slate-500 dark:text-slate-400 mb-2">Notes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {others.map((n) => (
                    <NoteCard
                      key={n.id}
                      note={n}
                      onEdit={() => setEditing(n)}
                      onDelete={() => deleteNote(n.id)}
                      onTogglePin={() => togglePin(n.id)}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        </div>

        {/* Palette */}
        <aside className="w-full md:w-64">
          <div className="glass soft-card p-4">
            <h4 className="text-sm font-medium mb-2">Palette</h4>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((c) => (
                <div key={c} className={`w-9 h-9 rounded-lg border border-white/40 dark:border-slate-700 ${c}`} />
              ))}
            </div>
          </div>
        </aside>
      </div>

      <AddNoteDialog open={addOpen} onClose={() => setAddOpen(false)} onCreate={addNote} />
      <EditNoteDialog
        note={editing}
        onClose={() => setEditing(null)}
        onUpdate={updateNote}
      />
    </main>
  );
}
