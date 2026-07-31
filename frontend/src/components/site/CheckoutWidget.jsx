import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { WIDGET_STEPS } from "./data";

const DURATION = 10000;

export default function CheckoutWidget() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((v) => (v + 1) % WIDGET_STEPS.length);
    }, DURATION);
    return () => clearInterval(id);
  }, []);

  const step = WIDGET_STEPS[active];

  return (
    <div
      data-testid="checkout-widget"
      className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 lg:gap-10 items-center"
    >
      {/* Step list */}
      <div className="order-2 lg:order-1 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-1">
        {WIDGET_STEPS.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <button
              key={s.n}
              data-testid={`widget-step-${i + 1}`}
              onClick={() => setActive(i)}
              className={`group relative flex shrink-0 items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                isActive
                  ? "border-[#5451df]/40 bg-white acta-shadow"
                  : "border-black/5 bg-white/50 hover:bg-white"
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#5451df] text-white"
                    : isDone
                      ? "bg-[#0c0c0c] text-white"
                      : "bg-[#f0f0ee] text-[#595959]"
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : s.n}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold tracking-tight text-[#0c0c0c]">
                  {s.label}
                </span>
                <span className="hidden lg:block truncate text-xs text-[#595959]">
                  {s.caption}
                </span>
              </span>
              {isActive && (
                <motion.span
                  layoutId="widget-progress"
                  className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#5451df]/30 overflow-hidden"
                >
                  <motion.span
                    key={active}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DURATION / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="block h-full bg-[#5451df]"
                  />
                </motion.span>
              )}
            </button>
          );
        })}
      </div>

      {/* Screen frame */}
      <div className="order-1 lg:order-2 relative">
        <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[#5451df]/8 blur-3xl" />
        <div className="relative rounded-[1.4rem] border border-black/10 bg-white p-2 acta-shadow">
          {/* browser bar */}
          <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#5451df]" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <span className="ml-3 truncate rounded-md bg-[#f0f0ee] px-3 py-1 font-mono text-[10px] text-[#595959]">
              checkout.acta.link
            </span>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden rounded-[1rem] bg-[#f9f9f8]">
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={step.img}
                alt={step.label}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#0c0c0c] backdrop-blur acta-shadow">
              Step {step.n} · {step.label}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
