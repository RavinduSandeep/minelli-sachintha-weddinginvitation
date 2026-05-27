"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import FloralCorner from "./FloralCorner";
import Divider from "./Divider";

export default function Hero({ onReplay, guestName }) {
  const { couple, event, venue, invitation, families } = weddingData;
  const greetingName = (guestName && guestName.length > 0) ? guestName : "Guest";

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex items-center justify-center px-4 py-14 md:py-20 overflow-hidden"
    >
      {/* Floral corners */}
      <div className="pointer-events-none absolute inset-0">
        <FloralCorner
          rotate={0}
          size={170}
          className="absolute top-0 left-0 opacity-90"
        />
        <FloralCorner
          rotate={90}
          size={170}
          className="absolute top-0 right-0 opacity-90"
        />
        <FloralCorner
          rotate={270}
          size={170}
          className="absolute bottom-0 left-0 opacity-90"
        />
        <FloralCorner
          rotate={180}
          size={170}
          className="absolute bottom-0 right-0 opacity-90"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
        className="relative card max-w-2xl w-full mx-auto px-6 sm:px-10 py-10 sm:py-14 text-center"
      >
        {/* Replay button */}
        <button
          type="button"
          onClick={onReplay}
          className="absolute top-3 right-3 text-[10px] tracking-[0.3em] uppercase text-royal-700/60 hover:text-gold-500 transition-colors px-3 py-1 rounded-full border border-gold-300/40 bg-white/60"
          aria-label="Replay the envelope animation"
        >
          ✦ Open Again
        </button>

        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mx-auto mb-3 w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-gold-300/60 flex items-center justify-center bg-white/70 shadow-gold"
        >
          <span className="font-serif text-2xl sm:text-3xl gold-text font-semibold italic">
            {couple.monogram}
          </span>
        </motion.div>

        <p className="font-sans text-[11px] sm:text-xs tracking-[0.45em] uppercase text-royal-700/70 mb-4">
          {couple.subtitle}
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-royal-800 leading-tight">
          <span className="block italic">{couple.brideFirstName}</span>
          <span className="block my-2 gold-text font-semibold text-2xl sm:text-3xl">
            &amp;
          </span>
          <span className="block italic">{couple.groomFirstName}</span>
        </h1>

        <Divider icon="heart" />

        {/* ---- Parents (Bride's + Groom's) ---- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 text-center">
          {[families.bride, families.groom].map((fam) => (
            <div key={fam.label}>
              <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-gold-500 mb-2">
                {fam.label}
              </p>
              <div className="font-serif text-royal-800 space-y-0.5">
                {fam.parents.map((p) => (
                  <p
                    key={p}
                    className="text-base sm:text-lg italic leading-snug"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Divider />

        {/* ---- Personalized guest greeting ---- */}
        <motion.p
          key={greetingName}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-lg sm:text-xl text-royal-800 mb-3"
        >
          <span className="italic text-royal-700/80">Dear </span>
          <span
            className="gold-text font-semibold italic"
            style={{ fontFamily: "var(--font-great-vibes), cursive" }}
          >
            {greetingName}
          </span>
        </motion.p>

        {/* ---- Invitation wording ---- */}
        <p className="font-serif text-base sm:text-lg italic text-royal-700 max-w-md mx-auto leading-relaxed">
          {invitation.main}
        </p>

        <Divider />

        {/* ---- Date & Time ---- */}
        <div className="font-serif text-royal-800">
          <p className="text-sm tracking-[0.3em] uppercase text-gold-500 mb-2">
            {event.dayName}
          </p>
          <p className="text-2xl sm:text-3xl">{event.dateLabel}</p>
          <p className="text-sm mt-2 text-royal-700/80">{event.timeLabel}</p>
          <p className="text-sm mt-1 italic text-gold-600">
            {event.poruwaLabel}
          </p>
        </div>

        <Divider />

        {/* ---- Venue ---- */}
        <div className="font-sans text-sm text-royal-700/90">
          <p className="font-serif text-lg sm:text-xl italic text-royal-800">
            {venue.name}
          </p>
          {venue.city && (
            <p className="font-sans text-sm text-royal-700/80 mt-1 tracking-wide">
              {venue.city}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
