import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function Body({ text }) {
  const blocks = text.split("\n\n");
  return (
    <div className="space-y-4">
      {blocks.map((block, bi) => {
        const trimmed = block.trim();
        // Sub-heading: block that starts with "### "
        if (trimmed.startsWith("### ")) {
          const lines = trimmed.split("\n");
          const heading = lines[0].replace(/^###\s+/, "");
          const rest = lines.slice(1).join("\n").trim();
          return (
            <div key={bi} className="pt-2">
              <h3 className="font-display text-[15px] sm:text-base font-bold tracking-tight text-[#0c0c0c]">
                {heading}
              </h3>
              {rest && (
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[#595959]">
                  {rest}
                </p>
              )}
            </div>
          );
        }
        const lines = trimmed.split("\n");
        const isList = lines.length > 0 && lines.every((l) => l.trim().startsWith("- "));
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
        return <p key={bi} className="whitespace-pre-line text-[15px] leading-relaxed text-[#595959]">{block}</p>;
      })}
    </div>
  );
}

export default function LegalPage({ eyebrow, title, updated, intro, sections }) {
  const items = sections.map((s) => ({ id: slugify(s.heading), heading: s.heading }));
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [items]);

  return (
    <main data-testid="legal-page" className="pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
        {/* Sticky sidebar TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5451df]">{eyebrow}</span>
            <p className="mt-2 font-display text-lg font-bold text-[#0c0c0c]">{title}</p>
            <nav data-testid="legal-toc" className="mt-6 border-l border-black/10">
              {items.map((it) => (
                <a
                  key={it.id}
                  href={`#${it.id}`}
                  data-testid={`toc-${it.id}`}
                  className={`block -ml-px border-l-2 px-4 py-2 text-[13px] leading-snug transition-colors ${
                    active === it.id
                      ? "border-[#5451df] font-semibold text-[#0c0c0c]"
                      : "border-transparent text-[#595959] hover:text-[#0c0c0c]"
                  }`}
                >
                  {it.heading}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Article */}
        <article>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df] lg:hidden">{eyebrow}</span>
            <h1 className="mt-3 lg:mt-0 font-display text-4xl sm:text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0c0c0c]">{title}</h1>
            {updated && <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#9a9a9a]">{updated}</p>}
            {intro && <p className="mt-6 text-lg leading-relaxed text-[#595959]">{intro}</p>}
          </motion.div>

          {/* Mobile TOC */}
          <details className="mt-8 lg:hidden rounded-2xl border border-black/10 bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold text-[#0c0c0c]">Jump to section</summary>
            <div className="mt-3 space-y-1.5">
              {items.map((it) => (
                <a key={it.id} href={`#${it.id}`} className="block text-sm text-[#595959] hover:text-[#0c0c0c]">{it.heading}</a>
              ))}
            </div>
          </details>

          <div className="mt-10 space-y-10 border-t border-black/10 pt-10">
            {sections.map((s, i) => (
              <motion.section
                key={s.heading}
                id={slugify(s.heading)}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.05 }}
                className="scroll-mt-32"
              >
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c0c0c]">{s.heading}</h2>
                <div className="mt-3"><Body text={s.body} /></div>
              </motion.section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
