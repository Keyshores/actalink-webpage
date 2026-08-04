import { useNavigate, useLocation } from "react-router-dom";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { ASSETS } from "../site/data";
import { SIDEBAR_NAV, SIDEBAR_NAV_SECONDARY, SUPPORT_ITEM } from "./appData";

const NavBtn = ({ item, active }) => {
  const isActive = item.key === active;
  const Icon = item.icon;
  return (
    <button
      data-testid={`sidebar-${item.key}`}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
        isActive
          ? "bg-[#f0f0ee] text-[#0c0c0c]"
          : "text-[#595959] hover:bg-[#f0f0ee]/60 hover:text-[#0c0c0c]"
      }`}
    >
      <Icon className={`h-[18px] w-[18px] ${isActive ? "text-[#5451df]" : ""}`} />
      {item.label}
    </button>
  );
};

export default function DashboardLayout({ active = "merchant", children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isFintech = pathname.startsWith("/app/fintech");

  return (
    <div className="min-h-screen bg-white text-[#0c0c0c]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden lg:flex w-[248px] flex-col border-r border-black/10 bg-white px-4 py-6">
        <button onClick={() => navigate("/")} className="px-2" data-testid="dash-logo">
          <img src={ASSETS.logoImg} alt="Actalink" className="h-6 w-auto" />
        </button>

        <nav className="mt-9 space-y-1">
          {SIDEBAR_NAV.map((item) => (
            <NavBtn key={item.key} item={item} active={active} />
          ))}
        </nav>
        <div className="my-5 h-px bg-black/10" />
        <nav className="space-y-1">
          {SIDEBAR_NAV_SECONDARY.map((item) => (
            <NavBtn key={item.key} item={item} active={active} />
          ))}
        </nav>

        <div className="mt-auto space-y-3">
          <p className="px-2 font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">Workspace</p>
          <button className="flex w-full items-center justify-between rounded-xl border border-black/10 px-3 py-2.5 text-sm font-semibold hover:bg-[#f0f0ee]/60">
            <span className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0c0c0c] text-[11px] font-bold text-white">
                {isFintech ? "N" : "A"}
              </span>
              {isFintech ? "NovaBank" : "ACME Group"}
            </span>
            <ChevronsUpDown className="h-4 w-4 text-[#595959]" />
          </button>
          <NavBtn item={SUPPORT_ITEM} active={active} />
          <button
            onClick={() => navigate("/login")}
            data-testid="dash-logout"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#595959] hover:bg-[#f0f0ee]/60 hover:text-[#0c0c0c]"
          >
            <LogOut className="h-[18px] w-[18px]" /> Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-[248px]">
        {/* mobile topbar */}
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 lg:hidden">
          <img src={ASSETS.logoImg} alt="Actalink" className="h-5 w-auto" />
          <button onClick={() => navigate("/login")} className="text-sm font-semibold text-[#595959]">
            Log out
          </button>
        </div>
        <main className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
