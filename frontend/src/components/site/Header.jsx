import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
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
          <Link to="/" data-testid="header-logo-link" className="flex items-center shrink-0">
            <img src={ASSETS.logoImg} alt="Actalink" className="h-8 sm:h-10 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => {
              const cls =
                "group relative text-[13px] font-semibold tracking-tight text-[#0c0c0c]/70 hover:text-[#0c0c0c] transition-colors";
              const tid = `nav-${item.label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-+$/, "")}`;
              const underline = (
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#5451df] transition-all duration-300 group-hover:w-full" />
              );
              return item.href.startsWith("/") ? (
                <Link key={item.label} to={item.href} data-testid={tid} className={cls}>
                  {item.label}
                  {underline}
                </Link>
              ) : (
                <a key={item.label} href={item.href} data-testid={tid} className={cls}>
                  {item.label}
                  {underline}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={LAUNCH_BEXO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-launch-bexo-btn"
              className="group hidden md:inline-flex items-center rounded-full border border-black/15 bg-white/70 px-5 py-3 text-[13px] font-bold text-[#0c0c0c] backdrop-blur transition-all duration-300 hover:border-[#0c0c0c] active:scale-95"
            >
              Launch Bexo
            </a>
            <a
              href={LAUNCH_APP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-launch-actapay-btn"
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0c0c0c] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:bg-[#5451df] active:scale-95"
            >
              Launch Actalink
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
