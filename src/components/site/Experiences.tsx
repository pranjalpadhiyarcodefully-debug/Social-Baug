import { motion } from "framer-motion";
import wedding from "@/assets/exp-wedding.jpg";
import concert from "@/assets/exp-concert.jpg";
import cultural from "@/assets/exp-cultural.jpg";
import dining from "@/assets/exp-dining.jpg";
import corporate from "@/assets/exp-corporate.jpg";
import festive from "@/assets/exp-festive.jpg";
import { GoldDivider } from "./Ornaments";

const items = [
  {
    img: wedding,
    tag: "01",
    title: "Weddings & Private Celebrations",
    desc: "Ceremonies and receptions designed around the story of two people.",
  },
  {
    img: concert,
    tag: "02",
    title: "Live Music & Intimate Concerts",
    desc: "Acoustic sets and small-format shows under open skies.",
  },
  {
    img: cultural,
    tag: "03",
    title: "Cultural & Experiential Shows",
    desc: "Classical, contemporary and folk performances staged with intent.",
  },
  {
    img: festive,
    tag: "04",
    title: "Festive & Community Gatherings",
    desc: "Seasonal celebrations that bring people together around tradition.",
  },
  {
    img: corporate,
    tag: "05",
    title: "Corporate & Brand Showcases",
    desc: "Considered experiences for launches, retreats and premieres.",
  },
  {
    img: dining,
    tag: "06",
    title: "Food-led Events & Curated Dining",
    desc: "Chef tables, tasting menus and long-table dinners in the garden.",
  },
];

export function Experiences() {
  return (
    <section
      id="experiences"
      className="relative paper-texture py-10 md:py-16 px-4 sm:px-6 md:px-8 w-full max-w-none mx-auto min-h-[100svh] flex flex-col justify-center"
      style={{
        margin: "0",
        borderRadius: "0",
        overflow: "hidden",
        boxShadow: "0 16px 40px rgba(0,0,0,.3)",
        background: "linear-gradient(160deg, #fdf6e3 0%, #f5e6c0 40%, #ede0b0 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-none px-2 sm:px-4">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold-dark">What We Host</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-forest-deep leading-[1.05]">
            More than an <em className="italic text-gold-dark">event venue</em>.
          </h2>
          <GoldDivider />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-forest-deep shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-gold/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-3 text-gold text-xs tracking-[0.3em]">
                  <span>{item.tag}</span>
                  <span className="h-px w-8 bg-gold/60" />
                </div>
                <h3 className="mt-2 font-display text-2xl text-ivory leading-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-ivory/70 text-sm leading-relaxed max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
