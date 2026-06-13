import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon } from "lucide-react";
import { SONGS } from "@/lib/songs";
import { SongCard } from "@/components/SongCard";

export const Route = createFileRoute("/search_backup")({
  head: () => ({ meta: [{ title: "Search — SoundScape" }, { name: "description", content: "Search songs, artists, genres, and moods." }] }),
  component: SearchPage,
});

const CHIPS = ["study", "workout", "relax", "party", "trending"];

function SearchPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return SONGS;
    return SONGS.filter((x) =>
      [x.title, x.artist, x.genre, x.mood].some((f) => f.toLowerCase().includes(s))
    );
  }, [q]);

  return (
    <main className="max-w-3xl mx-auto px-4 pt-10">
      <motion.h1 initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black tracking-tight mb-6 text-gradient">Search</motion.h1>
      <div className="glass-strong rounded-full flex items-center gap-3 px-5 py-4 mb-4 shadow-xl shadow-black/30">
        <SearchIcon className="w-5 h-5 text-muted-foreground" />
        <input
          autoFocus value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Songs, artists, genres, moods…"
          className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground text-base"
        />
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
        {CHIPS.map((c) => (
          <button key={c} onClick={() => setQ(c)}
            className="glass rounded-full px-4 py-1.5 text-sm capitalize whitespace-nowrap hover:bg-white/10">{c}</button>
        ))}
      </div>
      <div className="space-y-2">
        {results.map((s) => <SongCard key={s.id} song={s} variant="row" />)}
        {!results.length && <div className="text-center text-muted-foreground py-12">No results found.</div>}
      </div>
    </main>
  );
}
