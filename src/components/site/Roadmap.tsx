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
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-0 md:-translate-x-1/2 bg-gold/30" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-6 md:left-1/2 top-0 w-[2px] -translate-x-0 md:-translate-x-1/2 bg-gradient-to-b from-gold-bright via-gold to-gold-dark shadow-[0_0_15px_rgba(232,201,122,0.8)]"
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
                  className="absolute left-6 md:left-1/2 top-2 translate-x-0 md:-translate-x-1/2 h-4 w-4 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(232,201,122,0.6)] z-10"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
