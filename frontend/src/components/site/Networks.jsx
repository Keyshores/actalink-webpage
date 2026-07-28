import { motion } from "framer-motion";
import { Activity, Gauge, Globe } from "lucide-react";
import { Reveal } from "./Motion";
import { NETWORKS } from "./data";

const STATS = [
  { icon: Activity, label: "Settlement", value: "Realtime" },
  { icon: Gauge, label: "Uptime", value: "99.99%" },
  { icon: Globe, label: "Networks", value: "6+" },
];

export default function Networks() {
  return (
    <section id="networks" data-testid="networks-section" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14 sm:mb-20">
          <Reveal className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
              / Networks &amp; Developers
            </span>
            <h2 className="mt-4 font-display font-semibold leading-[0.98] tracking-tight text-[clamp(2rem,5vw,3.75rem)]">
              One integration.
              <br />
              <span className="italic">Every major chain.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-[#595959]">
              Accept and settle stablecoins across L1s and L2s with a single,
              predictable API. We handle the on-chain complexity so you don&apos;t
              have to.
            </p>
          </Reveal>
        </div>

        {/* Networks grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-black/10 border border-black/10 rounded-2xl overflow-hidden">
          {NETWORKS.map((n, i) => (
            <Reveal
              key={n.name}
              delay={i * 0.05}
              y={0}
              data-testid={`network-${n.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="group bg-[#f9f9f8] hover:bg-white transition-colors duration-400 p-6 sm:p-8 flex flex-col items-start gap-4"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white font-display text-lg font-bold group-hover:bg-[#0c0c0c] group-hover:text-white transition-colors duration-400">
                {n.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold tracking-tight">{n.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">{n.type}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats + developer strip */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              y={0}
              className="rounded-3xl border border-black/10 bg-white p-8 hover-lift flex items-center justify-between"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">{s.label}</p>
                <p className="mt-2 font-display text-4xl font-semibold">{s.value}</p>
              </div>
              <s.icon className="h-8 w-8 text-[#ff5a36]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
