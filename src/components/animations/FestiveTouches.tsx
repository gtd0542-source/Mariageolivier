"use client";

import { motion } from "framer-motion";
import { festive } from "@/data/content";
import { useFestiveSeason } from "@/lib/useFestiveSeason";

function Sparkle({
  size = 10,
  className,
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4.6 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** "✦ Joyeuses fêtes ✦" ribbon shown above the hero kicker in December. */
export function FestiveBadge() {
  const active = useFestiveSeason();
  if (!active) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mb-5 flex items-center gap-3 text-gold-light"
    >
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-light/80 sm:w-14" />
      <Sparkle size={11} className="festive-twinkle" />
      <span className="font-display text-lg italic tracking-wide text-shadow-soft sm:text-xl">
        {festive.badge}
      </span>
      <Sparkle size={11} className="festive-twinkle [animation-delay:1.1s]" />
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-light/80 sm:w-14" />
    </motion.div>
  );
}

const stars = [
  { top: "14%", left: "9%", size: 14, delay: "0s" },
  { top: "22%", left: "86%", size: 18, delay: "0.8s" },
  { top: "38%", left: "18%", size: 9, delay: "1.6s" },
  { top: "62%", left: "90%", size: 11, delay: "0.4s" },
  { top: "72%", left: "6%", size: 16, delay: "2.1s" },
  { top: "10%", left: "62%", size: 9, delay: "1.2s" },
  { top: "82%", left: "74%", size: 12, delay: "2.6s" },
  { top: "30%", left: "70%", size: 8, delay: "3s" },
];

/** Twinkling gold stars and a warm glow layered over the hero photo in December. */
export function FestiveSky() {
  const active = useFestiveSeason();
  if (!active) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(227,207,157,0.22),transparent_60%)]" />
      {stars.map((s, i) => (
        <span key={i} className="absolute text-gold-light" style={{ top: s.top, left: s.left }}>
          {/* per-star delay so they don't blink in unison */}
          <Sparkle
            size={s.size}
            className="festive-twinkle drop-shadow-[0_0_6px_rgba(227,207,157,0.9)]"
            style={{ animationDelay: s.delay }}
          />
        </span>
      ))}
    </div>
  );
}

/** Seasonal wish line on the intro screen. */
export function FestiveIntroLine() {
  const active = useFestiveSeason();
  if (!active) return null;
  return (
    <motion.p
      className="flex items-center gap-2 font-body text-xs uppercase tracking-[0.3em] text-gold-light/90"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.8 }}
    >
      <Sparkle size={9} className="festive-twinkle" />
      {festive.introLine}
      <Sparkle size={9} className="festive-twinkle [animation-delay:1.1s]" />
    </motion.p>
  );
}

/** Seasonal wish in the footer. */
export function FestiveFooterWish() {
  const active = useFestiveSeason();
  if (!active) return null;
  return (
    <p className="mt-12 flex items-center justify-center gap-3 text-center font-display text-base italic text-gold-light sm:text-lg">
      <Sparkle size={10} className="festive-twinkle shrink-0" />
      {festive.footerWish}
      <Sparkle size={10} className="festive-twinkle shrink-0 [animation-delay:1.1s]" />
    </p>
  );
}
