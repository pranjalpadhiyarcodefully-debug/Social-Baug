import { motion } from "framer-motion";
import { memo, useMemo } from "react";
import logo from "@/assets/social-baug-logo.png";

export const GoldDivider = memo(function GoldDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-4 my-8">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="h-px w-24 md:w-40 origin-right bg-gradient-to-l from-gold to-transparent"
      />
      {label ? (
        <span className="font-devanagari text-gold text-lg select-none">
          {label}
        </span>
      ) : (
        <img src={logo} alt="Tree icon" className="w-5 h-5 object-contain brightness-150 contrast-125 drop-shadow-[0_0_2px_rgba(201,162,75,0.8)]" />
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="h-px w-24 md:w-40 origin-left bg-gradient-to-r from-gold to-transparent"
      />
    </div>
  );
});

export const Fireflies = memo(function Fireflies({ count = 18 }: { count?: number }) {
  const items = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: (i * 53) % 100,
      top: (i * 37) % 100,
      dur: 6 + (i % 5) * 1.4,
      delay: (i % 7) * 0.6,
      size: 2 + (i % 3),
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <span
          key={item.id}
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            width: item.size,
            height: item.size,
            boxShadow: "0 0 8px 2px rgba(232,201,122,0.7)",
            animation: `firefly-drift ${item.dur}s ease-in-out ${item.delay}s infinite`,
          }}
          className="absolute block rounded-full bg-gold-bright"
        />
      ))}
    </div>
  );
});

export const VineSVG = memo(function VineSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <motion.path
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
        d="M100 0 C 120 60, 60 100, 100 160 S 140 260, 100 320 S 60 380, 100 400"
      />
      {[60, 140, 220, 300].map((y, i) => (
        <motion.circle
          key={i}
          cx={i % 2 ? 90 : 110}
          cy={y}
          r="3"
          fill="currentColor"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.25, duration: 0.5 }}
        />
      ))}
    </svg>
  );
});
