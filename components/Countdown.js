"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

function calcDiff(target) {
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds, done: false };
}

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown() {
  const { event } = weddingData;
  const target = new Date(event.targetISO).getTime();

  // Start with null on the server to avoid hydration mismatch;
  // populate after mount.
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(calcDiff(target));
    const id = setInterval(() => setTime(calcDiff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = time
    ? [
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Minutes", value: time.minutes },
        { label: "Seconds", value: time.seconds },
      ]
    : [
        { label: "Days", value: "--" },
        { label: "Hours", value: "--" },
        { label: "Minutes", value: "--" },
        { label: "Seconds", value: "--" },
      ];

  const finished = time?.done;

  return (
    <section
      id="countdown"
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
          Counting down to
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-800 italic">
          Our Special Day
        </h2>
        <Divider />
      </motion.div>

      {finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="card mt-6 p-8 sm:p-10 text-center"
        >
          <p className="font-serif text-2xl sm:text-3xl gold-text font-semibold italic">
            Today is the day!
          </p>
          <p className="font-serif text-base sm:text-lg italic text-royal-700 mt-3">
            Thank you for celebrating with us.
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5"
        >
          {units.map((u) => (
            <div
              key={u.label}
              className="card flex flex-col items-center justify-center py-5 sm:py-7"
            >
              <span
                className="font-serif text-3xl sm:text-5xl font-semibold text-royal-800 tabular-nums"
                aria-live="polite"
              >
                {typeof u.value === "number" ? pad(u.value) : u.value}
              </span>
              <span className="mt-2 text-[10px] sm:text-xs font-sans tracking-[0.3em] uppercase text-gold-500">
                {u.label}
              </span>
            </div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
