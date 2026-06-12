import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, BookOpen, Dumbbell, Waves, PartyPopper, Play } from "lucide-react";
import { byMood, type Mood } from "@/lib/songs";
import { usePlayer } from "@/lib/store";
import { SongCard } from "@/components/SongCard";

export const Route = createFileRoute("/smart")({
  head: () => ({ meta: [{ title: "Smart Playlists — SoundScape" }, { name: "description", content: "AI-generated mood playlists: study, workout, relax, party." }] }),
  component: SmartPage,
});

const MOODS: { id: Mood; label: string; emoji: string; icon: any; gradient: string; desc: string }[] = [
  { id: "study", label: "Study", emoji: "📚", icon: BookOpen, gradient: "var(--grad-night)", desc: "Lo-fi & ambient focus" },
  { id: "workout", label: "Workout", emoji: "💪", icon: Dumbbell, gradient: "var(--grad-fire)", desc: "High-energy beats" },
  { id: "relax", label: "Relax", emoji: "😌", icon: Waves, gradient: "var(--grad-ocean)", desc: "Calm & chill vibes" },
  { id: "party", label: "Party", emoji: "🎉", icon: PartyPopper, gradient: "var(--grad-aurora)", desc: "Dance-floor anthems" },
];

function SmartPage() {
  const [active, setActive] = useState<Mood | null>(null);
  const { playQueue } = usePlayer();
  const songs = active ? byMood(active).sort(() => Math.random() - 0.5) : [];

  return (
    <main className="max-w-5xl mx-auto px-4 pt-10">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><Sparkles className="w-4 h-4 text-primary" />AI-curated</div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gradient">Smart Playlists</h1>
        <p className="text-muted-foreground mt-2">Pick a mood — we'll build a playlist instantly.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {MOODS.map((m, i) => (
          <motion.button
            key={m.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.98 }}
            onClick={() => setActive(m.id)}
            className="glass-strong rounded-3xl p-6 text-left relative overflow-hidden group"
          >
            <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: m.gradient }} />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-60" style={{ background: m.gradient }} />
            <div className="relative">
              <div className="text-5xl mb-3">{m.emoji}</div>
              <div className="text-2xl font-bold">{m.label}</div>
              <div className="text-sm text-muted-foreground">{m.desc}</div>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary">
                Generate <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.section
            key={active}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="glass-strong rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Generated for you</div>
                <h2 className="text-2xl font-bold capitalize">{active} Playlist</h2>
              </div>
              <button onClick={() => playQueue(songs.map((s) => s.id))} className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 font-semibold flex items-center gap-2 shadow-lg shadow-primary/30">
                <Play className="w-4 h-4" />Play all
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-2 px-2">
              {songs.map((s) => <SongCard key={s.id} song={s} />)}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
