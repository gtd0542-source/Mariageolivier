"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { useMounted } from "@/lib/useMounted";
import { useFestiveSeason } from "@/lib/useFestiveSeason";

type FloatingPetalsProps = {
  count?: number;
  className?: string;
  /** "fixed" pins the layer to the viewport so petals drift over the whole page as you scroll. */
  position?: "absolute" | "fixed";
};

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Gold / sage tones read on both the ivory page and the dark intro screen.
const flakeColors = ["var(--color-gold)", "var(--color-gold-light)", "var(--color-sage)"];

function Snowflake({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
      <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5M3 10.2l3.4.8-1 3.4M21 13.8l-3.4-.8 1-3.4M3 13.8l3.4-.8-1-3.4M21 10.2l-3.4.8 1 3.4" />
    </svg>
  );
}

export function FloatingPetals({ count = 16, className, position = "absolute" }: FloatingPetalsProps) {
  const mounted = useMounted();
  const festive = useFestiveSeason();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const left = seededRandom(i * 7.13) * 100;
        const delay = seededRandom(i * 3.71) * 6;
        const duration = 10 + seededRandom(i * 5.27) * 8;
        const size = 10 + seededRandom(i * 1.91) * 14;
        const drift = (seededRandom(i * 9.37) - 0.5) * 120;
        const rotateStart = seededRandom(i * 2.63) * 360;
        const color = flakeColors[i % flakeColors.length];
        return { id: i, left, delay, duration, size, drift, rotateStart, color };
      }),
    [count]
  );

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${position} inset-0 overflow-hidden ${className ?? ""}`}
    >
      {petals.map((petal) => (
        <motion.span
          key={`${festive ? "flake" : "petal"}-${petal.id}`}
          className={
            festive
              ? "absolute top-[-5%] block drop-shadow-[0_0_4px_rgba(227,207,157,0.6)]"
              : "absolute top-[-5%] rounded-[60%_40%_60%_40%] bg-gradient-to-br from-gold-light to-sage opacity-70"
          }
          style={{
            left: `${petal.left}%`,
            width: festive ? undefined : petal.size,
            height: festive ? undefined : petal.size * 0.8,
          }}
          initial={{ y: "-10vh", x: 0, rotate: petal.rotateStart, opacity: 0 }}
          animate={{
            y: "110vh",
            x: petal.drift,
            rotate: petal.rotateStart + (festive ? 120 : 180),
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: festive ? petal.duration * 1.25 : petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {festive && <Snowflake size={petal.size + 2} color={petal.color} />}
        </motion.span>
      ))}
    </div>
  );
}
