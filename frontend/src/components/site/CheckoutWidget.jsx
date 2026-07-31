import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CreditCard,
  Bitcoin,
  Wallet,
  ChevronDown,
  Lock,
  Clock,
  Mail,
  Loader2,
} from "lucide-react";
import { WIDGET_STEPS, ASSETS } from "./data";

const DURATION = 6000;
const INDIGO = "#5451df";

/* ------------------------------- primitives ------------------------------ */

const Select = ({ value, muted }) => (
  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-3.5 py-2.5">
    <span className={`text-[12px] font-medium ${muted ? "text-[#9a9a9a]" : "text-[#0c0c0c]"}`}>
      {value}
    </span>
    <ChevronDown className="h-4 w-4 text-[#595959]" />
  </div>
);

const Method = ({ icon: Icon, label, sub, active }) => (
  <div
    className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 transition-colors ${
      active ? "border-[#0c0c0c] bg-white" : "border-black/10 bg-white/50"
    }`}
  >
    <span className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0c0c0c] text-white">
        <Icon className="h-4 w-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-[#0c0c0c]">{label}</span>
        <span className="block text-[9px] text-[#595959]">{sub}</span>
      </span>
    </span>
    <span
      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
        active ? "border-[#5451df]" : "border-black/20"
      }`}
    >
      {active && <span className="h-2 w-2 rounded-full bg-[#5451df]" />}
    </span>
  </div>
);

