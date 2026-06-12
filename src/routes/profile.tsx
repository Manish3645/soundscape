import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Music2, Play, Disc3 } from "lucide-react";
import { usePlayer } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — SoundScape" }, { name: "description", content: "Your listening stats and account." }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { liked, playlists, totalPlays } = usePlayer();
  const stats = [
    { label: "Songs played", value: totalPlays, icon: Play, gradient: "var(--grad-aurora)" },
    { label: "Liked songs", value: liked.length, icon: Heart, gradient: "var(--grad-rose)" },
    { label: "Playlists", value: playlists.length, icon: Music2, gradient: "var(--grad-ocean)" },
  ];
  return (
    <main className="max-w-3xl mx-auto px-4 pt-10">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-3xl p-6 flex items-center gap-5 mb-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-xl" style={{ background: "var(--grad-aurora)" }}>JD</div>
        <div className="flex-1">
          <h1 className="text-2xl font-black">Jordan Doe</h1>
          <p className="text-muted-foreground text-sm">jordan@soundscape.app</p>
          <div className="mt-2 inline-flex items-center gap-1 text-xs glass rounded-full px-3 py-1"><Disc3 className="w-3 h-3 text-primary" />Premium member</div>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {stats.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-strong rounded-3xl p-5 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-50" style={{ background: s.gradient }} />
            <s.icon className="w-5 h-5 text-primary mb-2 relative" />
            <div className="text-3xl font-black relative">{s.value}</div>
            <div className="text-sm text-muted-foreground relative">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-3xl p-6">
        <h2 className="font-bold mb-3">About SoundScape</h2>
        <p className="text-sm text-muted-foreground">A premium AI-powered music streaming experience. Glassmorphism UI, smart mood playlists, real-time audio visualizer, and lightning-fast playback.</p>
      </div>
    </main>
  );
}
