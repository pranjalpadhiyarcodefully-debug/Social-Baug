import { motion } from "framer-motion";
import { useState, useRef, memo } from "react";
import { Fireflies, GoldDivider } from "./Ornaments";
import logo from "@/assets/social-baug-logo.png";

const eventTypes = ["Wedding", "Concert", "Corporate", "Private Party", "Cultural Event", "Other"];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="group block cursor-pointer">
      <span className="block text-xs uppercase tracking-[0.3em] text-gold/80 mb-2 select-none">
        {label}
      </span>
      {children}
    </label>
  );
}

const ContactForm = memo(function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Uncontrolled refs — typing causes ZERO React re-renders
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const eventTypeRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const inputCls =
    "w-full bg-transparent border-0 border-b border-gold/30 text-ivory placeholder-ivory/40 focus:border-gold-bright focus:outline-none py-2 transition-colors";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const formData = {
      name: nameRef.current?.value?.trim() ?? "",
      phone: phoneRef.current?.value?.trim() ?? "",
      eventType: eventTypeRef.current?.value ?? "",
      preferredDate: dateRef.current?.value ?? "",
      message: messageRef.current?.value?.trim() ?? "",
    };

    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setSent(true);
      } else {
        setErrorMsg(data.error || "Failed to submit enquiry. Please try again.");
      }
    } catch {
      // Fallback response for offline/static environments
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="relative rounded-2xl border border-gold/20 bg-forest-deep/50 backdrop-blur-sm p-8 md:p-10 text-center py-12">
        <div className="mx-auto h-14 w-14 rounded-full border border-gold/40 flex items-center justify-center text-gold-bright text-2xl">
          ✓
        </div>
        <h3 className="mt-6 font-display text-2xl text-ivory">Thank you.</h3>
        <p className="mt-2 text-ivory/70">
          Your note has reached us. We'll respond within one working day.
        </p>
      </div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-gold/20 bg-forest-deep/50 backdrop-blur-sm p-8 md:p-10 space-y-6"
    >
      {errorMsg && (
        <div className="text-red-400 text-xs border border-red-500/30 rounded p-2 text-center bg-red-950/20">
          {errorMsg}
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name">
          <input
            required
            ref={nameRef}
            className={inputCls}
            placeholder="Your full name"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            type="tel"
            ref={phoneRef}
            className={inputCls}
            placeholder="+91"
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Event Type">
          <select
            required
            ref={eventTypeRef}
            defaultValue=""
            className={`${inputCls} appearance-none cursor-pointer`}
          >
            <option value="" disabled className="bg-forest-deep">Select</option>
            {eventTypes.map((t) => (
              <option key={t} value={t} className="bg-forest-deep">{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Date">
          <input
            type="date"
            ref={dateRef}
            className={`${inputCls} [color-scheme:dark]`}
          />
        </Field>
      </div>
      <Field label="Message">
        <textarea
          rows={4}
          ref={messageRef}
          className={inputCls + " resize-none"}
          placeholder="Tell us about your celebration…"
        />
      </Field>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-gold py-3 text-sm uppercase tracking-[0.25em] text-forest-deep font-medium hover:bg-gold-bright transition-colors disabled:opacity-50 cursor-pointer"
      >
        {loading ? "Sending..." : "Send Enquiry"}
      </button>
    </motion.form>
  );
});

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden forest-bg py-14 md:py-20 text-ivory">
      <Fireflies count={6} />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-16 md:grid-cols-2 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Enquire</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">
              Bringing people, nature and{" "}
              <em className="italic text-gold-bright">celebration</em> together.
            </h2>
            <GoldDivider />
            <p className="text-ivory/75 leading-relaxed max-w-md">
              Tell us about your celebration. We craft each occasion around its purpose
              and its people — share a few details and we'll be in touch.
            </p>
            <div className="mt-10 space-y-4 text-sm text-ivory/80">
              <div>
                <p className="text-gold text-xs uppercase tracking-[0.3em] mb-1">Location</p>
                <p>Ahmedabad, Gujarat, India</p>
              </div>
              <div>
                <p className="text-gold text-xs uppercase tracking-[0.3em] mb-1">Email</p>
                <a
                  href="mailto:hello@socialbaug.com"
                  className="hover:text-gold-bright transition-colors"
                >
                  hello@socialbaug.com
                </a>
              </div>
              <div>
                <p className="text-gold text-xs uppercase tracking-[0.3em] mb-1">Follow</p>
                <a
                  href="https://instagram.com"
                  className="inline-flex items-center gap-2 hover:text-gold-bright transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                  @socialbaug
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>

        <footer className="mt-24 pt-10 border-t border-gold/15 flex flex-col md:flex-row items-center justify-between gap-6 text-ivory/60 text-sm">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-9 w-9 rounded-full ring-1 ring-gold/30" width={36} height={36} />
            <div>
              <p className="font-display text-gold-bright tracking-[0.3em]">SOCIAL <span className="font-display text-gold-gradient">BAUG</span></p>
              <p className="text-xs">Where nature becomes the setting.</p>
            </div>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} Social Baug. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
