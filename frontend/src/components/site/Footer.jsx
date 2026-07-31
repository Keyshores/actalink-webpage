import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Motion";
import { ASSETS, NAV, SOCIALS, CALENDAR_LINK, LAUNCH_APP_LINK } from "./data";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="grain relative bg-[#0c0c0c] text-white overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-[#ff5a36]/12 blur-[130px]" />

      {/* CTA */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20 text-center">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
            / Start accepting stablecoins
          </span>
          <h2 className="mt-6 font-display font-extrabold leading-[0.95] tracking-tight text-[clamp(2.4rem,7vw,5.5rem)]">
            Grow your business
            <br />
            <span className="text-[#ff5a36]">&amp; your revenue.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-white/60">
            Join thousands of teams using Actalink to accept crypto payments at
            internet scale.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LAUNCH_APP_LINK}
              data-testid="footer-launch-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-[#ff5a36] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#e04829] active:scale-95"
            >
              Launch Actalink
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={CALENDAR_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-contact-btn"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-white active:scale-95"
            >
              Contact us
            </a>
          </div>
        </Reveal>
      </div>

      {/* Links */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 border-t border-white/10 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={ASSETS.logoImg} alt="Actalink" className="h-6 w-auto" style={{ filter: "invert(1)" }} />
          <p className="mt-4 max-w-xs text-sm text-white/50">
            Your crypto payment gateway for businesses, AI agents, SMEs and
            freelancers.
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-5">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`social-${s.label.toLowerCase()}`}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/70 hover:border-white hover:text-white transition"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="relative z-10 overflow-hidden border-t border-white/10">
        <p className="select-none text-center font-display font-bold tracking-tight text-outline-light leading-none py-6 text-[clamp(4rem,22vw,20rem)]">
          actalink
        </p>
      </div>

      <div className="relative z-10 border-t border-white/10 py-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-wider text-white/40">
          © 2026 Actalink. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
