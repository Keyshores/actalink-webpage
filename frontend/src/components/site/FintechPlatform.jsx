import { motion } from "framer-motion";
import { ArrowUpRight, Webhook, Boxes, RefreshCw, Sparkles } from "lucide-react";
import { Reveal } from "./Motion";
import { DEV_FEATURES, CALENDAR_LINK, DOCS_LINK } from "./data";

const ICONS = { "API-first design": Boxes, "Live webhooks": Webhook, "Auto-reconcile": RefreshCw, "Gasless UX": Sparkles };

const CODE = `// Issue a payment link in one call
const link = await actalink.paylinks.create({
  amount: "49.00",
  currency: "USD",
  mode: "subscription",
  interval: "monthly",
  networks: ["base", "polygon", "arbitrum"]
});

// → https://checkout.acta.link/paylink_juMcS0Gf...`;

export default function Developers() {
  return (
    <section
      id="developers"
      data-testid="developers-section"
      className="grain relative bg-[#0c0c0c] text-white py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#ff5a36]/12 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
                / Developers
              </span>
              <h2 className="mt-4 font-display font-bold leading-[1] tracking-tight text-[clamp(2rem,5vw,3.75rem)]">
                Built for
                <br />
                <span className="text-[#ff5a36]">developers.</span>
              </h2>
              <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-white/60">
                An API-first payment stack with clean endpoints, live webhooks
                and gasless settlement. Integrate Actalink products in hours —
                everything you need is in the docs.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
              {DEV_FEATURES.map((f, i) => {
                const Icon = ICONS[f.title];
                return (
                  <Reveal
                    key={f.title}
                    delay={i * 0.07}
                    y={0}
                    className="bg-[#0c0c0c] p-6 hover:bg-white/[0.04] transition-colors duration-400"
                  >
                    <Icon className="h-5 w-5 text-[#ff5a36]" />
                    <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/50">{f.desc}</p>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={DOCS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="developers-docs-btn"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#ff5a36] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#e04829] active:scale-95"
                >
                  Read the docs
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="developers-contact-btn"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white active:scale-95"
                >
                  Talk to us
                </a>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-white/40">
                docs.acta.link · REST API, SDKs & webhooks
              </p>
            </Reveal>
          </div>

          {/* Code card */}
          <Reveal delay={0.1} className="relative">
            <div className="rounded-2xl border border-white/10 bg-[#111] overflow-hidden acta-shadow">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5a36]" />
                <span className="h-3 w-3 rounded-full bg-white/15" />
                <span className="h-3 w-3 rounded-full bg-white/15" />
                <span className="ml-3 font-mono text-xs text-white/40">actalink.js</span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-[12.5px] leading-relaxed text-white/80">
                <code>{CODE}</code>
              </pre>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-5 -right-3 rounded-xl border border-white/10 bg-white px-4 py-3 text-[#0c0c0c] acta-shadow"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Time to first link</p>
              <p className="text-lg font-bold">&lt; 2 hours</p>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
