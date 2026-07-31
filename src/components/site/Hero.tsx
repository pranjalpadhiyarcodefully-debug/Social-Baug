import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import logo from "@/assets/frontpage_logo.png";
import { Fireflies } from "./Ornaments";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden forest-bg"
    >
      {/* Light rays overlay */}

      {/* Light rays */}
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/4 h-[120vh] w-[30vw] rotate-12 bg-gradient-to-b from-gold-bright/10 to-transparent blur-3xl" />
        <div className="absolute -top-40 right-1/5 h-[120vh] w-[25vw] -rotate-6 bg-gradient-to-b from-gold-bright/8 to-transparent blur-3xl" />
      </motion.div>

      <Fireflies count={22} />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
      >
        <motion.img
          src={logo}
          alt="Social Baug — golden banyan tree logo on forest green"
          width={220}
          height={220}
          loading="eager"
          decoding="async"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: "sepia(0.3) saturate(0.78) brightness(0.93)" }}
          className="h-56 w-56 md:h-80 md:w-80 lg:h-96 lg:w-96 rounded-full object-cover ring-1 ring-gold/50 shadow-[0_0_80px_rgba(201,162,75,0.4),0_0_40px_rgba(232,201,122,0.3)]"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-8 max-w-xl font-serif italic text-lg md:text-2xl text-ivory/85"
        >
          Where nature becomes the setting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm uppercase tracking-[0.22em] text-forest-deep font-medium shadow-[0_10px_30px_-10px_rgba(201,162,75,0.6)] hover:bg-gold-bright transition-all hover:-translate-y-0.5"
          >
            Discover
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gold/80"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block h-8 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
