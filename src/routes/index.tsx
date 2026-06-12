import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Row } from "@/components/Row";
import { byMood, SONGS, findSong } from "@/lib/songs";
import { usePlayer } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SoundScape — Home" },
      { name: "description", content: "Discover trending songs, mood mixes, and smart playlists on SoundScape." },
    ],
  }),
  component: Home,
});

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 18) return "Good Afternoon";
  return "Good Evening";
}

function Home() {
  const recent = usePlayer((s) => s.recent);
  const recentSongs = recent.map(findSong).filter(Boolean) as typeof SONGS;
  const [greet, setGreet] = useState("Welcome");

  useEffect(() => {
    setGreet(greeting());
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 pt-10">
      <motion.header
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-muted-foreground text-sm">{greet} 👋</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gradient">Welcome Back</h1>
      </motion.header>

      <Row title="Trending Songs" emoji="🔥" songs={byMood("trending")} />
      <Row title="Study Mix" emoji="📚" songs={byMood("study")} />
      <Row title="Workout Mix" emoji="💪" songs={byMood("workout")} />
      <Row title="Relax Mix" emoji="😌" songs={byMood("relax")} />
      <Row title="Party Mix" emoji="🎉" songs={byMood("party")} />
      {recentSongs.length > 0 && <Row title="Recently Played" emoji="🕒" songs={recentSongs} />}
    </main>
  );
}