const ProcessRow = ({ label, state }) => (
  <div className="flex items-center justify-between py-2">
    <span className="flex items-center gap-2.5 text-[12px] text-[#0c0c0c]">
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full ${
          state === "done"
            ? "bg-[#5451df] text-white"
            : state === "active"
              ? "border-2 border-[#5451df] border-t-transparent animate-spin"
              : "border border-black/15"
        }`}
      >
        {state === "done" && <Check className="h-2.5 w-2.5" />}
      </span>
      {label}
    </span>
    <span
      className={`font-mono text-[9px] uppercase tracking-wider ${
        state === "done" ? "text-[#0c8a3e]" : state === "active" ? "text-[#5451df]" : "text-[#9a9a9a]"
      }`}
    >
      {state === "done" ? "Done" : state === "active" ? "In progress" : "Pending"}
    </span>
  </div>
);

/* ----------------------------- payment panel ----------------------------- */

function PayPanel({ active }) {
  const isCard = active === 1;

  if (active === 4) {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Total</p>
        <p className="font-display text-3xl font-extrabold leading-none text-[#0c0c0c]">
          US$799 <span className="text-[13px] font-medium text-[#595959]">Monthly</span>
        </p>
        <div className="mt-6 flex flex-col items-center">
          <Loader2 className="h-8 w-8 animate-spin" style={{ color: INDIGO }} />
          <p className="mt-3 text-[13px] font-bold text-[#0c0c0c]">Processing your payment…</p>
        </div>
        <div className="mt-5 rounded-2xl border border-black/10 p-3">
          <ProcessRow label="Checking token allowance" state="done" />
          <ProcessRow label="Approving token spend" state="active" />
          <ProcessRow label="Creating recurring payment" state="pending" />
          <ProcessRow label="Confirming payment status" state="pending" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
      {/* total */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Total</p>
          <p className="font-display text-3xl font-extrabold leading-none text-[#0c0c0c]">
            US${isCard ? "20,000" : "799"}{" "}
            <span className="text-[13px] font-medium text-[#595959]">
              {isCard ? "One-time" : "Monthly"}
            </span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5451df]/30 bg-[#5451df]/[0.08] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#5451df]">
          <Clock className="h-3 w-3" /> Pay in 57:33
        </span>
      </div>

      {/* method */}
      <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-[#595959]">
        Payment method *
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2.5">
        <Method icon={Bitcoin} label="Crypto" sub="Powered by Actalink" active={!isCard} />
        <Method icon={CreditCard} label="Card" sub="Powered by Stripe" active={isCard} />
      </div>

      {/* step-specific body */}
      <div className="mt-3">
        {isCard ? (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-black/10 bg-white px-3.5 py-2.5">
              <span className="block font-mono text-[8px] uppercase tracking-wider text-[#595959]">
                Card number
              </span>
              <span className="text-[13px] text-[#0c0c0c]">1234 1234 1234 1234</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-black/10 bg-white px-3.5 py-2.5">
                <span className="block font-mono text-[8px] uppercase tracking-wider text-[#595959]">
                  Expiry
                </span>
                <span className="text-[13px] text-[#9a9a9a]">MM / YY</span>
              </div>
              <div className="rounded-xl border border-black/10 bg-white px-3.5 py-2.5">
                <span className="block font-mono text-[8px] uppercase tracking-wider text-[#595959]">
                  CVC
                </span>
                <span className="text-[13px] text-[#9a9a9a]">CVC</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-black/10 p-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <Select value={active === 0 ? "Select chain" : "Ethereum"} muted={active === 0} />
              <Select value={active === 0 ? "USDT" : "USDT"} />
            </div>
            {active >= 2 && (
              <div className="mt-2.5 rounded-lg bg-[#f0f0ee] px-3 py-2 text-center font-mono text-[10px] text-[#595959]">
                US$799 → APPROX <span className="font-bold text-[#0c0c0c]">≈ 799.84 USDT</span>
              </div>
            )}
            {active === 2 && (
              <div className="mt-2.5 flex items-center justify-between rounded-xl border-2 border-[#5451df] bg-[#5451df]/[0.06] px-3.5 py-3">
                <span className="flex items-center gap-2 text-[12px] font-bold text-[#5451df]">
                  <Wallet className="h-4 w-4" /> Connect wallet
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#595959]">
                  MetaMask · WalletConnect
                </span>
              </div>
            )}
            {active === 3 && (
              <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#0c8a3e]/30 bg-[#0c8a3e]/[0.08] px-3.5 py-3">
                <span className="flex items-center gap-2 text-[12px] font-bold text-[#0c8a3e]">
                  <Wallet className="h-4 w-4" /> Wallet connected
                </span>
                <span className="font-mono text-[10px] text-[#0c8a3e]">0x26…31b4</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* contact */}
      {active === 3 && (
        <>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-[#595959]">
            Contact information *
          </p>
          <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-[#5451df]/40 bg-white px-3.5 py-2.5">
            <Mail className="h-4 w-4 text-[#595959]" />
            <span className="text-[13px] text-[#0c0c0c]">adam@keyshores.com</span>
          </div>
        </>
      )}

      {/* continue */}
      <div className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#5451df] py-3 text-[13px] font-bold text-white">
        {isCard ? "Pay US$20,000" : "Continue"}
      </div>
    </div>
  );
}

/* ------------------------------ merchant panel --------------------------- */

const MerchantPanel = () => (
  <div>
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0c0c0c] font-display text-lg font-bold text-white">
        A
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold text-[#0c0c0c]">ACME Group</span>
        <span className="block text-[11px] text-[#595959]">Consulting Service</span>
      </span>
    </div>

    <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-[#595959]">
      Choose a plan
    </p>
    <div className="mt-2 space-y-2.5">
      <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white px-4 py-3">
        <span className="flex items-center gap-2.5">
          <span className="h-4 w-4 rounded-full border border-black/20" />
          <span className="text-[13px] font-semibold text-[#0c0c0c]">Premium Legal Package</span>
        </span>
        <span className="font-mono text-[11px] text-[#595959]">20,000 USD</span>
      </div>
      <div className="flex items-center justify-between rounded-2xl border-2 border-[#5451df] bg-[#5451df]/[0.06] px-4 py-3">
        <span className="flex items-center gap-2.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5451df] text-white">
            <Check className="h-2.5 w-2.5" />
          </span>
          <span className="text-[13px] font-semibold text-[#0c0c0c]">Elite Legal Package</span>
        </span>
        <span className="font-mono text-[11px] text-[#0c0c0c]">799 USD / Monthly</span>
      </div>
    </div>

    <div className="mt-3 flex items-center justify-between rounded-2xl border border-black/10 bg-white px-4 py-3.5">
      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#595959]">
        Total due today <ChevronDown className="h-3 w-3" />
      </span>
      <span className="font-display text-lg font-bold text-[#0c0c0c]">799 USD</span>
    </div>
  </div>
);

/* ------------------------------- main widget ----------------------------- */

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
      className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-10 items-center"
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
                <span className="absolute bottom-0 left-4 right-4 h-0.5 overflow-hidden rounded-full bg-[#5451df]/30">
                  <motion.span
                    key={active}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DURATION / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="block h-full bg-[#5451df]"
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Screen frame */}
      <div className="order-1 lg:order-2 relative">
        <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[#5451df]/8 blur-3xl" />
        <div className="relative rounded-[1.6rem] border border-black/10 bg-white p-2 acta-shadow">
          {/* browser bar */}
          <div className="flex items-center gap-1.5 px-3 pb-2 pt-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#5451df]" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <span className="ml-3 truncate rounded-md bg-[#f0f0ee] px-3 py-1 font-mono text-[10px] text-[#595959]">
              checkout.acta.link
            </span>
          </div>

          {/* checkout screen */}
          <div className="rounded-[1.2rem] bg-[#f9f9f8] p-4 sm:p-5">
            {/* screen header: actalink logo + secure checkout */}
            <div className="flex items-center justify-between">
              <img src={ASSETS.logoImg} alt="Actalink" className="h-4 sm:h-5 w-auto" />
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#595959]">
                <Lock className="h-3 w-3" /> Secure checkout
              </span>
            </div>
            <div className="mt-3">
              <span className="inline-block rounded-full bg-white px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#0c0c0c] acta-shadow">
                Step {step.n} · {step.label}
              </span>
            </div>

            {/* two-column body */}
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-4 lg:gap-6 items-start">
              <MerchantPanel />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PayPanel active={active} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* centered footer: actalink · terms · service */}
            <div className="mt-5 flex items-center justify-center gap-2 border-t border-black/5 pt-4">
              <img src={ASSETS.logoImg} alt="Actalink" className="h-3 w-auto opacity-50" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#9a9a9a]">
                · Terms · Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
