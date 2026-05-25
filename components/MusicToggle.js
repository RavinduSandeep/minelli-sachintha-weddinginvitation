"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";

// =====================================================================
// 🎵 Background music control
// =====================================================================
// • If `music.youtubeId` is set in lib/weddingData.js → uses the YouTube
//   IFrame Player API (hidden, audio-only).
// • Otherwise → falls back to <audio> from `public/music/wedding-music.mp3`.
//
// Autoplay starts after the envelope is opened (the user's tap on the
// envelope satisfies most browsers' autoplay policy). iOS Safari is
// strictest — if autoplay is blocked there, the button still lets the
// guest start playback with one tap.
//
// 👉 To change the song:
//    YouTube → edit `music.youtubeId` in lib/weddingData.js
//    Local   → replace public/music/wedding-music.mp3
// =====================================================================

// Load the YouTube IFrame API exactly once per page.
let ytApiPromise = null;
function loadYouTubeAPI() {
  if (typeof window === "undefined") return Promise.reject();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous && previous();
      resolve(window.YT);
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  });
  return ytApiPromise;
}

export default function MusicToggle() {
  const { music } = weddingData;
  const useYouTube = Boolean(music.youtubeId);

  const audioRef = useRef(null);
  const playerHostRef = useRef(null);
  const playerRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  // ---- YouTube IFrame Player ----
  useEffect(() => {
    if (!useYouTube) return;
    let destroyed = false;

    loadYouTubeAPI().then((YT) => {
      if (destroyed || !playerHostRef.current) return;
      playerRef.current = new YT.Player(playerHostRef.current, {
        videoId: music.youtubeId,
        width: "320",
        height: "180",
        playerVars: {
          autoplay: music.autoplay ? 1 : 0,
          loop: 1,
          playlist: music.youtubeId, // required for loop=1 on a single video
          controls: 0,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          playsinline: 1,
          fs: 0,
          disablekb: 1,
        },
        events: {
          onReady: (e) => {
            setReady(true);
            try {
              e.target.setVolume(music.volume ?? 35);
              if (music.autoplay) e.target.playVideo();
            } catch (err) {
              /* autoplay may be blocked — user can still tap the button */
            }
          },
          onStateChange: (e) => {
            const PS = window.YT?.PlayerState;
            if (!PS) return;
            if (e.data === PS.PLAYING) setPlaying(true);
            else if (e.data === PS.PAUSED || e.data === PS.ENDED)
              setPlaying(false);
          },
        },
      });
    });

    return () => {
      destroyed = true;
      try {
        playerRef.current?.destroy?.();
      } catch (e) {}
    };
  }, [useYouTube, music.youtubeId, music.autoplay, music.volume]);

  // ---- HTML <audio> fallback ----
  useEffect(() => {
    if (useYouTube) return;
    const el = audioRef.current;
    if (!el) return;
    el.volume = (music.volume ?? 35) / 100;
    if (music.autoplay) {
      const p = el.play();
      if (p && typeof p.then === "function") {
        p.then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
  }, [useYouTube, music.autoplay, music.volume]);

  const toggle = async () => {
    if (useYouTube) {
      const p = playerRef.current;
      if (!p) return;
      try {
        if (playing) p.pauseVideo();
        else {
          p.setVolume(music.volume ?? 35);
          p.playVideo();
        }
      } catch (e) {}
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    try {
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        await el.play();
        setPlaying(true);
      }
    } catch (e) {
      setPlaying(false);
    }
  };

  return (
    <>
      {/* Hidden YouTube player (audio-only effect). */}
      {useYouTube && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: "-9999px",
            top: 0,
            width: "320px",
            height: "180px",
            pointerEvents: "none",
            opacity: 0,
          }}
        >
          <div ref={playerHostRef} />
        </div>
      )}

      {/* HTML5 audio fallback. */}
      {!useYouTube && (
        <audio
          ref={audioRef}
          src={music.src}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}

      <motion.button
        type="button"
        onClick={toggle}
        aria-label={
          playing ? "Pause background music" : "Play background music"
        }
        aria-pressed={playing}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group"
      >
        <span className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 backdrop-blur border border-gold-300/70 shadow-card hover:bg-gold-100/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70">
          {playing && (
            <span className="absolute inset-0 rounded-full ring-2 ring-gold-300/70 animate-ping" />
          )}
          {playing ? <PauseIcon /> : <PlayIcon />}
        </span>

        <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] uppercase text-royal-700/70 bg-white/80 px-3 py-1 rounded-full border border-gold-300/40 opacity-0 group-hover:opacity-100 transition-opacity">
          {playing ? "Pause music" : "Play music"}
        </span>
      </motion.button>
    </>
  );
}

function PlayIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="text-royal-800"
      aria-hidden="true"
    >
      <path
        d="M7 5.5v13a1 1 0 0 0 1.55.83l10-6.5a1 1 0 0 0 0-1.66l-10-6.5A1 1 0 0 0 7 5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="text-royal-800"
      aria-hidden="true"
    >
      <rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
      <rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
    </svg>
  );
}
