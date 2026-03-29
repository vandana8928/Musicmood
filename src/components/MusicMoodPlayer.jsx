import { useState, useEffect, useRef, useCallback } from "react";

const MOODS = [
  {
    id: "chill", name: "Chill", icon: "🌙",
    gradient: ["#0f2027", "#203a43", "#2c5364"],
    accent: "#64d2ff", pulse: "#64d2ff44",
    tracks: [
      { id: 1, title: "Ocean Drive", artist: "Duke Dumont", album: "Duality", duration: 214, freq: [0.3,0.2,0.4,0.2,0.3,0.5,0.3,0.2,0.4,0.3,0.2,0.4,0.3,0.5,0.4,0.3] },
      { id: 2, title: "Midnight City", artist: "M83", album: "Hurry Up", duration: 244, freq: [0.4,0.3,0.5,0.3,0.6,0.4,0.3,0.5,0.4,0.3,0.5,0.4,0.6,0.3,0.4,0.5] },
      { id: 3, title: "Holocene", artist: "Bon Iver", album: "Bon Iver", duration: 295, freq: [0.2,0.3,0.2,0.4,0.3,0.2,0.4,0.3,0.2,0.3,0.4,0.2,0.3,0.4,0.3,0.2] },
      { id: 4, title: "Retrograde", artist: "James Blake", album: "Overgrown", duration: 278, freq: [0.5,0.3,0.4,0.6,0.3,0.4,0.5,0.3,0.4,0.6,0.3,0.5,0.4,0.3,0.5,0.4] },
      { id: 5, title: "Northern Soul", artist: "Bonobo", album: "Black Sands", duration: 311, freq: [0.3,0.5,0.4,0.3,0.5,0.4,0.6,0.3,0.4,0.5,0.3,0.4,0.5,0.6,0.4,0.3] },
    ],
  },
  {
    id: "energy", name: "Energy", icon: "⚡",
    gradient: ["#1a0533", "#3d0070", "#6a00f4"],
    accent: "#c77dff", pulse: "#c77dff44",
    tracks: [
      { id: 6, title: "Levels", artist: "Avicii", album: "True", duration: 194, freq: [0.8,0.9,0.7,1.0,0.8,0.9,0.7,0.8,1.0,0.9,0.8,0.7,0.9,1.0,0.8,0.9] },
      { id: 7, title: "Titanium", artist: "David Guetta", album: "Nothing But the Beat", duration: 245, freq: [0.7,0.9,0.8,0.9,1.0,0.8,0.9,0.7,0.8,0.9,1.0,0.8,0.7,0.9,0.8,1.0] },
      { id: 8, title: "Animals", artist: "Martin Garrix", album: "Gold Skies", duration: 198, freq: [0.9,0.8,1.0,0.7,0.9,1.0,0.8,0.9,0.7,1.0,0.9,0.8,1.0,0.7,0.9,0.8] },
      { id: 9, title: "Strobe", artist: "Deadmau5", album: "For Lack of a Better Name", duration: 387, freq: [0.6,0.8,0.9,0.7,0.8,0.9,0.6,0.8,0.9,0.7,0.8,0.6,0.9,0.8,0.7,0.8] },
      { id: 10, title: "Clarity", artist: "Zedd ft. Foxes", album: "Clarity", duration: 271, freq: [0.8,1.0,0.7,0.9,0.8,1.0,0.9,0.7,0.8,0.9,1.0,0.7,0.8,0.9,0.8,1.0] },
    ],
  },
  {
    id: "focus", name: "Focus", icon: "🧠",
    gradient: ["#0d1b2a", "#1b2838", "#0a3d62"],
    accent: "#00d2ff", pulse: "#00d2ff33",
    tracks: [
      { id: 11, title: "Gymnopédie No. 1", artist: "Erik Satie", album: "Piano Works", duration: 187, freq: [0.15,0.2,0.18,0.22,0.16,0.2,0.18,0.15,0.2,0.18,0.22,0.16,0.18,0.2,0.15,0.18] },
      { id: 12, title: "Weightless", artist: "Marconi Union", album: "Weightless", duration: 480, freq: [0.2,0.15,0.18,0.16,0.2,0.15,0.18,0.2,0.16,0.15,0.18,0.2,0.16,0.15,0.18,0.2] },
      { id: 13, title: "Experience", artist: "Ludovico Einaudi", album: "In a Time Lapse", duration: 352, freq: [0.25,0.2,0.3,0.22,0.25,0.18,0.3,0.22,0.25,0.2,0.28,0.22,0.25,0.18,0.3,0.22] },
      { id: 14, title: "Lo-Fi Rain", artist: "ChilledCow", album: "Lofi Hip Hop", duration: 263, freq: [0.18,0.22,0.2,0.25,0.18,0.22,0.2,0.18,0.25,0.22,0.2,0.18,0.25,0.22,0.2,0.18] },
      { id: 15, title: "Spiegel im Spiegel", artist: "Arvo Pärt", album: "Tabula Rasa", duration: 596, freq: [0.12,0.15,0.12,0.18,0.12,0.15,0.13,0.12,0.15,0.13,0.18,0.12,0.15,0.13,0.12,0.15] },
    ],
  },
  {
    id: "hype", name: "Hype", icon: "🔥",
    gradient: ["#1a0000", "#3d0000", "#800000"],
    accent: "#ff6b35", pulse: "#ff6b3544",
    tracks: [
      { id: 16, title: "HUMBLE.", artist: "Kendrick Lamar", album: "DAMN.", duration: 177, freq: [0.9,1.0,0.8,0.9,1.0,0.85,0.9,1.0,0.8,0.95,1.0,0.85,0.9,1.0,0.8,0.95] },
      { id: 17, title: "God's Plan", artist: "Drake", album: "Scorpion", duration: 198, freq: [0.8,0.9,1.0,0.8,0.85,0.9,1.0,0.8,0.9,0.85,1.0,0.8,0.9,0.85,0.95,0.9] },
      { id: 18, title: "SICKO MODE", artist: "Travis Scott", album: "ASTROWORLD", duration: 312, freq: [1.0,0.8,0.9,1.0,0.85,0.9,0.8,1.0,0.9,0.85,0.8,1.0,0.9,0.85,0.8,0.9] },
      { id: 19, title: "Money In The Grave", artist: "Drake ft. Rick Ross", album: "Care Package", duration: 195, freq: [0.85,1.0,0.8,0.9,0.85,0.9,1.0,0.8,0.9,0.85,1.0,0.8,0.9,0.85,0.95,0.9] },
      { id: 20, title: "Mob Ties", artist: "Drake", album: "Scorpion", duration: 216, freq: [0.9,0.85,1.0,0.8,0.9,1.0,0.85,0.9,0.8,1.0,0.85,0.9,0.8,1.0,0.9,0.85] },
    ],
  },
  {
    id: "soul", name: "Soul", icon: "✨",
    gradient: ["#1a0a2e", "#2d1b69", "#11998e"],
    accent: "#f7971e", pulse: "#f7971e33",
    tracks: [
      { id: 21, title: "Redbone", artist: "Childish Gambino", album: "Awaken, My Love!", duration: 327, freq: [0.5,0.6,0.5,0.7,0.6,0.5,0.7,0.6,0.5,0.7,0.6,0.5,0.6,0.7,0.5,0.6] },
      { id: 22, title: "Golden", artist: "Jill Scott", album: "Who Is Jill Scott?", duration: 241, freq: [0.4,0.5,0.6,0.5,0.4,0.6,0.5,0.4,0.6,0.5,0.4,0.5,0.6,0.4,0.5,0.6] },
      { id: 23, title: "Green Eyes", artist: "Erykah Badu", album: "Mama's Gun", duration: 450, freq: [0.45,0.55,0.5,0.45,0.6,0.5,0.45,0.55,0.5,0.6,0.45,0.5,0.55,0.45,0.6,0.5] },
      { id: 24, title: "That Girl", artist: "Stevie Wonder", album: "Talking Book", duration: 198, freq: [0.6,0.5,0.7,0.6,0.5,0.6,0.7,0.5,0.6,0.7,0.5,0.6,0.5,0.7,0.6,0.5] },
      { id: 25, title: "Superstar", artist: "Lauryn Hill", album: "The Miseducation", duration: 228, freq: [0.5,0.6,0.7,0.5,0.6,0.5,0.7,0.6,0.5,0.6,0.7,0.5,0.6,0.7,0.5,0.6] },
    ],
  },
];

