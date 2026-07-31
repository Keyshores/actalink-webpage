import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./Motion";
import { PRICING, PRICING_FREE, CALENDAR_LINK, LAUNCH_APP_LINK } from "./data";

export default function Pricing() {
  return (
    <section id="pricing" data-testid="pricing-section" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14 sm:mb-20">
          <Reveal className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">
              / Pricing
            </span>
            <h2 className="mt-4 font-display font-bold leading-[0.98] tracking-tight text-[clamp(2rem,5vw,3.75rem)]">
              Simple, usage-based
              <br />
              <span className="text-[#5451df]">pricing.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-[#595959]">
              No monthly platform fees. No setup cost. You only pay a small
              percentage on successful payments.
            </p>
          </Reveal>
        </div>

        {/* Bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Free access big cell */}
          <Reveal y={0} className="md:col-span-1 md:row-span-2 rounded-3xl bg-[#0c0c0c] text-white p-8 sm:p-10 flex flex-col justify-between hover-lift">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5451df]">
                Get started
              </span>
              <p className="mt-6 font-display text-6xl font-semibold leading-none">Free</p>
              <p className="mt-3 text-sm text-white/60">to access & integrate</p>

              <ul className="mt-8 space-y-3">
                {PRICING_FREE.map((f) => (
                  <li key={f.name} className="flex items-center gap-2.5 text-sm">
                    <Check className="h-4 w-4 text-[#5451df] shrink-0" />
                    <span className="text-white/80">{f.name}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-sm">
                  <Check className="h-4 w-4 text-[#5451df] shrink-0" />
                  <span className="text-white/80">Webhooks & API keys</span>
                </li>
              </ul>
            </div>
            <a
              href={LAUNCH_APP_LINK}
              data-testid="pricing-launch-btn"
              className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0c0c0c] transition-all duration-300 hover:bg-[#5451df] hover:text-white active:scale-95"
            >
              Launch App
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>

          {/* Fee cells */}
          {PRICING.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.05}
              y={0}
              data-testid={`pricing-tier-${i + 1}`}
              className="rounded-3xl border border-black/10 bg-white p-7 sm:p-8 hover-lift hover:border-[#5451df]/40"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight">{p.name}</h3>
                <span className="font-display text-3xl font-bold text-[#0c0c0c]">{p.fee}</span>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                {p.note}
              </p>
            </Reveal>
          ))}

          {/* Contact cell */}
          <Reveal y={0} className="md:col-span-2 rounded-3xl border border-[#5451df]/30 bg-[#5451df]/[0.06] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover-lift">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4640c4]">
                Fintech Platform / SDK
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                Embed Paylinks in your app
              </h3>
              <p className="mt-2 text-sm text-[#595959] max-w-md">
                Onboarding fee + monthly subscription. Custom pricing based on
                volume — let&apos;s talk.
              </p>
            </div>
            <a
              href={CALENDAR_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="pricing-contact-btn"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0c0c0c] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#5451df] active:scale-95"
            >
              Contact us
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
