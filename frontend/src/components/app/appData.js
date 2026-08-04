import {
  Home,
  ClipboardList,
  DollarSign,
  Code2,
  Settings,
  LifeBuoy,
} from "lucide-react";

export const SIDEBAR_NAV = [
  { key: "home", label: "Home", icon: Home },
  { key: "merchant", label: "Merchant", icon: ClipboardList },
  { key: "payments", label: "Payments", icon: DollarSign },
];

export const SIDEBAR_NAV_SECONDARY = [
  { key: "developers", label: "Developers", icon: Code2 },
  { key: "settings", label: "Settings", icon: Settings },
];

export const SUPPORT_ITEM = { key: "support", label: "Support", icon: LifeBuoy };

export const DASHBOARD_TABS = ["Payment Links", "Products", "Invoices", "Checkouts"];

export const PAYMENT_LINKS = [
  { name: "Consulting Service", products: "Premium Legal Package, Elite Legal Package" },
  { name: "Tomorrow Land", products: "Pro" },
  { name: "ascsc", products: "Basic" },
  { name: "Test for Mia", products: "Basic, Pro Plan" },
  { name: "Testing BNB Chain", products: "Basic" },
  { name: "Halborn", products: "Basic" },
  { name: "Netflix", products: "Basic" },
  { name: "nbjb", products: "basic pl" },
  { name: "Revenue Engine", products: "Monthly Service for ICP" },
];
