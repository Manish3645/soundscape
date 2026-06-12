import { motion } from "framer-motion";
import { Heart, Play, Pause, Plus } from "lucide-react";
import type { Song } from "@/lib/songs";
import { usePlayer } from "@/lib/store";
import { Cover } from "./Cover";
import { useState } from "react";
import { AddToPlaylistDialog } from "./AddToPlaylistDialog";

export function SongCard({ song, variant = "grid" }: { song: Song; variant?: "grid" | "row" }) {
  const { liked, toggleLike, playSong, queue, currentIndex, isPlaying, togglePlay } = usePlayer();
  const isCurrent = queue[currentIndex] === song.id;
  const isLiked = liked.includes(song.id);
  const [openAdd, setOpenAdd] = useState(false);

  if (variant === "row") {
    return (
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="glass glass-hover rounded-2xl p-3 flex items-center gap-4 cursor-pointer"
        onClick={() => (isCurrent ? togglePlay() : playSong(song.id))}
      >
        <Cover song={song} className="w-14 h-14 rounded-xl shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{song.title}</div>
          <div className="text-sm text-muted-foreground truncate">{song.artist} · {song.genre}</div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }} className="p-2 rounded-full hover:bg-white/10">
          <Heart className={`w-5 h-5 ${isLiked ? "fill-primary text-primary" : "text-foreground/70"}`} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); setOpenAdd(true); }} className="p-2 rounded-full hover:bg-white/10">
          <Plus className="w-5 h-5" />
        </button>
        <button onClick={(e) => { e.stopPropagation(); isCurrent ? togglePlay() : playSong(song.id); }}
          className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30">
          {isCurrent && isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>
        <AddToPlaylistDialog open={openAdd} onClose={() => setOpenAdd(false)} songId={song.id} />
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="glass rounded-3xl p-3 w-44 shrink-0 cursor-pointer group relative"
      onClick={() => (isCurrent ? togglePlay() : playSong(song.id))}
    >
      <div className="relative">
        <Cover song={song} className="w-full aspect-square rounded-2xl" />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={(e) => { e.stopPropagation(); isCurrent ? togglePlay() : playSong(song.id); }}
          className="absolute bottom-2 right-2 w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl shadow-primary/40 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {isCurrent && isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </motion.button>
      </div>
      <div className="mt-3 px-1">
        <div className="font-semibold truncate text-sm">{song.title}</div>
        <div className="text-xs text-muted-foreground truncate">{song.artist}</div>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }}
        className="absolute top-5 left-5 p-2 rounded-full glass-strong"
      >
        <Heart className={`w-4 h-4 ${isLiked ? "fill-primary text-primary" : "text-white"}`} />
      </button>
    </motion.div>
  );
}
