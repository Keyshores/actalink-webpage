import { motion } from "framer-motion";
import { ArrowUpRight, Link2, ShoppingCart, ScanLine, FileText, Code2, Check } from "lucide-react";
import { Reveal } from "./Motion";
import { MERCHANT_PRODUCTS, FINTECH_PRODUCT, DOCS_LINK, CALENDAR_LINK } from "./data";

const ICONS = [Link2, ShoppingCart, ScanLine, FileText];

const badgeTone = {
  live: "bg-[#0c8a3e]/10 text-[#0c8a3e] border-[#0c8a3e]/20",
  soon: "bg-black/5 text-[#595959] border-black/10",
  q4: "bg-[#ff5a36]/10 text-[#e04829] border-[#ff5a36]/20",
};

export default function Products() {
  return (
    <section
      id="products"
      data-testid="products-section"
      className="relative py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Reveal className="max-w-3xl mb-12 sm:mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
            / Products
          </span>
          <h2 className="mt-4 font-display font-bold leading-[1] tracking-tight text-[#0c0c0c] text-[clamp(2rem,5vw,3.75rem)]">
            Two platforms.
            <br />
            <span className="text-[#ff5a36]">One infrastructure.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#595959]">
            Actalink serves two segments.{" "}
            <strong className="font-bold text-[#0c0c0c]">Merchants</strong> get four
            ready-made ways to accept stablecoins.{" "}
            <strong className="font-bold text-[#0c0c0c]">Fintechs</strong> get our
            payment links as an embeddable API. Same rails, one integration.
          </p>
        </Reveal>

        {/* Segment: Merchants */}
        <div className="mb-6 flex items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-[#0c0c0c] px-3.5 py-1.5 text-xs font-bold text-white">
            For Merchants
          </span>
          <span className="text-sm font-medium text-[#595959]">4 ways to get paid</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/10">
          {MERCHANT_PRODUCTS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal
                key={p.index}
                delay={i * 0.08}
                y={0}
                data-testid={`product-card-${i + 1}`}
                className="group relative border-b border-r border-black/10 bg-[#f9f9f8] hover:bg-white transition-colors duration-500"
              >
                <div className="p-8 sm:p-11 h-full flex flex-col">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl sm:text-6xl leading-none text-black/10 group-hover:text-[#ff5a36]/25 transition-colors duration-500">
                      {p.index}
                    </span>
                    <span
                      data-testid={`product-status-${i + 1}`}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${badgeTone[p.tone]}`}
                    >
                      {p.tone === "live" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0c8a3e]" />
                      )}
                      {p.status}
                    </span>
                  </div>

                  <div className="mt-14 flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-black/10 text-[#0c0c0c] group-hover:bg-[#0c0c0c] group-hover:text-white transition-colors duration-500">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#595959] max-w-md flex-1">
                    {p.desc}
                  </p>

                  <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c0c0c] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 text-[#ff5a36]" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Segment: Fintechs */}
        <div className="mt-16 sm:mt-20 mb-6 flex items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-[#ff5a36] px-3.5 py-1.5 text-xs font-bold text-white">
            For Fintechs
          </span>
          <span className="text-sm font-medium text-[#595959]">1 embeddable solution</span>
        </div>

        <Reveal
          y={0}
          data-testid="fintech-product-card"
          className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#0c0c0c] text-white"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#ff5a36]/20 blur-3xl" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 sm:p-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70">
                <Code2 className="h-3.5 w-3.5" /> Payment Links API / SDK
              </span>
              <h3 className="mt-6 font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {FINTECH_PRODUCT.title}
              </h3>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/60">
                {FINTECH_PRODUCT.desc}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="fintech-product-contact-btn"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff5a36] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#e04829] active:scale-95"
                >
                  Contact for access <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={DOCS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="fintech-product-docs-btn"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white active:scale-95"
                >
                  Read the docs
                </a>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3">
              {[
                "Issue payment links inside your own app",
                "One-time & subscription billing",
                "Webhooks + auto-reconciliation",
                "Gasless, multi-chain settlement",
              ].map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#ff5a36]" />
                  <span className="text-sm text-white/85">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
