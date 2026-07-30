import { motion } from "framer-motion";

export function Closing() {
  return (
    <section className="relative overflow-hidden forest-bg">


      <div className="relative z-10 mx-auto max-w-5xl flex flex-col items-center justify-center px-4 py-16 md:py-20 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-xs uppercase tracking-[0.4em] text-gold-bright"
        >
          A New Kind of Celebration
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1 }}
          className="mt-6 font-display text-4xl md:text-5xl text-ivory leading-[1.15]"
        >
          A space where{" "}
          <em className="italic text-gold-bright">nature sets the mood</em>{" "}
          and every celebration finds its own identity.
        </motion.h2>

      </div>
    </section>
  );
}
