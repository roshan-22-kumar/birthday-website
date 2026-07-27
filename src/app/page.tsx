"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { AnimatePresence } from "framer-motion";
import LockScreen      from "@/components/layout/LockScreen";
import LoadingScreen   from "@/components/layout/LoadingScreen";
import Navbar          from "@/components/layout/Navbar";
import HeroSection     from "@/components/hero/HeroSection";
import CountdownSection from "@/components/countdown/CountdownSection";
import GallerySection  from "@/components/gallery/GallerySection";
import TimelineSection from "@/components/timeline/TimelineSection";
import VideosSection   from "@/components/videos/VideosSection";
import LetterSection   from "@/components/letter/LetterSection";
import ReasonsSection  from "@/components/reasons/ReasonsSection";
import WishesSection   from "@/components/wishes/WishesSection";
import ConfettiSection from "@/components/animations/ConfettiSection";
import Footer          from "@/components/footer/Footer";
import StarField       from "@/components/common/StarField";
import CursorTrail     from "@/components/common/CursorTrail";
import AuroraBackground from "@/components/common/AuroraBackground";

type Stage = "locked" | "loading" | "ready";
const KEY   = "Kaaa-unlocked";
const EVENT = "Kaaa-unlock-change";

function sub(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
const snap       = () => sessionStorage.getItem(KEY) === "true";
const snapServer = () => false;

export default function Home() {
  const wasUnlocked = useSyncExternalStore(sub, snap, snapServer);
  const [stage, setStage] = useState<Stage>("locked");

  useEffect(() => {
    if (wasUnlocked && stage === "locked") {
      const id = requestAnimationFrame(() => setStage("loading"));
      return () => cancelAnimationFrame(id);
    }
  }, [wasUnlocked, stage]);

  useEffect(() => {
    if (stage !== "loading") return;
    const t = setTimeout(() => setStage("ready"), 2400);
    return () => clearTimeout(t);
  }, [stage]);

  const handleUnlock = () => {
    sessionStorage.setItem(KEY, "true");
    window.dispatchEvent(new Event(EVENT));
    setStage("loading");
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {stage === "locked" && <LockScreen key="lock" onUnlock={handleUnlock} />}
      </AnimatePresence>

      {stage === "loading" && <LoadingScreen isLoading />}

      {stage === "ready" && (
        <>
          {/* Global ambient layers */}
          <AuroraBackground />
          <StarField />
          <CursorTrail />

          <main className="flex flex-col w-full relative" style={{ zIndex: 1 }}>
            <Navbar />
            <HeroSection />
            <CountdownSection />
            <GallerySection />
            <TimelineSection />
            <VideosSection />
            <LetterSection />
            <ReasonsSection />
            <WishesSection />
            <ConfettiSection />
            <Footer />
          </main>
        </>
      )}
    </>
  );
}
