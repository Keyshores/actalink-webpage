import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, ShieldCheck, Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MaskedLines } from "./Motion";
import { ASSETS, LAUNCH_APP_LINK, NETWORKS, CALENDAR_LINK } from "./data";

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const ref = useRef(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, -2]);

  return (
    <section
      ref={ref}
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-36 sm:pt-44 lg:pt-52 pb-16 sm:pb-24"
    >
      {/* soft ambient blobs */}
      <div className="pointer-events-none absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full bg-[#ff5a36]/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#ff5a36]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* overline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0c0c0c]/70 backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5a36] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff5a36]" />
            </span>
            Stablecoin payment infrastructure
          </span>
        </motion.div>

        {/* headline */}
        <h1 className="font-display font-semibold leading-[0.92] tracking-tight text-[#0c0c0c] text-[clamp(2.6rem,8vw,6.4rem)]">
          <MaskedLines lines={["Accept stablecoins.", "Settle instantly."]} />
        </h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="lg:col-span-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#595959]"
          >
            One API to accept, settle and reconcile stablecoins across multiple
            blockchains. Gasless, zero wallet friction — built for businesses,
            AI agents, SMEs and freelancers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.62 }}
            className="lg:col-span-6 flex flex-wrap items-center gap-3 lg:justify-end"
          >
            <a
              href={LAUNCH_APP_LINK}
              data-testid="hero-launch-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-[#ff5a36] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#e04829] active:scale-95 acta-shadow"
            >
              Launch Actapay
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
              <DialogTrigger asChild>
                <button
                  data-testid="hero-watch-demo-btn"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white/70 px-7 py-4 text-sm font-semibold text-[#0c0c0c] backdrop-blur transition-all duration-300 hover:border-[#0c0c0c] active:scale-95"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0c0c0c] text-white transition-colors group-hover:bg-[#ff5a36]">
                    <Play className="h-3 w-3 fill-current" />
                  </span>
                  Watch Demo
                </button>
              </DialogTrigger>
              <DialogContent
                data-testid="demo-dialog"
                className="max-w-3xl border-black/10 bg-[#0c0c0c] p-0 overflow-hidden"
              >
                <DialogHeader className="px-6 pt-6">
                  <DialogTitle className="font-display text-2xl text-white">
                    Actapay in action
                  </DialogTitle>
                </DialogHeader>
                <div className="relative aspect-video m-6 mt-4 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,#1a1a1a,#0c0c0c)]">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#ff5a36] text-white">
                    <Play className="h-6 w-6 fill-current" />
                  </span>
                  <p className="mt-5 text-sm text-white/60">Product walkthrough</p>
                  <a
                    href={CALENDAR_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="demo-book-call-link"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0c0c0c] hover:bg-[#ff5a36] hover:text-white transition"
                  >
                    Book a live demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>

        {/* Floating product screenshot with parallax */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.75 }}
          className="relative mt-16 sm:mt-20"
        >
          <div className="pointer-events-none absolute inset-x-8 -top-6 bottom-0 rounded-[2rem] bg-[#ff5a36]/8 blur-3xl" />
          <motion.div
            style={{ y: imgY, scale: imgScale, rotate: imgRotate }}
            className="relative rounded-[1.6rem] border border-black/10 bg-white p-1.5 sm:p-2 acta-shadow"
          >
            <div className="absolute left-4 top-4 z-10 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5a36]" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            </div>
            <img
              src={ASSETS.checkoutImg}
              alt="Actapay checkout interface"
              className="w-full rounded-[1.2rem] object-cover"
              loading="eager"
            />
          </motion.div>

          {/* floating stat chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.15 }}
            className="absolute -left-2 sm:left-6 bottom-8 hidden sm:flex items-center gap-2.5 rounded-2xl border border-black/10 bg-white/90 px-4 py-3 backdrop-blur acta-shadow"
          >
            <Zap className="h-4 w-4 text-[#ff5a36]" />
            <div className="leading-tight">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">Settlement</p>
              <p className="text-sm font-bold">Realtime</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="absolute -right-2 sm:right-6 top-8 hidden sm:flex items-center gap-2.5 rounded-2xl border border-black/10 bg-white/90 px-4 py-3 backdrop-blur acta-shadow"
          >
            <ShieldCheck className="h-4 w-4 text-[#ff5a36]" />
            <div className="leading-tight">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">Uptime</p>
              <p className="text-sm font-bold">99.99%</p>
            </div>
          </motion.div>
        </motion.div>

        {/* trusted networks strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#595959]">
            Live across
          </span>
          {NETWORKS.map((n) => (
            <span key={n.name} className="text-sm font-semibold text-[#0c0c0c]/70">
              {n.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
