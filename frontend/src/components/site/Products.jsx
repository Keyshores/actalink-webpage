import { ArrowUpRight, Link2, ShoppingCart, ScanLine, FileText, Code2, Check, Wallet, KeyRound } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Reveal } from "./Motion";
import {
  MERCHANT_PRODUCTS,
  FINTECH_PRODUCT,
  CONSUMER_PRODUCT,
  DOCS_LINK,
  CALENDAR_LINK,
  LAUNCH_BEXO_LINK,
  ASSETS,
} from "./data";

const ICONS = [Link2, ShoppingCart, ScanLine, FileText];

const TAB_META = [
  { value: "merchants", label: "For Merchants", note: "4 solutions" },
  { value: "fintechs", label: "For Fintechs", note: "1 solution" },
  { value: "consumers", label: "For Consumers", note: "Bexo wallet" },
];

const badgeTone = {
  live: "bg-[#0c8a3e]/10 text-[#0c8a3e] border-[#0c8a3e]/20",
  soon: "bg-black/5 text-[#595959] border-black/10",
  q4: "bg-[#5451df]/10 text-[#4640c4] border-[#5451df]/20",
};

export default function Products() {
  return (
    <section
      id="products"
      data-testid="products-section"
      className="relative py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Reveal className="max-w-3xl mb-10 sm:mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">
            / Products
          </span>
          <h2 className="mt-4 font-display font-bold leading-[1] tracking-tight text-[#0c0c0c] text-[clamp(2rem,5vw,3.75rem)]">
            One network.
            <br />
            <span className="text-[#5451df]">Every payment.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#595959]">
            Actalink serves three audiences — merchants, fintechs and consumers —
            on one stablecoin infrastructure. Pick your path below.
          </p>
        </Reveal>

        <Tabs defaultValue="merchants" className="w-full">
          <TabsList className="mb-10 flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
            {TAB_META.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                data-testid={`tab-${t.value}`}
                className="group rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-[#595959] transition-all data-[state=active]:border-[#0c0c0c] data-[state=active]:bg-[#0c0c0c] data-[state=active]:text-white data-[state=active]:shadow-none"
              >
                {t.label}
                <span className="ml-2 hidden sm:inline text-xs font-medium opacity-60">
                  {t.note}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* For Merchants */}
          <TabsContent value="merchants" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/10">
              {MERCHANT_PRODUCTS.map((p, i) => {
                const Icon = ICONS[i];
                return (
                  <Reveal
                    key={p.index}
                    delay={i * 0.06}
                    y={0}
                    data-testid={`product-card-${i + 1}`}
                    className="group relative border-b border-r border-black/10 bg-[#f9f9f8] hover:bg-white transition-colors duration-500"
                  >
                    <div className="p-8 sm:p-11 h-full flex flex-col">
                      <div className="flex items-start justify-between">
                        <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-black/10 group-hover:text-[#5451df]/25 transition-colors duration-500">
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
                        <ArrowUpRight className="h-4 w-4 text-[#5451df]" />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </TabsContent>

          {/* For Fintechs */}
          <TabsContent value="fintechs" className="mt-0">
            <Reveal
              y={0}
              data-testid="fintech-product-card"
              className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#0c0c0c] text-white"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#5451df]/20 blur-3xl" />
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
                      className="inline-flex items-center gap-2 rounded-full bg-[#5451df] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95"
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
                      <Check className="h-4 w-4 shrink-0 text-[#5451df]" />
                      <span className="text-sm text-white/85">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </TabsContent>

          {/* For Consumers */}
          <TabsContent value="consumers" className="mt-0">
            <Reveal
              y={0}
              data-testid="consumer-product-card"
              className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#0c0c0c] text-white"
            >
              <div className="pointer-events-none absolute -left-20 -bottom-24 h-80 w-80 rounded-full bg-[#5451df]/25 blur-3xl" />
              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 sm:p-12">
                <div>
                  <img
                    src={ASSETS.bexoLogo}
                    alt="Bexo"
                    className="h-7 w-auto"
                    style={{ filter: "invert(1)" }}
                  />
                  <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70">
                    Banking On-Chain
                  </span>
                  <h3 className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    {CONSUMER_PRODUCT.tagline}
                  </h3>
                  <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/60">
                    {CONSUMER_PRODUCT.desc}
                  </p>
                  <a
                    href={LAUNCH_BEXO_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="consumer-launch-bexo-btn"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5451df] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95"
                  >
                    Launch Bexo <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <div className="flex flex-col justify-center gap-3">
                  {CONSUMER_PRODUCT.features.map((f, i) => (
                    <div
                      key={f}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                    >
                      {i === 0 ? (
                        <KeyRound className="h-4 w-4 shrink-0 text-[#5451df]" />
                      ) : (
                        <Wallet className="h-4 w-4 shrink-0 text-[#5451df]" />
                      )}
                      <span className="text-sm text-white/85">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
