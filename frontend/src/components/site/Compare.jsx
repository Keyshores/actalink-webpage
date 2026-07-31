import { Check, X, Minus } from "lucide-react";
import { Reveal } from "./Motion";
import { COMPARE_ROWS } from "./data";

const cell = (val) => {
  if (val === "None" || val === "No") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[#595959]">
        <X className="h-3.5 w-3.5" /> {val}
      </span>
    );
  }
  return val;
};

export default function Compare() {
  return (
    <section id="compare" data-testid="compare-section" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-14 sm:mb-20">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff5a36]">
            / Compare
          </span>
          <h2 className="mt-4 font-display font-bold leading-[0.98] tracking-tight text-[clamp(2rem,5vw,3.75rem)]">
            Why teams switch <span className="text-[#ff5a36]">to Actalink.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#595959]">
            Stablecoin rails against legacy card processors and generic crypto
            checkouts — measured on what actually matters to merchants.
          </p>
        </Reveal>

        <Reveal y={0} className="overflow-x-auto rounded-2xl border border-black/10 bg-white acta-shadow">
          <table data-testid="compare-table" className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/10">
                <th className="p-5 sm:p-6 font-mono text-[11px] uppercase tracking-wider text-[#595959] font-medium">
                  Capability
                </th>
                <th className="p-5 sm:p-6 relative">
                  <span className="inline-flex flex-col">
                    <span className="text-lg font-display font-bold text-[#ff5a36]">Actalink</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Stablecoin rails</span>
                  </span>
                </th>
                <th className="p-5 sm:p-6">
                  <span className="inline-flex flex-col">
                    <span className="text-base font-semibold">Card gateways</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Legacy</span>
                  </span>
                </th>
                <th className="p-5 sm:p-6">
                  <span className="inline-flex flex-col">
                    <span className="text-base font-semibold">Crypto checkouts</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#595959]">Generic</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-black/5 last:border-0 ${i % 2 ? "bg-[#f9f9f8]" : "bg-white"}`}
                >
                  <td className="p-5 sm:p-6 text-sm font-medium text-[#0c0c0c]">{row.feature}</td>
                  <td className="p-5 sm:p-6 text-sm font-semibold text-[#0c0c0c]">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#ff5a36]" />
                      {row.acta}
                    </span>
                  </td>
                  <td className="p-5 sm:p-6 text-sm text-[#595959]">{cell(row.card)}</td>
                  <td className="p-5 sm:p-6 text-sm text-[#595959]">{cell(row.crypto)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-[#595959]">
          <Minus className="h-3 w-3" /> Comparison reflects typical industry offerings.
        </p>
      </div>
    </section>
  );
}
