import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon } from "lucide-react";
import { searchSongs } from "@/services/deezer";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — SoundScape" },
      {
        name: "description",
        content: "Search songs, artists, genres, and moods.",
      },
    ],
  }),
  component: SearchPage,
});

const CHIPS = ["arijit singh", "ed sheeran", "alan walker", "eminem"];

function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    loadSongs("arijit singh");
  }, []);

  async function loadSongs(query: string) {
    try {
      const songs = await searchSongs(query);
      setResults(songs);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 pt-10">
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-black tracking-tight mb-6 text-gradient"
      >
        Search
      </motion.h1>

      <div className="glass-strong rounded-full flex items-center gap-3 px-5 py-4 mb-4 shadow-xl shadow-black/30">
        <SearchIcon className="w-5 h-5 text-muted-foreground" />

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              loadSongs(q);
            }
          }}
          placeholder="Search artists..."
          className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground text-base"
        />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
        {CHIPS.map((c) => (
          <button
            key={c}
            onClick={() => {
              setQ(c);
              loadSongs(c);
            }}
            className="glass rounded-full px-4 py-1.5 text-sm capitalize whitespace-nowrap hover:bg-white/10"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {results.map((song) => (
          <div
            key={song.id}
            className="glass p-4 rounded-xl flex gap-4 items-center"
          >
            <img
              src={song.image}
              alt={song.title}
              className="w-16 h-16 rounded-lg"
            />

            <div className="flex-1">
              <h3 className="font-bold">{song.title}</h3>

              <p className="text-sm text-muted-foreground">
                {song.artist}
              </p>

              <audio controls className="mt-2 w-full">
                <source src={song.preview} type="audio/mpeg" />
              </audio>
            </div>
          </div>
        ))}

        {!results.length && (
          <div className="text-center text-muted-foreground py-12">
            No songs found.
          </div>
        )}
      </div>
    </main>
  );
}

export default SearchPage;