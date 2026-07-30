import { motion } from "framer-motion";
import { GoldDivider } from "./Ornaments";

const paragraphs = [
  "Social Baug is an experiential event space created to bring people closer to nature, culture and meaningful celebration.",
  "Designed as more than just a venue, it is a living, breathing space where every gathering feels immersive — surrounded by greenery, shaped by thoughtful design, and offered as a refreshing alternative to conventional banquet halls and party plots.",
  "From weddings and intimate celebrations to concerts, cultural showcases and curated experiences, Social Baug is a versatile canvas that transforms with every occasion.",
];

export function About() {
  return (
    <section
      id="about"
      className="relative paper-texture flex flex-col items-center justify-center py-10 md:py-16 px-4 sm:px-6 md:px-8 w-full max-w-none mx-auto min-h-[100svh]"
      style={{
        margin: "0",
        borderRadius: "0",
        overflow: "hidden",
        boxShadow: "0 16px 40px rgba(0,0,0,.3)",
        background: "linear-gradient(145deg, #fdf6e3 0%, #f7e8c4 35%, #f0dca8 70%, #ede0b0 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-none px-2 sm:px-4">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center text-xs uppercase tracking-[0.4em] text-gold-dark"
        >
          About Social Baug
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-4 text-center font-display text-4xl md:text-6xl text-forest-deep leading-[1.05]"
        >
          Where nature <em className="font-serif italic text-gold-dark">becomes</em> the setting.
        </motion.h2>

        <GoldDivider label="॥" />

        <div className="mx-auto max-w-5xl space-y-8 px-4 md:px-8 text-center">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="text-lg md:text-xl md:leading-loose text-forest-deep/85 font-playwrite"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="relative mt-20 mx-auto max-w-4xl text-center px-4 md:px-8"
        >
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl text-gold/40 font-display">
            "
          </span>
          <p className="font-serif italic text-2xl md:text-4xl text-forest-deep leading-relaxed">
            The most memorable celebrations are not created by decoration alone —
            they are created through atmosphere, emotion, food, music, nature and the
            people who come together.
          </p>
          <span className="block text-6xl text-gold/40 font-display leading-none mt-1">"</span>
          <div className="mt-5 flex items-center justify-center gap-3 text-gold-dark">
            <span className="h-px w-8 bg-gold-dark/60" />
            <span className="text-xs tracking-[0.3em] uppercase">Our belief</span>
            <span className="h-px w-8 bg-gold-dark/60" />
          </div>
        </motion.blockquote>
      </div>
    </section>
  );
}

