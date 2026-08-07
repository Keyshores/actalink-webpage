import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Copy, MoreVertical, ChevronDown, Link2 } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { DASHBOARD_TABS, PAYMENT_LINKS } from "./appData";

function SkeletonRow({ i }) {
  return (
    <tr data-testid={`pl-skeleton-${i}`} className="border-b border-black/5 last:border-0">
      <td className="px-6 py-4">
        <div className="h-3.5 w-40 animate-pulse rounded-md bg-[#eeeeec]" />
      </td>
      <td className="px-6 py-4">
        <div className="h-3.5 w-16 animate-pulse rounded-md bg-[#eeeeec]" />
      </td>
      <td className="px-6 py-4">
        <div className="h-3.5 w-28 animate-pulse rounded-md bg-[#eeeeec]" />
      </td>
      <td className="px-6 py-4">
        <div className="ml-auto h-7 w-16 animate-pulse rounded-md bg-[#eeeeec]" />
      </td>
    </tr>
  );
}

export default function MerchantDashboard({ role = "Merchant" }) {
  const [tab, setTab] = useState("Payment Links");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);

  // Mocked data fetch (skeleton → data)
  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => {
      setRows(PAYMENT_LINKS);
      setLoading(false);
    }, 900);
    return () => clearTimeout(id);
  }, [tab]);

  const filtered = rows.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.products.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <DashboardLayout active="merchant">
      {/* title */}
      <h1 data-testid="dashboard-title" className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
        {role}
      </h1>

      {/* tabs + actions */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-black/10 pb-0">
        <div className="flex gap-6 overflow-x-auto">
          {DASHBOARD_TABS.map((t) => {
            const disabled = t === "Invoices" || t === "Checkouts";
            const isActive = t === tab;
            return (
              <button
                key={t}
                data-testid={`dash-tab-${t.toLowerCase().replace(/\s+/g, "-")}`}
                disabled={disabled}
                onClick={() => !disabled && setTab(t)}
                className={`relative shrink-0 pb-3 text-sm font-bold transition-colors ${
                  isActive
                    ? "text-[#5451df]"
                    : disabled
                      ? "text-[#c4c4c2] cursor-not-allowed"
                      : "text-[#595959] hover:text-[#0c0c0c]"
                }`}
              >
                {t}
                {isActive && (
                  <motion.span layoutId="dash-tab-underline" className="absolute -bottom-px left-0 right-0 h-0.5 rounded-full bg-[#5451df]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 pb-3 lg:pb-0">
          <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 w-full sm:w-56">
            <Search className="h-4 w-4 text-[#9a9a9a]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-testid="dash-search"
              placeholder="Search..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#9a9a9a]"
            />
          </div>
          <button className="flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3.5 py-2 text-sm font-semibold text-[#595959]">
            Active <ChevronDown className="h-4 w-4" />
          </button>
          <button
            data-testid="dash-create-new"
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0c0c0c] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5451df] active:scale-95"
          >
            Create new <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10">
        <table data-testid="payment-links-table" className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/10 bg-[#f9f9f8]">
              {["Name", "Status", "Products", ""].map((h, i) => (
                <th key={i} className={`px-6 py-4 font-mono text-[10px] uppercase tracking-wider text-[#595959] ${i === 3 ? "text-right" : ""}`}>
                  {i === 3 ? "Actions" : h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              [0, 1, 2, 3, 4].map((i) => <SkeletonRow key={i} i={i} />)}

            {!loading &&
              filtered.map((row, i) => (
                <motion.tr
                  key={row.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  data-testid={`pl-row-${i + 1}`}
                  className="border-b border-black/5 last:border-0 hover:bg-[#f9f9f8]"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-[#0c0c0c]">{row.name}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 text-sm text-[#0c0c0c]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0c8a3e]" /> Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#595959]">{row.products}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-[#595959] hover:bg-[#f0f0ee]">
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-[#595959] hover:bg-[#f0f0ee]">
                        <MoreVertical className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
          </tbody>
        </table>

        {/* empty state */}
        {!loading && filtered.length === 0 && (
          <div
            data-testid="pl-empty-state"
            className="flex flex-col items-center justify-center gap-3 border-t border-black/10 px-6 py-16 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5451df]/8 text-[#5451df]">
              <Link2 className="h-6 w-6" />
            </span>
            <h3 className="font-display text-lg font-bold tracking-tight text-[#0c0c0c]">
              {query ? "No payment links match your search" : "No payment links yet"}
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-[#595959]">
              {query
                ? "Try a different name or product keyword."
                : "Create your first payment link to start accepting stablecoin payments in seconds."}
            </p>
            {!query && (
              <button
                data-testid="pl-empty-create"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#0c0c0c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#5451df] active:scale-95"
              >
                Create payment link <Plus className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* footer */}
        {!loading && filtered.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-xs text-[#9a9a9a]">
              Showing {filtered.length} payment link{filtered.length === 1 ? "" : "s"}
            </span>
            <button className="flex items-center gap-2 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-semibold text-[#595959] hover:bg-[#f0f0ee]">
              Load more
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
