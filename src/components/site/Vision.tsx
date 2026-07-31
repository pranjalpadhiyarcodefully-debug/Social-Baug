import { motion } from "framer-motion";
import { Fireflies, GoldDivider } from "./Ornaments";

const pillars = [
  {
    title: "Intimate Weddings",
    desc: "Ceremonies that feel personal, held under a canopy of greenery and warm light.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M24 6c-4 8-14 10-14 20a14 14 0 0028 0c0-10-10-12-14-20z" />
        <path d="M24 26v14M18 34h12" />
      </svg>
    ),
  },
  {
    title: "Soulful Concerts",
    desc: "Small-format music experiences where every note is close, honest and heard.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="18" cy="34" r="4" />
        <circle cx="34" cy="30" r="4" />
        <path d="M22 34V12l16-4v22" />
      </svg>
    ),
  },
  {
    title: "Rooted Cultural Events",
    desc: "Traditions, stories and craft — reframed with modern care and calm attention.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M24 6l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" />
      </svg>
    ),
  },
];

export function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden forest-bg py-14 md:py-20 text-ivory">
      <Fireflies count={14} />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-xs uppercase tracking-[0.4em] text-gold"
        >
          Our Vision
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="mt-4 text-center font-display text-4xl md:text-6xl leading-[1.05] text-ivory"
        >
          Celebrations that feel <em className="italic text-gold-bright">rooted</em>,
          <br className="hidden md:block" /> personal and unforgettable.
        </motion.h2>

        <GoldDivider />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto max-w-2xl text-center text-lg text-ivory/75 leading-relaxed"
        >
          Social Baug brings the openness of nature together with the comfort, detailing and
          hospitality of a thoughtfully managed destination — a setting that complements the
          environment rather than overpowering it. Step away from the noise of the city and into
          something calm, authentic and full of character.
        </motion.p>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-gold/20 bg-forest-deep/60 backdrop-blur-sm p-8 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-b from-gold/10 to-transparent" />
              <div className="relative text-gold-bright">{p.icon}</div>
              <h3 className="relative mt-6 font-display text-2xl text-ivory">{p.title}</h3>
              <p className="relative mt-3 text-ivory/70 leading-relaxed">{p.desc}</p>
              <div className="relative mt-6 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
