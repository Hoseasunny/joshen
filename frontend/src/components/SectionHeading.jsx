import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl text-center"
    >
      {eyebrow ? (
        <p className={`text-sm font-semibold uppercase tracking-[0.35em] ${light ? 'text-skyBlue/90' : 'text-brandGreen'}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-3 text-3xl font-heading text-shadow-soft sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-brandBlue'}`}>
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base leading-7 sm:text-lg ${light ? 'text-white/80' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
