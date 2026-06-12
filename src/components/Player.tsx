import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Heart, Volume2, ChevronDown, Plus } from "lucide-react";
import { usePlayer, useCurrentSong } from "@/lib/store";
import { Cover } from "./Cover";
import { Visualizer } from "./Visualizer";
import { AddToPlaylistDialog } from "./AddToPlaylistDialog";

function fmt(s: number) {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function Player() {
  const song = useCurrentSong();
  const { isPlaying, togglePlay, next, prev, expanded, setExpanded, volume, setVolume, liked, toggleLike } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const srcRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [addOpen, setAddOpen] = useState(false);

  // Setup Web Audio on first interaction
  const setupAudio = () => {
    if (ctxRef.current || !audioRef.current) return;
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new Ctx();
      const src = ctx.createMediaElementSource(audioRef.current);
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      src.connect(an);
      an.connect(ctx.destination);
      ctxRef.current = ctx;
      srcRef.current = src;
      analyserRef.current = an;
      setAnalyser(an);
    } catch (e) { console.warn("audio ctx", e); }
  };

  // Play/pause sync
  useEffect(() => {
    const a = audioRef.current;
    if (!a || !song) return;
    if (isPlaying) {
      setupAudio();
      ctxRef.current?.resume();
      a.play().catch(() => {});
    } else {
      a.pause();
    }
  }, [isPlaying, song?.id]);

  // Load new source
  useEffect(() => {
    const a = audioRef.current;
    if (!a || !song) return;
    if (a.src !== song.audioUrl) {
      a.src = song.audioUrl;
      a.load();
      if (isPlaying) a.play().catch(() => {});
    }
  }, [song?.id]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  if (!song) return <audio ref={audioRef} preload="none" />;

  const progress = dur > 0 ? (time / dur) * 100 : 0;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setTime((e.target as HTMLAudioElement).currentTime)}
        onLoadedMetadata={(e) => setDur((e.target as HTMLAudioElement).duration)}
        onEnded={() => next()}
        crossOrigin="anonymous"
        preload="metadata"
      />

      {/* Mini player */}
      <AnimatePresence>
        {!expanded && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-[min(640px,calc(100vw-2rem))]"
          >
            <div
              className="glass-strong rounded-3xl px-3 py-2.5 flex items-center gap-3 shadow-2xl shadow-black/40 cursor-pointer"
              onClick={() => setExpanded(true)}
            >
              <Cover song={song} className="w-12 h-12 rounded-xl shrink-0" spinning={isPlaying} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{song.title}</div>
                <div className="text-xs text-muted-foreground truncate">{song.artist}</div>
                <div className="mt-1 h-0.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/40"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full player */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0" style={{ background: song.gradient, opacity: 0.4 }} />
            <div className="absolute inset-0 backdrop-blur-3xl bg-background/70" />
            <div className="relative w-full max-w-md glass-strong rounded-[2.5rem] p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <button onClick={() => setExpanded(false)} className="p-2 rounded-full glass">
                  <ChevronDown className="w-5 h-5" />
                </button>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Now Playing</div>
                <button onClick={() => setAddOpen(true)} className="p-2 rounded-full glass">
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center my-4">
                <Cover song={song} className="w-64 h-64 rounded-full shadow-2xl shadow-black/60 ring-1 ring-white/10" spinning={isPlaying} />
              </div>

              <div className="my-4 rounded-2xl glass p-3">
                <Visualizer analyser={analyser} isPlaying={isPlaying} height={70} />
              </div>

              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-gradient">{song.title}</div>
                <div className="text-muted-foreground">{song.artist}</div>
              </div>

              <div className="mb-4">
                <input
                  type="range" min={0} max={dur || 0} step={0.1} value={time}
                  onChange={(e) => { if (audioRef.current) audioRef.current.currentTime = +e.target.value; }}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{fmt(time)}</span><span>{fmt(dur)}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 mb-4">
                <button onClick={() => toggleLike(song.id)} className="p-3 rounded-full glass">
                  <Heart className={`w-5 h-5 ${liked.includes(song.id) ? "fill-primary text-primary" : ""}`} />
                </button>
                <button onClick={prev} className="p-3 rounded-full glass"><SkipBack className="w-6 h-6" /></button>
                <button onClick={togglePlay} className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-2xl shadow-primary/50">
                  {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
                </button>
                <button onClick={next} className="p-3 rounded-full glass"><SkipForward className="w-6 h-6" /></button>
                <div className="p-3 rounded-full glass flex items-center gap-2">
                  <Volume2 className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-center gap-2 px-2">
                <Volume2 className="w-4 h-4 text-muted-foreground" />
                <input type="range" min={0} max={1} step={0.01} value={volume}
                  onChange={(e) => setVolume(+e.target.value)} className="w-full accent-primary" />
              </div>
            </div>
            <AddToPlaylistDialog open={addOpen} onClose={() => setAddOpen(false)} songId={song.id} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
