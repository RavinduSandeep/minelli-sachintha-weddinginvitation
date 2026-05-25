"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

export default function Venue() {
  const { venue, event } = weddingData;

  return (
    <section
      id="venue"
      className="relative w-full px-4 py-14 md:py-20 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
          The Celebration
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-800 italic">
          Venue &amp; Directions
        </h2>
        <Divider />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="card mt-6 overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-5">
          {/* Address */}
          <div className="md:col-span-2 p-6 sm:p-8 text-center md:text-left flex flex-col justify-center">
            <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-500 mb-3">
              Reception &amp; Ceremony
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl italic text-royal-800">
              {venue.name}
            </h3>
            {venue.city && (
              <p className="font-sans text-sm text-royal-700/85 mt-1 tracking-wide">
                {venue.city}
              </p>
            )}
            <p className="font-sans text-sm text-royal-700/85 mt-3">
              <span className="block">
                <span className="font-medium">{event.dayName},</span>{" "}
                {event.dateLabel}
              </span>
              <span className="block">{event.timeRange}</span>
              {event.poruwaLabel && (
                <span className="block italic text-gold-600 mt-1">
                  {event.poruwaLabel}
                </span>
              )}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center md:justify-start">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-royal-700 text-white text-sm font-medium tracking-wide shadow-card hover:bg-royal-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 22s-7-7.58-7-12a7 7 0 1 1 14 0c0 4.42-7 12-7 12Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                Open in Google Maps
              </a>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-royal-800 border border-gold-400/70 text-sm font-medium tracking-wide shadow-soft hover:bg-gold-100/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m4 12 16-8-8 16-2-6-6-2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="md:col-span-3 min-h-[260px] sm:min-h-[340px] relative">
            <iframe
              title="Wedding venue map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                venue.embedQuery
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
