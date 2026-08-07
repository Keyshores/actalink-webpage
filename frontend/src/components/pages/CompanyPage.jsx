import { Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Shield, Building2 } from "lucide-react";

const OPTIONS = [
  { to: "/about-us", label: "About Us", desc: "Our mission and how Actalink is building the payment interface layer for programmable money.", icon: Building2 },
  { to: "/terms", label: "Terms", desc: "The legal terms that apply to Actalink websites, apps, APIs and services.", icon: FileText },
  { to: "/privacy", label: "Privacy", desc: "How we collect, use and protect personal information across the Actalink platform.", icon: Shield },
];

export default function CompanyPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main data-testid="company-page" className="pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16 border-b border-black/10 pb-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">/ Company</span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0c0c0c]">Company</h1>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-[#595959]">Learn about Actalink, and read our legal terms and privacy policy.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {OPTIONS.map((o, i) => (
            <motion.div key={o.to}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06 }}>
              <Link to={o.to} data-testid={`company-option-${o.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-8 hover-lift hover:border-[#5451df]/40">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5451df]/10 text-[#5451df]">
                  <o.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0c0c0c]">{o.label}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#595959] flex-1">{o.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#5451df]">
                  Open <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
