# Social Baug Project Documentation

This document contains all the source code and configuration files for the Social Baug project.

---

## src/components/site/Navbar.tsx

```tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/social-baug-logo.png";

const links = [
  { label: "About", href: "#about" },
  { label: "Vision", href: "#vision" },
  { label: "Experiences", href: "#experiences" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contact", href: "#contact" },
];

const menuEase = "cubic-bezier(0.16, 1, 0.3, 1)"; // expo-out — snappy open, soft settle

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const progressHeight = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <>
      <header
        className="fixed top-4 lg:top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 border shadow-2xl shadow-black/30 overflow-hidden rounded-[32px] lg:rounded-full glass-effect"
        style={{
          backgroundColor: "rgba(15,45,34,0.6)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderColor: scrolled ? "rgba(201,162,75,0.3)" : "rgba(201,162,75,0.15)",
          transition: "border-color 0.4s ease-out",
        }}
      >
        <div className="w-full flex items-center justify-between px-4 py-2 lg:px-10 lg:py-2.5 relative">
          <a href="#top" className="flex items-center gap-3 sm:gap-4 group z-10">
            <img
              src={logo}
              alt="Social Baug"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            <div className="flex flex-col leading-tight justify-center items-center">
              <span className="font-display text-gold-bright text-xs sm:text-sm tracking-[0.3em] pl-[0.3em]">
                SOCIAL
              </span>
              <span className="flex items-center justify-between w-full mt-0.5 gap-2">
                <span className="block h-px flex-grow bg-gradient-to-r from-transparent to-gold/80 rounded-full" />
                <span className="font-display text-gold-gradient text-xs sm:text-sm tracking-[0.3em] pl-[0.3em]">
                  BAUG
                </span>
                <span className="block h-px flex-grow bg-gradient-to-l from-transparent to-gold/80 rounded-full" />
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 absolute left-1/2 -translate-x-1/2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm xl:text-base text-gold hover:text-gold-bright transition-colors font-sans tracking-wide after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop Enquire Button */}
          <div className="z-10 hidden lg:flex items-center ml-auto">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-gold/60 px-5 py-2 text-xs xl:text-sm uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-forest-deep transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(201,162,75,0.4)]"
            >
              Enquire
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex flex-col justify-around items-center w-9 h-9 p-1.5 focus:outline-none z-50 rounded-lg hover:bg-gold/10 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <motion.span
              animate={mobileMenuOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-gradient-to-r from-gold-bright via-gold to-gold-dark rounded-full shadow-[0_0_6px_rgba(201,162,75,0.6)] origin-center"
            />
            <motion.span
              animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-gradient-to-r from-gold-bright via-gold to-gold-dark rounded-full shadow-[0_0_6px_rgba(201,162,75,0.6)] origin-center"
            />
            <motion.span
              animate={mobileMenuOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-gradient-to-r from-gold-bright via-gold to-gold-dark rounded-full shadow-[0_0_6px_rgba(201,162,75,0.6)] origin-center"
            />
          </button>
        </div>

        {/* Mobile dropdown — smooth vertical roll-down */}
        <div
          className="lg:hidden overflow-hidden"
          style={{
            maxHeight: mobileMenuOpen ? "500px" : "0px",
            transition: "max-height 600ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="border-t border-gold/15">
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base text-gold hover:text-gold-bright font-sans tracking-wide py-2.5 px-4 rounded-lg hover:bg-gold/10 hover:translate-x-1 transition-all duration-200 flex items-center justify-between group"
                  style={{
                    opacity: mobileMenuOpen ? 1 : 0,
                    transform: mobileMenuOpen ? "translateY(0)" : "translateY(-6px)",
                    transition: mobileMenuOpen
                      ? `opacity 0.35s ease-out ${0.15 + i * 0.07}s, transform 0.35s ease-out ${0.15 + i * 0.07}s`
                      : "opacity 0.15s ease-in, transform 0.15s ease-in",
                  }}
                >
                  <span>{l.label}</span>
                  <span className="text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    →
                  </span>
                </a>
              ))}
              <div
                className="pt-3 mt-1 border-t border-gold/20"
                style={{
                  opacity: mobileMenuOpen ? 1 : 0,
                  transition: mobileMenuOpen
                    ? `opacity 0.35s ease-out ${0.15 + links.length * 0.07}s`
                    : "opacity 0.1s ease-in",
                }}
              >
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center rounded-full border border-gold/60 px-6 py-2.5 text-sm uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-forest-deep active:bg-gold active:text-forest-deep transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  Enquire
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Scroll progress vine */}
      <div className="fixed left-0 top-0 h-full w-[3px] z-40 pointer-events-none hidden md:block">
        <div className="h-full w-full bg-gold/10" />
        <motion.div
          style={{ height: progressHeight }}
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_12px_rgba(232,201,122,0.6)]"
        />
      </div>
    </>
  );
}
```

