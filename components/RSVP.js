"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import Divider from "./Divider";

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.11 4.91A10 10 0 0 0 3.6 18l-1.5 4 4.1-1.45A10 10 0 1 0 19.1 4.91Zm-7.1 16a8 8 0 0 1-4.07-1.12l-.29-.17-2.43.86.83-2.37-.18-.3a8 8 0 1 1 6.13 3.1Zm4.55-5.94c-.25-.13-1.48-.74-1.7-.82-.23-.08-.4-.13-.56.12s-.65.82-.8.99c-.15.17-.3.18-.55.06a6.55 6.55 0 0 1-1.94-1.2 7.27 7.27 0 0 1-1.35-1.69c-.14-.24 0-.37.11-.5.12-.13.25-.3.37-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.34-.77-1.83-.2-.49-.42-.42-.57-.42h-.48a.93.93 0 0 0-.68.32 2.83 2.83 0 0 0-.89 2.13 4.95 4.95 0 0 0 1.04 2.62A11.3 11.3 0 0 0 13 17.45c.71.31 1.27.49 1.71.62.72.23 1.37.2 1.89.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.13-.23-.21-.48-.34Z" />
    </svg>
  );
}

export default function RSVP() {
  const { rsvp } = weddingData;

  return (
    <section
      id="rsvp"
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
          Kindly Respond
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-800 italic">
          R.S.V.P.
        </h2>
        <p className="mt-2 font-serif italic text-royal-700/85">
          {rsvp.note}
        </p>
        <Divider />
      </motion.div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {rsvp.contacts.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="card p-6 text-center"
          >
            <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-500">
              {c.side ?? (i === 0 ? "Groom's side" : "Bride's side")}
            </p>
            <h3 className="mt-2 font-serif text-2xl italic text-royal-800">
              {c.name}
            </h3>
            <p className="mt-1 font-serif text-royal-700 tracking-wide">
              {c.phone}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
              <a
                href={`tel:${c.tel ?? c.phone.replace(/\s/g, "")}`}
                aria-label={`Call ${c.name}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-royal-700 text-white text-sm font-medium shadow-card hover:bg-royal-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
              >
                <PhoneIcon />
                Call
              </a>
              <a
                href={`https://wa.me/${c.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${c.name}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-royal-800 border border-gold-400/70 text-sm font-medium shadow-soft hover:bg-gold-100/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
