"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

export default function Footer() {
  const { footer, couple, event } = weddingData;
  return (
    <footer className="relative w-full px-4 pt-10 pb-14 max-w-3xl mx-auto text-center">
      <Divider icon="heart" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p
          className="font-serif italic text-2xl sm:text-3xl gold-text font-semibold"
          style={{ fontFamily: "var(--font-great-vibes), cursive" }}
        >
          {footer.closing}
        </p>
        <p className="mt-3 font-sans text-xs tracking-[0.35em] uppercase text-royal-700/70">
          {couple.monogram} · {event.dateLabel}
        </p>
      </motion.div>
    </footer>
  );
}
