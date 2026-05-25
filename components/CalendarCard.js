"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarCard() {
  const { event } = weddingData;
  const { year, month, day, dayName, ceremony, timeRange, poruwaLabel } =
    event;

  // Build month grid
  const firstDay = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const monthName = new Date(year, month, 1).toLocaleString("en-US", {
    month: "long",
  });

  return (
    <section
      id="calendar"
      className="relative w-full px-4 py-14 md:py-20 max-w-3xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
          Save the Date
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-800 italic">
          {monthName} {year}
        </h2>
        <Divider />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="card mt-6 p-5 sm:p-8"
      >
        {/* Weekday header */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
          {DAYS.map((d) => (
            <div
              key={d}
              className="text-center text-[10px] sm:text-xs font-sans tracking-[0.2em] uppercase text-royal-700/70 py-1"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {cells.map((cell, i) => {
            const isTarget = cell === day;
            return (
              <div
                key={i}
                className="aspect-square flex items-center justify-center"
              >
                {cell ? (
                  isTarget ? (
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 14,
                        delay: 0.4,
                      }}
                      className="relative w-full h-full flex items-center justify-center"
                    >
                      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-royal-500 to-royal-700 shadow-card" />
                      <span className="absolute inset-0 rounded-full ring-2 ring-gold-400/80" />
                      <span className="relative font-serif text-lg sm:text-xl font-semibold text-white">
                        {cell}
                      </span>
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-gold-300 shadow" />
                    </motion.div>
                  ) : (
                    <span className="font-serif text-sm sm:text-base text-royal-800/85">
                      {cell}
                    </span>
                  )
                ) : (
                  <span className="text-transparent">·</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="divider-line mt-6 mb-4" />

        <div className="text-center font-serif">
          <p className="text-sm tracking-[0.3em] uppercase text-gold-500">
            {dayName}
          </p>
          <p className="text-2xl sm:text-3xl text-royal-800 mt-1">
            {day} {monthName} {year}
          </p>
          <p className="text-sm sm:text-base text-royal-700/85 mt-2">
            {ceremony} ·{" "}
            <span className="font-semibold text-royal-800">{timeRange}</span>
          </p>
          {poruwaLabel && (
            <p className="text-sm italic text-gold-600 mt-1">{poruwaLabel}</p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
