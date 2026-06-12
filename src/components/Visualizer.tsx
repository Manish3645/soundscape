import { useEffect, useRef } from "react";

export function Visualizer({ analyser, isPlaying, bars = 48, height = 80 }: {
  analyser: AnalyserNode | null;
  isPlaying: boolean;
  bars?: number;
  height?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const data = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      let values: number[] = [];
      if (analyser && data) {
        analyser.getByteFrequencyData(data);
        const step = Math.floor(data.length / bars);
        for (let i = 0; i < bars; i++) {
          let sum = 0;
          for (let j = 0; j < step; j++) sum += data[i * step + j];
          values.push(sum / step / 255);
        }
      } else {
        // Idle wave when no analyser / not playing
        phaseRef.current += isPlaying ? 0.08 : 0.02;
        for (let i = 0; i < bars; i++) {
          const v = isPlaying
            ? 0.3 + 0.3 * Math.sin(i * 0.4 + phaseRef.current) + 0.2 * Math.sin(i * 0.15 + phaseRef.current * 2)
            : 0.1 + 0.05 * Math.sin(i * 0.4 + phaseRef.current);
          values.push(Math.max(0.05, v));
        }
      }

      const barW = w / bars;
      for (let i = 0; i < bars; i++) {
        const v = values[i];
        const bh = Math.max(2 * dpr, v * h * 0.95);
        const x = i * barW + barW * 0.15;
        const y = (h - bh) / 2;
        const grad = ctx.createLinearGradient(0, y, 0, y + bh);
        grad.addColorStop(0, "rgba(244, 114, 182, 0.95)");
        grad.addColorStop(0.5, "rgba(168, 85, 247, 0.9)");
        grad.addColorStop(1, "rgba(56, 189, 248, 0.85)");
        ctx.fillStyle = grad;
        const rw = barW * 0.7;
        const r = Math.min(rw / 2, bh / 2, 6 * dpr);
        ctx.beginPath();
        // rounded rect
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + rw, y, x + rw, y + bh, r);
        ctx.arcTo(x + rw, y + bh, x, y + bh, r);
        ctx.arcTo(x, y + bh, x, y, r);
        ctx.arcTo(x, y, x + rw, y, r);
        ctx.fill();
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [analyser, isPlaying, bars]);

  return <canvas ref={canvasRef} style={{ width: "100%", height }} className="block" />;
}
