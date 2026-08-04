import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MaskedLines } from "./Motion";
import CheckoutWidget from "./CheckoutWidget";
import { LAUNCH_APP_LINK, NETWORKS, CALENDAR_LINK, DEMO_VIDEO_ID, DEMO_VIDEO_URL } from "./data";

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-36 sm:pt-44 lg:pt-52 pb-16 sm:pb-24"
    >
      {/* soft ambient blobs */}
      <div className="pointer-events-none absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full bg-[#5451df]/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#5451df]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* headline */}
        <h1 className="font-display font-extrabold leading-[0.92] tracking-tight text-[#0c0c0c] text-[clamp(2.6rem,8vw,6.4rem)]">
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
              className="group inline-flex items-center gap-2 rounded-full bg-[#5451df] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4640c4] active:scale-95 acta-shadow"
            >
              Launch Actalink
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
              <DialogTrigger asChild>
                <button
                  data-testid="hero-watch-demo-btn"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white/70 px-7 py-4 text-sm font-semibold text-[#0c0c0c] backdrop-blur transition-all duration-300 hover:border-[#0c0c0c] active:scale-95"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0c0c0c] text-white transition-colors group-hover:bg-[#5451df]">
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
                    Actalink in action
                  </DialogTitle>
                </DialogHeader>
                <div className="relative m-6 mt-4 overflow-hidden rounded-xl border border-white/10 bg-black">
                  <a
                    href={DEMO_VIDEO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="demo-video-link"
                    className="group relative block aspect-video w-full overflow-hidden"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${DEMO_VIDEO_ID}/hqdefault.jpg`}
                      alt="Actalink product demo"
                      className="absolute inset-0 h-full w-full object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5451df] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </span>
                  </a>
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <p className="text-xs text-white/50">Actalink product walkthrough · YouTube</p>
                    <a
                      href={CALENDAR_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="demo-book-call-link"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0c0c0c] hover:bg-[#5451df] hover:text-white transition"
                    >
                      Book a live demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>

        {/* Live checkout flow widget */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.75 }}
          className="relative mt-16 sm:mt-20"
        >
          <CheckoutWidget />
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
