import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV, ASSETS, LAUNCH_APP_LINK, LAUNCH_BEXO_LINK } from "./data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      data-testid="site-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`mx-auto max-w-[1400px] px-4 sm:px-6 transition-all duration-500 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full pl-5 pr-2.5 py-2.5 border transition-all duration-500 ${
            scrolled
              ? "bg-white/70 backdrop-blur-xl border-black/5 acta-shadow"
              : "bg-transparent border-transparent"
          }`}
        >
          <a href="#top" data-testid="header-logo-link" className="flex items-center shrink-0">
            <img src={ASSETS.logoImg} alt="Actalink" className="h-6 sm:h-7 w-auto" />
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-testid={`nav-${item.label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-+$/, "")}`}
                className="group relative text-[13px] font-semibold tracking-tight text-[#0c0c0c]/70 hover:text-[#0c0c0c] transition-colors"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#5451df] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={LAUNCH_BEXO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-launch-bexo-btn"
              title="Launch Bexo"
              className="group hidden md:flex items-center gap-2.5 rounded-2xl border border-black/15 bg-white/70 px-4 py-2 backdrop-blur transition-all duration-300 hover:border-[#0c0c0c] active:scale-95"
            >
              <img src={ASSETS.bexoLogo} alt="Bexo" className="h-3.5 w-auto" />
              <span className="flex flex-col items-start leading-none">
                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#595959]">Launch</span>
                <span className="text-[11px] font-bold text-[#0c0c0c]">Consumer</span>
              </span>
            </a>
            <a
              href={LAUNCH_APP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-launch-actapay-btn"
              title="Launch Actalink"
              className="group hidden sm:flex items-center gap-2.5 rounded-2xl bg-[#0c0c0c] px-4 py-2 transition-all duration-300 hover:bg-[#5451df] active:scale-95"
            >
              <img src={ASSETS.logoImg} alt="Actalink" className="h-3.5 w-auto" style={{ filter: "invert(1)" }} />
              <span className="flex flex-col items-start leading-none">
                <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/50">Launch</span>
                <span className="text-[11px] font-bold text-white">Merchants &amp; Fintech</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0c0c0c] text-white active:scale-95 transition"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              data-testid="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-2 rounded-3xl border border-black/5 bg-white/90 backdrop-blur-xl p-4 acta-shadow"
            >
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3.5 text-sm font-medium hover:bg-[#f0f0ee] transition"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LAUNCH_APP_LINK}
                onClick={() => setOpen(false)}
                data-testid="mobile-launch-actapay-btn"
                className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-[#0c0c0c] px-5 py-3.5 text-sm font-bold text-white"
              >
                Launch Actalink · Merchants &amp; Fintech <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={LAUNCH_BEXO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-launch-bexo-btn"
                className="mt-2 flex items-center justify-center gap-1.5 rounded-full border border-black/15 px-5 py-3.5 text-sm font-bold text-[#0c0c0c]"
              >
                Launch Bexo · Consumer
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
