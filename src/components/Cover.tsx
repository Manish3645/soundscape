import type { Song } from "@/lib/songs";

export function Cover({ song, className = "", spinning = false }: { song: Song; className?: string; spinning?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden ${className} ${spinning ? "animate-spin-slow" : ""}`}
      style={{ background: song.gradient }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-white/90 font-black text-2xl tracking-tighter drop-shadow-lg">
          {song.title.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </div>
      </div>
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20 blur-2xl" />
    </div>
  );
}
