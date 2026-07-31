import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

// Fade + rise on scroll into view
export const Reveal = ({ children, delay = 0, y = 28, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

// Section header with a bold title + full-width divider (matches Products style)
export const SectionHeader = ({ title, children, dark }) => (
  <Reveal
    className={`mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 border-b pb-6 ${
      dark ? "border-white/10" : "border-black/10"
    }`}
  >
    <h2
      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${
        dark ? "text-white" : "text-[#0c0c0c]"
      }`}
    >
      {title}
    </h2>
    {children}
  </Reveal>
);
// `lines` is an array of strings. Each line is clipped and slides up.
export const MaskedLines = ({ lines, className = "", lineClassName = "", startDelay = 0.15 }) => (
  <span className={className} aria-label={lines.join(" ")}>
    {lines.map((line, i) => (
      <span
        key={i}
        className="block overflow-hidden"
        style={{ paddingBottom: "0.06em" }}
        aria-hidden="true"
      >
        <motion.span
          className={`block ${lineClassName}`}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease: EASE, delay: startDelay + i * 0.12 }}
        >
          {line}
        </motion.span>
      </span>
    ))}
  </span>
);
