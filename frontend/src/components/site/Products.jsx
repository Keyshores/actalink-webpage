import { motion } from "framer-motion";
import { ArrowUpRight, Link2, ShoppingCart, ScanLine, FileText } from "lucide-react";
import { Reveal } from "./Motion";
import { MERCHANT_PRODUCTS } from "./data";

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-16 sm:mb-20">
          <Reveal className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
              / Products
            </span>
            <h2 className="mt-4 font-display font-semibold leading-[0.98] tracking-tight text-[#0c0c0c] text-[clamp(2rem,5vw,3.75rem)]">
              The Merchant Platform,
              <br />
              <span className="italic">in four chapters.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-[#595959]">
              Pre-built checkouts and shareable URLs for instant crypto
              collection. Ship one integration and grow into every payment flow
              your business needs.
            </p>
          </Reveal>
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

                  <h3 className="mt-5 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight leading-snug">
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
      </div>
    </section>
  );
}