function fmtTime(s) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

function AlbumArt({ mood, size = 56 }) {
  const g = mood.gradient;
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" style={{ borderRadius: 8, flexShrink: 0, display: "block" }}>
      <defs>
        <radialGradient id={`ag-${mood.id}`} cx="30%" cy="30%">
          <stop offset="0%" stopColor={g[2]} />
          <stop offset="60%" stopColor={g[1]} />
          <stop offset="100%" stopColor={g[0]} />
        </radialGradient>
      </defs>
      <rect width="56" height="56" rx="8" fill={`url(#ag-${mood.id})`} />
      <circle cx="28" cy="28" r="10" fill="none" stroke={mood.accent} strokeWidth="1.5" opacity="0.6" />
      <circle cx="28" cy="28" r="3" fill={mood.accent} opacity="0.9" />
      <text x="28" y="14" textAnchor="middle" fontSize="11" fill={mood.accent} opacity="0.8">{mood.icon}</text>
    </svg>
  );
}

// FIX: roundRect cross-browser fallback
function drawRoundRect(ctx, x, y, w, h, r) {
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

function Visualizer({ isPlaying, accent, freqs }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const frameRef = useRef(0);
  const barsRef = useRef(new Array(64).fill(0));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const barCount = 64;
    const barW = W / barCount - 1;
    const lerp = (a, b, t) => a + (b - a) * t;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      frameRef.current++;
      for (let i = 0; i < barCount; i++) {
        const base = freqs[i % freqs.length] || 0.3;
        const wave = isPlaying
          ? base * (0.7 + 0.3 * Math.sin(frameRef.current * 0.04 + i * 0.4))
          : 0.04;
        const target = wave * H * 0.85;
        barsRef.current[i] = lerp(barsRef.current[i], target, isPlaying ? 0.12 : 0.08);
        const h = Math.max(2, barsRef.current[i]);
        const alpha = isPlaying ? 0.7 + 0.3 * (h / (H * 0.85)) : 0.3;
        ctx.fillStyle = accent + Math.round(alpha * 255).toString(16).padStart(2, "0");
        // FIX: use cross-browser roundRect helper
        drawRoundRect(ctx, i * (barW + 1), H - h, barW, h, 2);
        ctx.fill();
      }
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [isPlaying, accent, freqs]);

  return <canvas ref={canvasRef} width={600} height={80} style={{ width: "100%", display: "block", height: 80 }} />;
}

