import { motion } from "framer-motion";
import { Activity, Gauge, Globe } from "lucide-react";
import { Reveal, SectionHeader } from "./Motion";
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
        <SectionHeader title="Networks">
          <p className="text-sm sm:text-base leading-relaxed text-[#595959] sm:max-w-md">
            Accept and settle stablecoins across L1s and L2s with a single,
            predictable API. We handle the on-chain complexity so you don&apos;t
            have to.
          </p>
        </SectionHeader>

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
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white overflow-hidden transition-transform duration-400 group-hover:scale-110">
                <img src={n.logo} alt={n.name} className="h-7 w-7 object-contain" loading="lazy" />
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
              <s.icon className="h-8 w-8 text-[#5451df]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