---

## src/components/site/Hero.tsx

```tsx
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
          style={{ filter: "sepia(0.2) saturate(1.15) brightness(1.08)" }}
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
```

---

## src/components/site/Roadmap.tsx

```tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Fireflies, GoldDivider } from "./Ornaments";

const steps = [
  {
    year: "Phase I",
    title: "The Garden Takes Root",
    desc: "Social Baug opens its doors as an experiential venue in Ahmedabad — weddings, concerts and private celebrations shaped by nature.",
  },
  {
    year: "Phase II",
    title: "Signature Event Properties",
    desc: "Curated originals across music, food and culture — intimate concerts, seasonal gatherings, dining series and artistic showcases created for Social Baug.",
  },
  {
    year: "Phase III",
    title: "Creative Collaborations",
    desc: "Working with artists, chefs, designers, musicians and performers to bring original concepts to the city.",
  },
  {
    year: "Phase IV",
    title: "A Cultural Destination",
    desc: "Social Baug grows into a recognised cultural and social destination — a place people return to for experiences, not just events.",
  },
];

export function Roadmap() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="roadmap" className="relative overflow-hidden forest-bg py-14 md:py-20 text-ivory">
      <Fireflies count={12} />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">The Long View</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
            Our plans for <em className="italic text-gold-bright">Social Baug</em>.
          </h2>
          <GoldDivider />
          <p className="mx-auto max-w-2xl text-ivory/75 text-lg leading-relaxed">
            The beginning of a larger vision — a destination that continues to evolve with new
            experiences, formats and creative collaborations.
          </p>
        </div>

        <div ref={ref} className="relative mt-20">
          {/* vine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gold/30" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_15px_rgba(232,201,122,0.8)]"
          />

          <div className="space-y-16">
            {steps.map((s, i) => (
              <motion.div
                key={s.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${
                  i % 2 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div
                  className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-16" : "md:text-right md:pr-16"}`}
                >
                  <p className="text-gold text-xs tracking-[0.35em] uppercase">{s.year}</p>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl text-ivory">{s.title}</h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed">{s.desc}</p>
                </div>
                <div className="hidden md:block" />

                {/* node - always visible and centered */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute left-1/2 top-2 -translate-x-1/2 h-4 w-4 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(232,201,122,0.6)] z-10"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## src/App.tsx

```tsx
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Vision } from "@/components/site/Vision";
import { Experiences } from "@/components/site/Experiences";
import { Roadmap } from "@/components/site/Roadmap";
import { Closing } from "@/components/site/Closing";
import { Contact } from "@/components/site/Contact";
import { MasterBackground } from "@/components/site/MasterBackground";

function App() {
  return (
    <main className="relative text-ivory">
      <MasterBackground />
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Experiences />
      <Roadmap />
      <Closing />
      <Contact />
    </main>
  );
}

export default App;
```

---

## tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: "var(--forest-deep)",
          DEFAULT: "var(--forest)",
        },
        emerald: "var(--emerald)",
        gold: {
          bright: "var(--gold-bright)",
          DEFAULT: "var(--gold)",
          dark: "var(--gold-dark)",
        },
        ivory: "var(--ivory)",
        cream: "var(--cream)",
        sage: "var(--sage)",
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        devanagari: ["var(--font-devanagari)"],
        playwrite: ["var(--font-playwrite)"],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".hairline": {
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201, 162, 75, 0.7), transparent)",
        },
        ".text-gold-gradient": {
          background:
            "linear-gradient(180deg, var(--gold-bright) 0%, var(--gold) 55%, var(--gold-dark) 100%)",
          "-webkit-background-clip": "text",
          "background-clip": "text",
          color: "transparent",
        },
        ".paper-texture": {
          "background-image":
            "radial-gradient(rgba(201, 162, 75, 0.1) 1px, transparent 1px), radial-gradient(rgba(201, 162, 75, 0.06) 1px, transparent 1px)",
          "background-size": "24px 24px, 40px 40px",
          "background-position": "0 0, 12px 20px",
        },
        ".forest-bg": {
          background: "transparent",
          position: "relative",
        },
        ".glass-effect": {
          "will-change": "transform",
          "backface-visibility": "hidden",
          "-webkit-backface-visibility": "hidden",
          transform: "translateZ(0)",
          "-webkit-transform": "translateZ(0)",
        },
      });
    },
  ],
};
```

---

## src/styles.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --radius: 0.5rem;

  /* Brand palette */
  --forest-deep: #0f2d22;
  --forest: #123527;
  --emerald: #1b4332;
  --gold: #c9a24b;
  --gold-bright: #e8c97a;
  --gold-dark: #b8860b;
  --ivory: #fbf6ec;
  --cream: #f3ecdd;
  --sage: #e4e9dd;

  /* Shadcn-mapped defaults (light editorial base) */
  --background: var(--ivory);
  --foreground: #1a2e23;
  --card: var(--cream);
  --card-foreground: #1a2e23;
  --popover: var(--ivory);
  --popover-foreground: #1a2e23;
  --primary: var(--forest-deep);
  --primary-foreground: var(--ivory);
  --secondary: var(--sage);
  --secondary-foreground: var(--forest-deep);
  --muted: var(--cream);
  --muted-foreground: #6b7c6f;
  --accent: var(--gold);
  --accent-foreground: var(--forest-deep);
  --destructive: #ef4444;
  --destructive-foreground: var(--ivory);
  --border: #d1d9d6;
  --input: #d1d9d6;
  --ring: var(--gold);

  /* Font families */
  --font-serif: "Cormorant Garamond", ui-serif, Georgia, serif;
  --font-display: "Playfair Display", ui-serif, Georgia, serif;
  --font-sans: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --font-devanagari: "Tiro Devanagari Hindi", "Cormorant Garamond", serif;
  --font-playwrite: "Playwrite NZ", cursive;
}

@layer base {
  * {
    border-color: var(--border);
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: transparent;
    color: var(--foreground);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: var(--font-display);
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  ::selection {
    background: rgba(201, 162, 75, 0.45);
    color: var(--forest-deep);
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

---

## src/assets/

The following image assets are included in the project:

- `Social_baug_bg.png` - Background image
- `exp-concert.jpg` - Concert experience image
- `exp-corporate.jpg` - Corporate event experience image
- `exp-cultural.jpg` - Cultural event experience image
- `exp-dining.jpg` - Dining experience image
- `exp-festive.jpg` - Festive celebration experience image
- `exp-wedding.jpg` - Wedding experience image
- `frontpage_logo.png` - Main logo for the hero section
- `social-baug-logo.png` - Navigation bar logo

---

## Notes

- **SectionHeader.tsx** and **Divider.tsx** do not exist in the project structure
- The components use Framer Motion for animations
- The project uses a custom color palette with forest green and gold tones
- Tailwind CSS is configured with custom utilities for the design system
- The site includes responsive design with mobile navigation
- Images are stored in the assets folder and imported as modules

---

*Generated documentation for Social Baug project*