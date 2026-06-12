import type { Song } from "@/lib/songs";
import { SongCard } from "./SongCard";

export function Row({ title, emoji, songs }: { title: string; emoji?: string; songs: Song[] }) {
  if (!songs.length) return null;
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold mb-3 px-1 flex items-center gap-2">
        {emoji && <span>{emoji}</span>}
        <span>{title}</span>
      </h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
        {songs.map((s) => <SongCard key={s.id} song={s} />)}
      </div>
    </section>
  );
}
