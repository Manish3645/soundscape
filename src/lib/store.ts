import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SONGS, type Song } from "./songs";

interface Playlist {
  id: string;
  name: string;
  songIds: string[];
}

interface State {
  // Player
  queue: string[];
  currentIndex: number;
  isPlaying: boolean;
  expanded: boolean;
  volume: number;
  // Library
  liked: string[];
  recent: string[];
  playlists: Playlist[];
  totalPlays: number;
  // Actions
  playQueue: (ids: string[], start?: number) => void;
  playSong: (id: string) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  setExpanded: (v: boolean) => void;
  setVolume: (v: number) => void;
  toggleLike: (id: string) => void;
  pushRecent: (id: string) => void;
  createPlaylist: (name: string) => string;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  addToPlaylist: (pid: string, sid: string) => void;
  removeFromPlaylist: (pid: string, sid: string) => void;
}

export const usePlayer = create<State>()(
  persist(
    (set, get) => ({
      queue: [],
      currentIndex: -1,
      isPlaying: false,
      expanded: false,
      volume: 0.8,
      liked: [],
      recent: [],
      playlists: [
        { id: "pl1", name: "Exam Prep", songIds: ["s1", "s2", "s3"] },
        { id: "pl2", name: "Gym Mix", songIds: ["w1", "w2", "w3"] },
        { id: "pl3", name: "Night Drive", songIds: ["t1", "r3", "p2"] },
      ],
      totalPlays: 0,
      playQueue: (ids, start = 0) => {
        set({ queue: ids, currentIndex: start, isPlaying: true });
        const sid = ids[start];
        if (sid) get().pushRecent(sid);
      },
      playSong: (id) => {
        const q = get().queue;
        const idx = q.indexOf(id);
        if (idx >= 0) {
          set({ currentIndex: idx, isPlaying: true });
        } else {
          set({ queue: [id, ...q], currentIndex: 0, isPlaying: true });
        }
        get().pushRecent(id);
      },
      togglePlay: () => set({ isPlaying: !get().isPlaying }),
      next: () => {
        const { queue, currentIndex } = get();
        if (currentIndex < queue.length - 1) {
          const ni = currentIndex + 1;
          set({ currentIndex: ni, isPlaying: true });
          get().pushRecent(queue[ni]);
        }
      },
      prev: () => {
        const { currentIndex } = get();
        if (currentIndex > 0) set({ currentIndex: currentIndex - 1, isPlaying: true });
      },
      setExpanded: (v) => set({ expanded: v }),
      setVolume: (v) => set({ volume: v }),
      toggleLike: (id) =>
        set((s) => ({
          liked: s.liked.includes(id) ? s.liked.filter((x) => x !== id) : [id, ...s.liked],
        })),
      pushRecent: (id) =>
        set((s) => ({
          recent: [id, ...s.recent.filter((x) => x !== id)].slice(0, 20),
          totalPlays: s.totalPlays + 1,
        })),
      createPlaylist: (name) => {
        const id = "pl" + Date.now();
        set((s) => ({ playlists: [...s.playlists, { id, name, songIds: [] }] }));
        return id;
      },
      renamePlaylist: (id, name) =>
        set((s) => ({ playlists: s.playlists.map((p) => (p.id === id ? { ...p, name } : p)) })),
      deletePlaylist: (id) => set((s) => ({ playlists: s.playlists.filter((p) => p.id !== id) })),
      addToPlaylist: (pid, sid) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === pid && !p.songIds.includes(sid) ? { ...p, songIds: [...p.songIds, sid] } : p
          ),
        })),
      removeFromPlaylist: (pid, sid) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === pid ? { ...p, songIds: p.songIds.filter((x) => x !== sid) } : p
          ),
        })),
    }),
    {
      name: "soundscape-store",
      partialize: (s) => ({
        liked: s.liked,
        recent: s.recent,
        playlists: s.playlists,
        totalPlays: s.totalPlays,
        volume: s.volume,
      }),
    }
  )
);

export const useCurrentSong = (): Song | null => {
  const { queue, currentIndex } = usePlayer();
  const id = queue[currentIndex];
  return id ? SONGS.find((s) => s.id === id) || null : null;
};
