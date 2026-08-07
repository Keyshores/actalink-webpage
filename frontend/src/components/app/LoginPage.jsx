import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Mail, Check, X, CalendarClock } from "lucide-react";
import { CALENDAR_LINK, ASSETS } from "../site/data";

const ROLES = [
  { key: "merchant", label: "Merchant", note: "Instant access" },
  { key: "fintech", label: "Fintech / Enterprise", note: "Request access" },
];

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
  </svg>
);

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("merchant");
  const [step, setStep] = useState("choose"); // choose | email | otp
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const inputs = useRef([]);

  // resend countdown while on the OTP step
  useEffect(() => {
    if (step !== "otp") return undefined;
    setResendIn(30);
    setError("");
    setOtp(["", "", "", "", "", ""]);
    setTimeout(() => inputs.current[0]?.focus(), 50);
    const id = setInterval(() => {
      setResendIn((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [step]);

  const proceed = () => {
    if (role === "merchant") navigate("/app");
    else setPending(true);
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter all 6 digits.");
      return;
    }
    if (code === "000000") {
      setError("That code is invalid or has expired. Please try again.");
      return;
    }
    setError("");
    setSuccess(true);
    setTimeout(() => proceed(), 900);
  };

  const resend = () => {
    if (resendIn > 0) return;
    setResendIn(30);
    setError("");
    setOtp(["", "", "", "", "", ""]);
    inputs.current[0]?.focus();
  };

  const setDigit = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    if (error) setError("");
    const next = [...otp];
    next[i] = v;
    setOtp(next);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  const otpFilled = otp.every((d) => d !== "");

  return (
    <div className="grain relative min-h-screen w-full overflow-hidden bg-[#f9f9f8]">
      {/* diagonal indigo panel */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden md:block w-[58%] bg-[linear-gradient(135deg,#5451df,#4640c4)]"
        style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)" }}
      >
        <div className="absolute right-14 top-1/2 hidden -translate-y-1/2 max-w-xs text-right lg:block">
          <p className="font-display text-3xl font-extrabold leading-tight text-white">
            Accept stablecoins.
            <br />
            Settle instantly.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            One API to accept, settle and reconcile stablecoins — gasless, across
            every major chain.
          </p>
        </div>
        <span className="absolute -bottom-6 right-8 select-none font-display text-[13rem] font-extrabold leading-none text-white/10">
          a
        </span>
      </div>

      {/* soft ambient blob on the light side */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[380px] w-[380px] rounded-full bg-[#5451df]/8 blur-[120px]" />

      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center px-6 py-6 sm:px-10">
        <button onClick={() => navigate("/")} data-testid="login-logo" aria-label="Back to Actalink">
          <img src={ASSETS.logoImg} alt="Actalink" className="h-7 w-auto" />
        </button>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1200px] flex-col justify-center px-6 sm:px-10">
        <div className="w-full max-w-md">
          {/* role tabs */}
          <div className="mb-8 inline-flex rounded-full border border-black/10 bg-[#f0f0ee] p-1">
            {ROLES.map((r) => (
              <button
                key={r.key}
                data-testid={`login-role-${r.key}`}
                onClick={() => {
                  setRole(r.key);
                  setStep("choose");
                }}
                className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all ${
                  role === r.key ? "bg-white text-[#0c0c0c] acta-shadow" : "text-[#595959] hover:text-[#0c0c0c]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0c0c0c]">
            Start using Actalink
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#595959]">
            {role === "merchant"
              ? "Programmable payments and settlements enabling automated, composable finance flows."
              : "Embed Actalink into your product. Create an account and request access — our team will get you onboarded."}
          </p>

          {/* steps */}
          <div className="mt-9">
            <AnimatePresence mode="wait">
              {step === "choose" && (
                <motion.div
                  key="choose"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-wrap gap-3"
                >
                  <button
                    data-testid="login-email-btn"
                    onClick={() => setStep("email")}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#5451df] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95"
                  >
                    {role === "merchant" ? "Start with email" : "Create account with email"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    data-testid="login-google-btn"
                    onClick={proceed}
                    className="inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white px-7 py-3.5 text-sm font-bold text-[#0c0c0c] transition hover:border-[#0c0c0c] active:scale-95"
                  >
                    Start with <GoogleG />
                  </button>
                </motion.div>
              )}

              {step === "email" && (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-sm"
                >
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#595959]">
                    Email address
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-black/15 bg-white px-3.5 py-3 focus-within:border-[#5451df]">
                    <Mail className="h-4 w-4 text-[#595959]" />
                    <input
                      data-testid="login-email-input"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-transparent text-sm text-[#0c0c0c] outline-none placeholder:text-[#9a9a9a]"
                    />
                  </div>
                  <button
                    data-testid="login-email-continue"
                    disabled={!email.includes("@")}
                    onClick={() => setStep("otp")}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5451df] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95 disabled:opacity-40"
                  >
                    Send code <ArrowRight className="h-4 w-4" />
                  </button>
                  <button onClick={() => setStep("choose")} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#595959] hover:text-[#0c0c0c]">
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                </motion.div>
              )}

              {step === "otp" && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-sm"
                >
                  <p className="text-sm text-[#595959]">
                    Enter the 6-digit code sent to <span className="font-semibold text-[#0c0c0c]">{email}</span>
                  </p>
                  <div className="mt-4 flex gap-2">
                    {otp.map((d, i) => (
                      <input
                        key={i}
                        ref={(el) => (inputs.current[i] = el)}
                        data-testid={`login-otp-${i}`}
                        inputMode="numeric"
                        maxLength={1}
                        value={d}
                        onChange={(e) => setDigit(i, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !otp[i] && i > 0) inputs.current[i - 1]?.focus();
                        }}
                        className={`h-12 w-11 rounded-xl border bg-white text-center text-lg font-bold text-[#0c0c0c] outline-none transition-colors focus:border-[#5451df] ${
                          error ? "border-red-400 bg-red-50" : "border-black/15"
                        }`}
                      />
                    ))}
                  </div>
                  {error ? (
                    <p data-testid="login-otp-error" className="mt-2.5 text-xs font-semibold text-red-500">
                      {error}
                    </p>
                  ) : (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">
                      Demo · enter any 6 digits (try 000000 for an error)
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#595959]">
                    <span>Didn&apos;t get a code?</span>
                    <button
                      data-testid="login-otp-resend"
                      onClick={resend}
                      disabled={resendIn > 0}
                      className={`font-semibold ${
                        resendIn > 0 ? "cursor-not-allowed text-[#9a9a9a]" : "text-[#5451df] hover:text-[#4640c4]"
                      }`}
                    >
                      {resendIn > 0
                        ? `Resend in 0:${String(resendIn).padStart(2, "0")}`
                        : "Resend code"}
                    </button>
                  </div>
                  <button
                    data-testid="login-otp-verify"
                    disabled={!otpFilled}
                    onClick={handleVerify}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5451df] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95 disabled:opacity-40"
                  >
                    {role === "merchant" ? "Verify & continue" : "Request account access"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button onClick={() => setStep("email")} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#595959] hover:text-[#0c0c0c]">
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {role === "fintech" && (
              <button
                onClick={() => navigate("/app/fintech")}
                data-testid="login-approved-demo"
                className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5451df] hover:text-[#4640c4]"
              >
                Demo: enter an approved Fintech dashboard <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* success toast — briefly shown after OTP verify before dashboard */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            data-testid="otp-success-toast"
            className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-black/10 bg-white px-5 py-3 acta-shadow"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0c8a3e]/12 text-[#0c8a3e]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm font-bold text-[#0c0c0c]">
                Verified — taking you to your dashboard…
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* pending modal */}
      <AnimatePresence>
        {pending && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() => setPending(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-testid="fintech-pending-modal"
              className="relative w-full max-w-md rounded-3xl bg-white p-8 acta-shadow"
            >
              <button onClick={() => setPending(false)} className="absolute right-5 top-5 text-[#595959] hover:text-[#0c0c0c]">
                <X className="h-5 w-5" />
              </button>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5451df]/10 text-[#5451df]">
                <Check className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0c0c0c]">
                Account request submitted
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#595959]">
                Thanks! Our team will review your request and get in touch. You
                can schedule a call now, or write to us at{" "}
                <a href="mailto:hello@acta.link" className="font-semibold text-[#5451df]">hello@acta.link</a>.
              </p>
              <a
                href={CALENDAR_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="fintech-pending-schedule"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5451df] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#4640c4] active:scale-95"
              >
                <CalendarClock className="h-4 w-4" /> Schedule a call
              </a>
              <a
                href="mailto:hello@acta.link"
                className="mt-2.5 inline-flex w-full items-center justify-center rounded-xl border border-black/15 px-6 py-3.5 text-sm font-bold text-[#0c0c0c] transition hover:border-[#0c0c0c]"
              >
                Write to hello@acta.link
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
