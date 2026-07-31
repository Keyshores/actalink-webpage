import { useEffect } from "react";
import { motion } from "framer-motion";

// Renders a body string: paragraphs split by blank lines; lines starting
// with "- " become bullet lists.
function Body({ text }) {
  const blocks = text.split("\n\n");
  return (
    <div className="space-y-4">
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={bi} className="space-y-2">
              {lines.map((l, li) => (
                <li key={li} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#595959]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5451df]" />
                  {l.replace(/^-\s+/, "")}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className="whitespace-pre-line text-[15px] leading-relaxed text-[#595959]">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export default function LegalPage({ eyebrow, title, updated, intro, sections }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main data-testid="legal-page" className="pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">
            {eyebrow}
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0c0c0c]">
            {title}
          </h1>
          {updated && (
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#9a9a9a]">
              {updated}
            </p>
          )}
          {intro && (
            <p className="mt-6 text-lg leading-relaxed text-[#595959]">{intro}</p>
          )}
        </motion.div>

        <div className="mt-12 space-y-10 border-t border-black/10 pt-10">
          {sections.map((s, i) => (
            <motion.section
              key={s.heading}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.05 }}
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c0c0c]">
                {s.heading}
              </h2>
              <div className="mt-3">
                <Body text={s.body} />
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </main>
  );
}
