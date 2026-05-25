"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

export default function Parents() {
  const { families, invitation } = weddingData;

  return (
    <section
      id="parents"
      className="relative w-full px-4 py-14 md:py-20 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
          With the blessings of
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-800 italic">
          Our Beloved Parents
        </h2>
        <Divider />
        <p className="font-serif italic text-royal-700/85 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
          {invitation.blessing}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {[families.bride, families.groom].map((fam, idx) => (
          <motion.div
            key={fam.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: idx * 0.15 }}
            className="card p-6 sm:p-8 text-center"
          >
            <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-500 mb-3">
              {fam.label}
            </p>
            <div className="mx-auto mb-4 w-10 h-px bg-gold-400/60" />
            <div className="font-serif text-royal-800 space-y-1">
              {fam.parents.map((p) => (
                <p
                  key={p}
                  className="text-lg sm:text-xl italic leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
