import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music2, Clock, Plus, Trash2, Edit3, Play } from "lucide-react";
import { usePlayer } from "@/lib/store";
import { findSong } from "@/lib/songs";
import { SongCard } from "@/components/SongCard";
import { Cover } from "@/components/Cover";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [{ title: "Library — SoundScape" }, { name: "description", content: "Your liked songs, playlists, and recently played." }] }),
  component: LibraryPage,
});

function LibraryPage() {
  const { liked, recent, playlists, createPlaylist, deletePlaylist, renamePlaylist, playQueue } = usePlayer();
  const [tab, setTab] = useState<"liked" | "playlists" | "recent">("liked");
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const likedSongs = liked.map(findSong).filter(Boolean) as ReturnType<typeof findSong>[];
  const recentSongs = recent.map(findSong).filter(Boolean);

  return (
    <main className="max-w-4xl mx-auto px-4 pt-10">
      <motion.h1 initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black tracking-tight mb-6 text-gradient">Your Library</motion.h1>

      <div className="glass rounded-full p-1 inline-flex mb-6">
        {[
          { id: "liked", icon: Heart, label: `Liked (${liked.length})` },
          { id: "playlists", icon: Music2, label: `Playlists (${playlists.length})` },
          { id: "recent", icon: Clock, label: "Recent" },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id as any)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${tab === t.id ? "bg-primary text-primary-foreground" : "text-foreground/70"}`}>
            <t.icon className="w-4 h-4" />{t.label}
          </button>
        ))}
      </div>

      {tab === "liked" && (
        <div className="space-y-2">
          {likedSongs.length === 0 ? (
            <div className="glass rounded-3xl p-10 text-center text-muted-foreground">
              <Heart className="w-10 h-10 mx-auto mb-2 opacity-50" />
              No liked songs yet. Tap the heart on any song.
            </div>
          ) : likedSongs.map((s) => s && <SongCard key={s.id} song={s} variant="row" />)}
        </div>
      )}

      {tab === "playlists" && (
        <div>
          <div className="glass rounded-full flex items-center gap-2 p-2 mb-4">
            <input value={newName} onChange={(e) => setNewName(e.target.value)}
              placeholder="New playlist name" className="flex-1 bg-transparent outline-none px-3 text-sm" />
            <button onClick={() => { if (newName.trim()) { createPlaylist(newName.trim()); setNewName(""); } }}
              className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium flex items-center gap-1"><Plus className="w-4 h-4" />Create</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {playlists.map((p) => {
              const ps = p.songIds.map(findSong).filter(Boolean);
              const cover = ps[0];
              return (
                <motion.div key={p.id} whileHover={{ y: -3 }} className="glass rounded-2xl p-4 flex gap-3">
                  {cover ? <Cover song={cover as any} className="w-16 h-16 rounded-xl shrink-0" /> :
                    <div className="w-16 h-16 rounded-xl glass-strong flex items-center justify-center"><Music2 className="w-6 h-6 text-muted-foreground" /></div>}
                  <div className="flex-1 min-w-0">
                    {editingId === p.id ? (
                      <input value={editName} onChange={(e) => setEditName(e.target.value)}
                        onBlur={() => { if (editName.trim()) renamePlaylist(p.id, editName.trim()); setEditingId(null); }}
                        autoFocus className="bg-transparent border-b border-white/20 outline-none font-semibold" />
                    ) : (
                      <div className="font-semibold truncate">{p.name}</div>
                    )}
                    <div className="text-xs text-muted-foreground">{p.songIds.length} songs</div>
                    <div className="flex gap-1 mt-2">
                      <button disabled={!ps.length} onClick={() => playQueue(p.songIds)} className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs flex items-center gap-1 disabled:opacity-40"><Play className="w-3 h-3" />Play</button>
                      <button onClick={() => { setEditingId(p.id); setEditName(p.name); }} className="rounded-full glass px-2 py-1"><Edit3 className="w-3 h-3" /></button>
                      <button onClick={() => deletePlaylist(p.id)} className="rounded-full glass px-2 py-1 text-destructive"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "recent" && (
        <div className="space-y-2">
          {recentSongs.length === 0 ? (
            <div className="glass rounded-3xl p-10 text-center text-muted-foreground">Nothing played yet.</div>
          ) : recentSongs.map((s) => s && <SongCard key={s.id} song={s} variant="row" />)}
        </div>
      )}
    </main>
  );
}