function ProgressBar({ progress, onSeek, accent }) {
  const ref = useRef(null);
  return (
    <div
      ref={ref}
      onClick={(e) => {
        const r = ref.current.getBoundingClientRect();
        onSeek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
      }}
      style={{
        position: "relative", height: 4, borderRadius: 4,
        cursor: "pointer", overflow: "hidden", background: "rgba(255,255,255,0.1)"
      }}
    >
      <div
        style={{
          position: "absolute", inset: "0 auto 0 0",
          borderRadius: 4, background: accent,
          width: `${Math.min(100, progress * 100)}%`,
          transition: "width 0.3s linear"
        }}
      />
    </div>
  );
}

/* Icons */
const PlayIcon  = () => <svg viewBox="0 0 24 24" style={{ width: 20, height: 20 }} fill="currentColor"><path d="M8 5v14l11-7z"/></svg>;
const PauseIcon = () => <svg viewBox="0 0 24 24" style={{ width: 20, height: 20 }} fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>;
const PrevIcon  = () => <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>;
const NextIcon  = () => <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill="currentColor"><path d="M6 18l8.5-6L6 6v12zm2.5-6l5.5 4V8l-5.5 4zM16 6h2v12h-2z"/></svg>;
const ShuffleIcon = ({ on, accent }) => (
  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill={on ? accent : "#44445a"}>
    <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
  </svg>
);
const RepeatIcon = ({ on, accent }) => (
  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill={on ? accent : "#44445a"}>
    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
  </svg>
);
const HeartIcon = ({ on }) => (
  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill={on ? "#ff6b6b" : "none"} stroke={on ? "#ff6b6b" : "#44445a"} strokeWidth="1.5">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);
const VolumeIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }} fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
  </svg>
);

const IBtn = ({ onClick, children, style }) => (
  <button
    onClick={onClick}
    style={{
      padding: 4, display: "flex", alignItems: "center", justifyContent: "center",
      background: "transparent", border: "none", cursor: "pointer",
      borderRadius: 4, transition: "opacity 0.15s", ...style
    }}
  >
    {children}
  </button>
);

/* ── App ── */
export default function MusicMoodPlayer() {
  const [activeMood, setActiveMood]     = useState(MOODS[0]);
  const [currentTrack, setCurrentTrack] = useState(MOODS[0].tracks[0]);
  const [isPlaying, setIsPlaying]       = useState(false);
  const [progress, setProgress]         = useState(0);
  const [elapsed, setElapsed]           = useState(0);
  const [liked, setLiked]               = useState(new Set());
  const [shuffle, setShuffle]           = useState(false);
  const [repeat, setRepeat]             = useState(false);
  const [volume, setVolume]             = useState(0.8);

  // FIX: use refs for values needed inside the timer callback to avoid stale closures
  const shuffleRef      = useRef(shuffle);
  const repeatRef       = useRef(repeat);
  const currentTrackRef = useRef(currentTrack);
  const activeMoodRef   = useRef(activeMood);
  const isPlayingRef    = useRef(isPlaying);

  useEffect(() => { shuffleRef.current = shuffle; }, [shuffle]);
  useEffect(() => { repeatRef.current = repeat; }, [repeat]);
  useEffect(() => { currentTrackRef.current = currentTrack; }, [currentTrack]);
  useEffect(() => { activeMoodRef.current = activeMood; }, [activeMood]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

  const timerRef = useRef(null);

  // FIX: selectTrack is stable via useCallback
  const selectTrack = useCallback((t) => {
    setCurrentTrack(t);
    setElapsed(0);
    setProgress(0);
    setIsPlaying(true);
  }, []);

  // FIX: handleNext reads from refs to avoid stale closure, and respects repeat
  const handleNext = useCallback(() => {
    const tracks = activeMoodRef.current.tracks;
    const track  = currentTrackRef.current;
    // FIX: repeat mode — restart current track
    if (repeatRef.current) {
      setElapsed(0);
      setProgress(0);
      return;
    }
    const i = tracks.findIndex((t) => t.id === track.id);
    const next = shuffleRef.current
      ? tracks[Math.floor(Math.random() * tracks.length)]
      : tracks[(i + 1) % tracks.length];
    selectTrack(next);
  }, [selectTrack]);

  const handlePrev = useCallback(() => {
    setElapsed((e) => {
      if (e > 3) {
        setProgress(0);
        return 0;
      }
      const tracks = activeMoodRef.current.tracks;
      const track  = currentTrackRef.current;
      const i = tracks.findIndex((t) => t.id === track.id);
      selectTrack(tracks[(i - 1 + tracks.length) % tracks.length]);
      return 0;
    });
  }, [selectTrack]);

  // FIX: timer effect only depends on isPlaying and handleNext (both stable)
  useEffect(() => {
    clearInterval(timerRef.current);
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setElapsed((e) => {
          const duration = currentTrackRef.current.duration;
          const next = e + 1;
          if (next >= duration) {
            handleNext();
            return 0;
          }
          setProgress(next / duration);
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, handleNext]);

  const selectMood = useCallback((m) => {
    setActiveMood(m);
    setCurrentTrack(m.tracks[0]);
    setElapsed(0);
    setProgress(0);
    setIsPlaying(false);
  }, []);

  // FIX: seek updates elapsed + progress correctly; timer continues from new position
  const handleSeek = useCallback((ratio) => {
    const duration = currentTrackRef.current.duration;
    const newElapsed = Math.floor(ratio * duration);
    setElapsed(newElapsed);
    setProgress(ratio);
  }, []);

  const toggleLike = useCallback((id) => {
    setLiked((p) => {
      const n = new Set(p);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, []);

  const tracks = activeMood.tracks;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "220px 1fr",
        gridTemplateRows: "1fr auto",
        gridTemplateAreas: `"sidebar main" "player player"`,
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        background: "#0a0a0f",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#ffffff18;border-radius:2px}
        .track-row:hover{background:rgba(255,255,255,0.05)!important}
        .mood-btn:hover{background:rgba(255,255,255,0.07)!important;color:#fff!important}
        .lib-btn:hover{background:rgba(255,255,255,0.06)!important;color:#fff!important}
        input[type=range]{accent-color:var(--vol-accent,#fff)}
      `}</style>

      {/* Ambient BG glow */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
          background: `radial-gradient(ellipse at 60% 10%, ${activeMood.pulse} 0%, transparent 60%)`,
          transition: "background 1.2s ease",
        }}
      />

      {/* ── SIDEBAR ── */}
      <aside
        style={{
          gridArea: "sidebar", background: "#111118",
          borderRight: "1px solid rgba(255,255,255,0.05)",
          display: "flex", flexDirection: "column", padding: "24px 0",
          zIndex: 10, overflow: "hidden",
        }}
      >
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.5 }}>
            mood<span style={{ color: activeMood.accent }}>wave</span>
          </span>
        </div>

        <nav style={{ flex: 1, padding: "16px 12px 0", overflowY: "auto" }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", padding: "0 8px", marginBottom: 8, color: "#44445a" }}>MOODS</p>
          {MOODS.map((mood) => {
            const active = mood.id === activeMood.id;
            return (
              <button
                key={mood.id}
                onClick={() => selectMood(mood)}
                className="mood-btn"
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  width: "100%", padding: "9px 12px", marginBottom: 2,
                  borderRadius: "0 8px 8px 0",
                  borderLeft: active ? `3px solid ${mood.accent}` : "3px solid transparent",
                  background: active ? `linear-gradient(90deg,${mood.accent}22,transparent)` : "transparent",
                  color: active ? mood.accent : "#888899",
                  cursor: "pointer", textAlign: "left",
                  transition: "all 0.2s", border: "none",
                  borderLeftWidth: 3, borderLeftStyle: "solid",
                  borderLeftColor: active ? mood.accent : "transparent",
                }}
              >
                <span style={{ fontSize: 16, lineHeight: 1 }}>{mood.icon}</span>
                <span style={{ fontSize: 13, fontWeight: active ? 700 : 400 }}>{mood.name}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ padding: "16px 12px 0", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: "auto" }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", padding: "0 8px", marginBottom: 8, color: "#44445a" }}>LIBRARY</p>
          {["Liked Songs", "Recently Played", "Downloads"].map((lbl) => (
            <button
              key={lbl}
              className="lib-btn"
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "8px 12px", marginBottom: 2, borderRadius: 8,
                fontSize: 13, color: "#888899", background: "transparent",
                border: "none", cursor: "pointer", transition: "colors 0.15s",
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={{ gridArea: "main", overflowY: "auto", padding: "28px 32px", zIndex: 10 }}>
        <header
          style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: 28, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <span style={{ fontSize: 28, lineHeight: 1 }}>{activeMood.icon}</span>
              <h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: -0.5, margin: 0, color: activeMood.accent }}>
                {activeMood.name} Vibes
              </h1>
            </div>
            <p style={{ fontSize: 13, margin: 0, color: "#888899" }}>
              {tracks.length} tracks · Curated playlist
            </p>
          </div>
          <AlbumArt mood={activeMood} size={72} />
        </header>

        <div
          style={{
            display: "flex", alignItems: "center", gap: 16,
            padding: "0 16px 10px", marginBottom: 4,
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            fontSize: 11, letterSpacing: "0.1em", color: "#44445a",
          }}
        >
          <span style={{ width: 28 }}>#</span>
          <span style={{ flex: 1 }}>TITLE</span>
          <span style={{ width: 96 }}>ALBUM</span>
          <span style={{ width: 48, textAlign: "right" }}>⏱</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2, marginTop: 4 }}>
          {tracks.map((track, idx) => {
            const isActive = track.id === currentTrack.id;
            return (
              <div
                key={track.id}
                onClick={() => selectTrack(track)}
                className="track-row"
                style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "8px 16px", borderRadius: 8, cursor: "pointer",
                  background: isActive ? `${activeMood.accent}11` : "transparent",
                  borderLeft: isActive ? `2px solid ${activeMood.accent}` : "2px solid transparent",
                  transition: "background 0.15s",
                }}
              >
                <span style={{ width: 28, fontSize: 12, textAlign: "center", flexShrink: 0 }}>
                  {isActive && isPlaying
                    ? <span style={{ color: activeMood.accent }}>▶</span>
                    : <span style={{ color: "#44445a" }}>{idx + 1}</span>
                  }
                </span>

                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                  <AlbumArt mood={activeMood} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 14, fontWeight: 500, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: isActive ? activeMood.accent : "#fff" }}>
                      {track.title}
                    </p>
                    <p style={{ fontSize: 12, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#888899" }}>
                      {track.artist}
                    </p>
                  </div>
                </div>

                <span style={{ width: 96, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#888899" }}>
                  {track.album}
                </span>

                <div style={{ width: 48, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                  <IBtn onClick={(e) => { e.stopPropagation(); toggleLike(track.id); }}>
                    <HeartIcon on={liked.has(track.id)} />
                  </IBtn>
                  <span style={{ fontSize: 12, color: "#888899" }}>{fmtTime(track.duration)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* ── PLAYER BAR ── */}
      <footer
        style={{
          gridArea: "player",
          display: "grid",
          gridTemplateColumns: "280px 1fr 180px",
          alignItems: "center",
          padding: "0 24px",
          gap: 24,
          background: "#0d0d14",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          height: 158,
          zIndex: 20,
        }}
      >
        {/* Now playing */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <AlbumArt mood={activeMood} size={48} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 600, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: activeMood.accent }}>
              {currentTrack.title}
            </p>
            <p style={{ fontSize: 12, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#888899" }}>
              {currentTrack.artist}
            </p>
          </div>
          <IBtn onClick={() => toggleLike(currentTrack.id)} style={{ flexShrink: 0 }}>
            <HeartIcon on={liked.has(currentTrack.id)} />
          </IBtn>
        </div>

        {/* Center controls */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <IBtn onClick={() => setShuffle((s) => !s)} style={{ color: shuffle ? activeMood.accent : "#44445a" }}>
              <ShuffleIcon on={shuffle} accent={activeMood.accent} />
            </IBtn>
            <IBtn onClick={handlePrev} style={{ color: "#888899" }}><PrevIcon /></IBtn>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 40, height: 40, borderRadius: "50%",
                border: "none", cursor: "pointer", margin: "0 4px",
                background: activeMood.accent, color: "#000",
                boxShadow: isPlaying ? `0 0 20px ${activeMood.pulse}` : "none",
                transition: "box-shadow 0.2s, background 0.2s",
                flexShrink: 0,
              }}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>

            <IBtn onClick={handleNext} style={{ color: "#888899" }}><NextIcon /></IBtn>
            <IBtn onClick={() => setRepeat((r) => !r)} style={{ color: repeat ? activeMood.accent : "#44445a" }}>
              <RepeatIcon on={repeat} accent={activeMood.accent} />
            </IBtn>
          </div>

          <div style={{ width: "100%", overflow: "hidden", height: 80 }}>
            <Visualizer isPlaying={isPlaying} accent={activeMood.accent} freqs={currentTrack.freq} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
            <span style={{ fontSize: 11, minWidth: 30, textAlign: "center", fontVariantNumeric: "tabular-nums", color: "#888899" }}>
              {fmtTime(elapsed)}
            </span>
            <div style={{ flex: 1 }}>
              <ProgressBar progress={progress} onSeek={handleSeek} accent={activeMood.accent} />
            </div>
            <span style={{ fontSize: 11, minWidth: 30, textAlign: "center", fontVariantNumeric: "tabular-nums", color: "#888899" }}>
              {fmtTime(currentTrack.duration)}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, color: "#888899" }}>
          <VolumeIcon />
          <input
            type="range" min="0" max="1" step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            style={{ width: 96, cursor: "pointer", accentColor: activeMood.accent }}
          />
        </div>
      </footer>
    </div>
  );
}