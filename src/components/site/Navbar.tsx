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
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <header
        className="fixed top-4 lg:top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 border shadow-2xl shadow-black/30 overflow-hidden rounded-[32px] lg:rounded-full backdrop-blur-md"
        style={{
          backgroundColor: scrolled ? "rgba(15,45,34,0.85)" : "rgba(15,45,34,0.65)",
          borderColor: scrolled ? "rgba(201,162,75,0.3)" : "rgba(201,162,75,0.15)",
          transition: "background-color 0.3s ease, border-color 0.3s ease",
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
              <span className="font-display text-gold-bright text-xs sm:text-sm tracking-[0.3em] pl-[0.3em]">SOCIAL</span>
              <span className="flex items-center justify-between w-full mt-0.5 gap-2">
                <span className="block h-px flex-grow bg-gradient-to-r from-transparent to-gold/80 rounded-full" />
                <span className="font-display text-gold-gradient text-xs sm:text-sm tracking-[0.3em] pl-[0.3em]">BAUG</span>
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
          <div className="z-10 hidden lg:flex items-center">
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
                  <span className="text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity font-bold">→</span>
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
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute top-0 left-0 h-full w-full bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_12px_rgba(232,201,122,0.6)]"
        />
      </div>
    </>
  );
}
