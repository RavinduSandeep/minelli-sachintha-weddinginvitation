"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Envelope from "@/components/Envelope";
import Hero from "@/components/Hero";
import CalendarCard from "@/components/CalendarCard";
import Countdown from "@/components/Countdown";
import Venue from "@/components/Venue";
import RSVP from "@/components/RSVP";
import Footer from "@/components/Footer";
import MusicToggle from "@/components/MusicToggle";

export default function Page() {
  const [opened, setOpened] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [guestName, setGuestName] = useState("");

  // Read the personalized guest name from `?guest=...` once on mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("guest");
    if (raw) setGuestName(raw.trim());
  }, []);

  // Lock body scroll while the envelope screen is active.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
    // Remove envelope from DOM after the fade-out.
    setTimeout(() => setShowEnvelope(false), 900);
  };

  const handleReplay = () => {
    setShowEnvelope(true);
    setOpened(false);
    // Scroll to top so the envelope is centered.
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="relative w-full">
      <AnimatePresence>
        {showEnvelope && <Envelope onOpen={handleOpen} />}
      </AnimatePresence>

      <AnimatePresence>
        {opened && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          >
            <Hero onReplay={handleReplay} guestName={guestName} />
            <CalendarCard />
            <Countdown />
            <Venue />
            <RSVP guestName={guestName} />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Music toggle — appears only after the envelope opens. */}
      {opened && <MusicToggle />}
    </main>
  );
}
