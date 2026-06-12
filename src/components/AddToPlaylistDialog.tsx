import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePlayer } from "@/lib/store";
import { Plus, X } from "lucide-react";

export function AddToPlaylistDialog({ open, onClose, songId }: { open: boolean; onClose: () => void; songId: string }) {
  const { playlists, addToPlaylist, createPlaylist } = usePlayer();
  const [name, setName] = useState("");
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
            className="glass-strong rounded-3xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Add to playlist</h3>
              <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar mb-4">
              {playlists.map((p) => (
                <button key={p.id} onClick={() => { addToPlaylist(p.id, songId); onClose(); }}
                  className="w-full text-left glass rounded-xl px-4 py-3 hover:bg-white/10 transition">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.songIds.length} songs</div>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New playlist name"
                className="flex-1 glass rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50" />
              <button onClick={() => { if (name.trim()) { const id = createPlaylist(name.trim()); addToPlaylist(id, songId); onClose(); } }}
                className="px-4 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-1"><Plus className="w-4 h-4" />New</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
