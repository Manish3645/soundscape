export type Mood = "study" | "workout" | "relax" | "party" | "trending";

export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  mood: Mood;
  audioUrl: string;
  gradient: string; // CSS gradient for cover
  duration?: number;
}

const audio = (n: number) =>
  `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;

const G = {
  aurora: "var(--grad-aurora)",
  sunset: "var(--grad-sunset)",
  ocean: "var(--grad-ocean)",
  night: "var(--grad-night)",
  fire: "var(--grad-fire)",
  forest: "var(--grad-forest)",
  violet: "var(--grad-violet)",
  peach: "var(--grad-peach)",
  rose: "var(--grad-rose)",
  mint: "var(--grad-mint)",
  cosmic: "var(--grad-cosmic)",
  neon: "var(--grad-neon)",
};

export const SONGS: Song[] = [
  // Study
  { id: "s1", title: "Focus Flow", artist: "Lumen", genre: "Lo-fi", mood: "study", audioUrl: audio(1), gradient: G.night },
  { id: "s2", title: "Deep Work", artist: "Kairo", genre: "Ambient", mood: "study", audioUrl: audio(2), gradient: G.violet },
  { id: "s3", title: "Night Focus", artist: "Aria Vale", genre: "Lo-fi", mood: "study", audioUrl: audio(3), gradient: G.cosmic },
  // Workout
  { id: "w1", title: "Gym Energy", artist: "Volt", genre: "EDM", mood: "workout", audioUrl: audio(4), gradient: G.fire },
  { id: "w2", title: "Power Run", artist: "Pulse", genre: "House", mood: "workout", audioUrl: audio(5), gradient: G.rose },
  { id: "w3", title: "Beast Mode", artist: "Ironside", genre: "Trap", mood: "workout", audioUrl: audio(6), gradient: G.sunset },
  // Relax
  { id: "r1", title: "Ocean Breeze", artist: "Suno", genre: "Chillwave", mood: "relax", audioUrl: audio(7), gradient: G.ocean },
  { id: "r2", title: "Calm Waves", artist: "Mira", genre: "Ambient", mood: "relax", audioUrl: audio(8), gradient: G.mint },
  { id: "r3", title: "Sunset Chill", artist: "Halo", genre: "Chillhop", mood: "relax", audioUrl: audio(9), gradient: G.peach },
  // Party
  { id: "p1", title: "Neon Lights", artist: "Vexa", genre: "Synthwave", mood: "party", audioUrl: audio(10), gradient: G.neon },
  { id: "p2", title: "Midnight Dance", artist: "Aurora", genre: "House", mood: "party", audioUrl: audio(11), gradient: G.aurora },
  { id: "p3", title: "Weekend Rush", artist: "Echo Wave", genre: "EDM", mood: "party", audioUrl: audio(12), gradient: G.fire },
  // Trending
  { id: "t1", title: "Skyfall Drive", artist: "Nova", genre: "Pop", mood: "trending", audioUrl: audio(13), gradient: G.cosmic },
  { id: "t2", title: "Velvet Hour", artist: "Lyra", genre: "Indie", mood: "trending", audioUrl: audio(14), gradient: G.violet },
  { id: "t3", title: "Glass Hearts", artist: "Phase", genre: "Electronic", mood: "trending", audioUrl: audio(15), gradient: G.rose },
  { id: "t4", title: "Solar Tide", artist: "Kestrel", genre: "Alt", mood: "trending", audioUrl: audio(16), gradient: G.forest },
];

export const byMood = (m: Mood) => SONGS.filter((s) => s.mood === m);
export const findSong = (id: string) => SONGS.find((s) => s.id === id);
