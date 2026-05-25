"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { weddingData } from "@/lib/weddingData";

// Animated wedding envelope screen.
// Calls `onOpen` after the open animation completes.
export default function Envelope({ onOpen }) {
  const [stage, setStage] = useState("closed"); // closed → opening → done
  const [reduceMotion, setReduceMotion] = useState(false);
  const { event } = weddingData;
  // Build a short "DD · MM · YYYY" stamp from the event date.
  const pad = (n) => String(n).padStart(2, "0");
  const dateStamp = `${pad(event.day)} · ${pad(event.month + 1)} · ${event.year}`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
  }, []);

  const handleOpen = () => {
    if (stage !== "closed") return;
    setStage("opening");
    const delay = reduceMotion ? 200 : 2200;
    setTimeout(() => {
      setStage("done");
      onOpen?.();
    }, delay);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="envelope-screen"
        className="fixed inset-0 z-50 flex items-center justify-center px-5 petals overflow-hidden"
        style={{
          background:
            "radial-gradient(900px 600px at 50% 30%, #eaf2fb 0%, transparent 60%), linear-gradient(180deg, #fefcf7 0%, #f5f9ff 100%)",
        }}
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === "done" ? 0 : 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        onAnimationComplete={() => {
          if (stage === "done") {
            // remove from DOM after fade
          }
        }}
        aria-hidden={stage === "done"}
      >
        <div className="relative flex flex-col items-center text-center">
          {/* Top line */}
          <motion.p
            className="font-serif text-sm md:text-base tracking-[0.4em] uppercase text-royal-700/70 mb-3"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            You are invited
          </motion.p>

          {/* Heading */}
          <motion.h1
            className="font-serif text-3xl md:text-5xl text-royal-800 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <span className="gold-text font-semibold italic">M</span>
            <span className="mx-2 text-gold-400">&amp;</span>
            <span className="gold-text font-semibold italic">S</span>
          </motion.h1>

          {/* Envelope */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open the wedding invitation"
            className="relative outline-none focus-visible:ring-4 focus-visible:ring-gold-300/60 rounded-2xl"
          >
            <motion.div
              className="relative w-[280px] h-[190px] md:w-[360px] md:h-[245px] envelope-shadow rounded-md cursor-pointer select-none"
              animate={
                stage === "closed"
                  ? { y: [0, -4, 0] }
                  : { scale: 1.03 }
              }
              transition={
                stage === "closed"
                  ? { repeat: Infinity, duration: 3.2, ease: "easeInOut" }
                  : { duration: 0.6 }
              }
            >
              {/* Envelope body */}
              <div className="absolute inset-0 rounded-md bg-gradient-to-br from-royal-50 via-white to-royal-100 border border-gold-300/60" />

              {/* Bottom paper triangles (front) */}
              <div className="absolute inset-0 overflow-hidden rounded-md">
                <div
                  className="absolute bottom-0 left-0 w-1/2 h-full"
                  style={{
                    background:
                      "linear-gradient(45deg, #e8efff 0%, #ffffff 100%)",
                    clipPath: "polygon(0 100%, 0 30%, 100% 100%)",
                  }}
                />
                <div
                  className="absolute bottom-0 right-0 w-1/2 h-full"
                  style={{
                    background:
                      "linear-gradient(-45deg, #e8efff 0%, #ffffff 100%)",
                    clipPath: "polygon(100% 100%, 100% 30%, 0 100%)",
                  }}
                />
              </div>

              {/* Letter peeking out */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-[88%] h-[78%] rounded-sm bg-ivory-50 border border-gold-300/60 shadow-soft flex flex-col items-center justify-center text-royal-800"
                initial={false}
                animate={
                  stage === "opening" || stage === "done"
                    ? { y: -120, opacity: [1, 1, 0] }
                    : { y: 20, opacity: 1 }
                }
                transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                style={{ bottom: 8 }}
              >
                <div className="font-serif text-xs tracking-[0.35em] uppercase text-royal-700/70">
                  Save the Date
                </div>
                <div className="font-serif text-xl md:text-2xl italic mt-1">
                  Minelli &amp; Sachintha
                </div>
                <div className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-gold-500 mt-1">
                  {dateStamp}
                </div>
              </motion.div>

              {/* Flap (top triangle) — rotates open */}
              <motion.div
                className="absolute top-0 left-0 w-full origin-top"
                style={{
                  height: "60%",
                  background:
                    "linear-gradient(180deg, #d6e4f3 0%, #a8c3e3 100%)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  transformStyle: "preserve-3d",
                  borderTop: "1px solid rgba(212,175,55,0.5)",
                }}
                initial={{ rotateX: 0 }}
                animate={{
                  rotateX:
                    stage === "opening" || stage === "done" ? -175 : 0,
                }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />

              {/* Wax seal */}
              <motion.div
                className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, #f3e0a8, #d4af37 60%, #9a7a22)",
                  boxShadow:
                    "0 4px 12px rgba(154,122,34,0.6), inset 0 2px 2px rgba(255,255,255,0.4)",
                }}
                animate={
                  stage === "closed"
                    ? { rotate: [0, -3, 3, 0] }
                    : { opacity: 0, scale: 0.6 }
                }
                transition={
                  stage === "closed"
                    ? { repeat: Infinity, duration: 4 }
                    : { duration: 0.4 }
                }
              >
                <span className="font-serif text-white text-base md:text-lg italic drop-shadow">
                  M&amp;S
                </span>
              </motion.div>

              {/* Decorative corners */}
              <div className="absolute top-1 left-1 w-3 h-3 border-t border-l border-gold-400/70 rounded-tl-sm" />
              <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-gold-400/70 rounded-tr-sm" />
              <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-gold-400/70 rounded-bl-sm" />
              <div className="absolute bottom-1 right-1 w-3 h-3 border-b border-r border-gold-400/70 rounded-br-sm" />
            </motion.div>
          </button>

          {/* Tap to open hint */}
          <motion.button
            type="button"
            onClick={handleOpen}
            className="mt-8 font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-royal-700/80 hover:text-gold-500 transition-colors px-4 py-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            initial={{ opacity: 0 }}
            animate={{
              opacity: stage === "closed" ? [0.5, 1, 0.5] : 0,
            }}
            transition={{
              repeat: stage === "closed" ? Infinity : 0,
              duration: 2.4,
              delay: 0.8,
            }}
          >
            Tap to open
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
