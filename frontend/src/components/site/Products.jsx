import { ArrowRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Reveal } from "./Motion";
import {
  MERCHANT_PRODUCTS,
  FINTECH_PRODUCT,
  CONSUMER_PRODUCT,
  DOCS_LINK,
  CALENDAR_LINK,
  LAUNCH_BEXO_LINK,
  LAUNCH_APP_LINK,
  ASSETS,
} from "./data";

const TABS = [
  { value: "merchants", label: "Merchants" },
  { value: "fintech", label: "Fintech" },
  { value: "consumers", label: "Consumers" },
];

const GiantLabel = ({ top, bottom, align = "left" }) => (
  <div className={`select-none ${align === "right" ? "lg:text-right" : ""}`}>
    <span className="block font-display font-extrabold leading-[0.9] tracking-tight text-[#0c0c0c] text-[clamp(2.75rem,6.5vw,5.5rem)]">
      {top}
    </span>
    <span className="block font-display font-extrabold leading-[0.9] tracking-tight text-[#5451df] text-[clamp(2.75rem,6.5vw,5.5rem)]">
      {bottom}
    </span>
  </div>
);

const TextLink = ({ href, children, primary, ...rest }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    {...rest}
    className={`group inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${
      primary ? "text-[#5451df] hover:text-[#4640c4]" : "text-[#0c0c0c] hover:text-[#5451df]"
    }`}
  >
    {children}
    {primary && (
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    )}
  </a>
);

export default function Products() {
  return (
    <section id="products" data-testid="products-section" className="relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Tabs defaultValue="merchants" className="w-full">
          {/* Header row: title + tab nav */}
          <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8 border-b border-black/10 pb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c0c0c]">
              Products
            </h2>
            <TabsList className="flex h-auto items-baseline gap-5 bg-transparent p-0">
              <span className="text-sm font-medium text-[#595959]">For</span>
              {TABS.map((t) => (
                <TabsTrigger
                  key={t.value}
                  value={t.value}
                  data-testid={`tab-${t.value === "fintech" ? "fintechs" : t.value}`}
                  className="relative rounded-none border-0 bg-transparent p-0 text-lg sm:text-xl font-bold text-[#595959]/60 shadow-none transition-colors hover:text-[#0c0c0c] data-[state=active]:bg-transparent data-[state=active]:text-[#5451df] data-[state=active]:shadow-none"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* ---------------- Merchants ---------------- */}
          <TabsContent value="merchants" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16">
              <div>
                {MERCHANT_PRODUCTS.map((p) => (
                  <Reveal
                    key={p.index}
                    y={0}
                    data-testid={`product-card-${Number(p.index)}`}
                    className="group border-t border-black/10 py-6 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-4">
                        <span className="pt-1 font-mono text-sm font-bold text-[#5451df]">
                          {p.index}
                        </span>
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c0c0c] transition-colors duration-300 group-hover:text-[#5451df]">
                            {p.title}
                          </h3>
                          <p className="mt-2 max-w-md text-sm sm:text-[0.95rem] leading-relaxed text-[#595959]">
                            {p.desc}
                          </p>
                        </div>
                      </div>
                      <span
                        data-testid={`product-status-${Number(p.index)}`}
                        className={`shrink-0 text-sm font-bold ${
                          p.tone === "live" ? "text-[#0c8a3e]" : "text-[#5451df]"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
                <GiantLabel top="For" bottom="Merchants" align="right" />
                <p className="mt-6 lg:text-right text-base leading-relaxed text-[#595959]">
                  Four ready-made ways to accept stablecoins — from a single link
                  to in-person point of sale.
                </p>
                <div className="mt-6 lg:flex lg:justify-end">
                  <TextLink href={LAUNCH_APP_LINK} primary>
                    Launch Actalink
                  </TextLink>
                </div>
              </Reveal>
            </div>
          </TabsContent>

          {/* ---------------- Fintech ---------------- */}
          <TabsContent value="fintech" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16">
              <Reveal className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start">
                <GiantLabel top="For" bottom="Fintech" />
              </Reveal>
              <Reveal delay={0.1} data-testid="fintech-product-card" className="order-1 lg:order-2">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0c0c0c]">
                    {FINTECH_PRODUCT.title}
                  </h3>
                  <span className="shrink-0 text-sm font-bold text-[#0c8a3e]">Live</span>
                </div>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#595959]">
                  {FINTECH_PRODUCT.desc}
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-xl">
                  {[
                    "Issue payment links inside your own app",
                    "Webhooks + auto-reconciliation",
                    "One-time & subscription billing",
                    "Gasless, multi-chain settlement",
                  ].map((f) => (
                    <span key={f} className="flex items-center gap-2.5 text-sm text-[#0c0c0c]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5451df]" />
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <TextLink href={CALENDAR_LINK}>Contact for Access</TextLink>
                  <TextLink href={DOCS_LINK} data-testid="fintech-product-docs-btn">
                    Read the Docs
                  </TextLink>
                  <TextLink href={LAUNCH_APP_LINK} primary>
                    Sign Up Now
                  </TextLink>
                </div>
              </Reveal>
            </div>
          </TabsContent>

          {/* ---------------- Consumers ---------------- */}
          <TabsContent value="consumers" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16">
              <Reveal data-testid="consumer-product-card">
                <img
                  src={ASSETS.bexoLogo}
                  alt="Bexo"
                  className="h-8 w-auto"
                />
                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0c0c0c]">
                  {CONSUMER_PRODUCT.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#595959]">
                  {CONSUMER_PRODUCT.desc}
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-xl">
                  {CONSUMER_PRODUCT.features.map((f) => (
                    <span key={f} className="flex items-center gap-2.5 text-sm text-[#0c0c0c]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5451df]" />
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <TextLink href={DOCS_LINK}>Learn More</TextLink>
                  <TextLink href={LAUNCH_BEXO_LINK} primary data-testid="consumer-launch-bexo-btn">
                    Launch Bexo
                  </TextLink>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
                <GiantLabel top="For" bottom="Consumers" align="right" />
                <p className="mt-6 lg:text-right text-base leading-relaxed text-[#595959]">
                  The global stablecoin wallet for everyone — self-custodial,
                  borderless and always in your control.
                </p>
              </Reveal>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
