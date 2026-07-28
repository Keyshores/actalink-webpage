// Central content for the Actapay landing page
import checkoutImg from "@/assets/checkout-screenshot.webp";
import logoImg from "@/assets/actapay-logo.webp";

export const ASSETS = { checkoutImg, logoImg };

export const CALENDAR_LINK = "https://calendar.app.google/NvQrVE19iJybn93J8";
export const LAUNCH_APP_LINK = "#";

export const NAV = [
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "Networks & Developers", href: "#networks" },
];

export const MERCHANT_PRODUCTS = [
  {
    index: "01",
    title: "One-time & Subscription Payment Links",
    desc: "Create checkout links for one-time or recurring payments. Ideal for SaaS, services and ongoing billing with a simple, repeatable flow.",
    status: "Live",
    tone: "live",
  },
  {
    index: "02",
    title: "Commerce Checkouts",
    desc: "Run a multi-product cart checkout where users select items and the final amount updates dynamically. Built for online commerce.",
    status: "Coming soon",
    tone: "soon",
  },
  {
    index: "03",
    title: "On-Chain Point of Sale",
    desc: "Accept crypto payments via QR scan or card tap. A crypto-native checkout built for in-person and offline transactions.",
    status: "Coming Q4 2026",
    tone: "q4",
  },
  {
    index: "04",
    title: "Invoice Links",
    desc: "Generate and send a payment request for a specific one-time order. Simple, direct, order-based payments for merchant workflows.",
    status: "Coming Q4 2026",
    tone: "q4",
  },
];

export const PRICING = [
  { name: "Payment Links", fee: "0.2%", note: "Per successful payment" },
  { name: "Subscriptions", fee: "0.3%", note: "+ network gas fees" },
  { name: "Invoices", fee: "0.2%", note: "Per settled invoice" },
  { name: "Commerce Checkout", fee: "0.2%", note: "Per successful cart" },
  { name: "Crypto POS", fee: "0.2%", note: "Per in-person tap" },
];

export const PRICING_FREE = [
  { name: "Platform Access", value: "Free" },
  { name: "Integration & API keys", value: "Free" },
];

export const COMPARE_ROWS = [
  { feature: "Settlement speed", acta: "Realtime", card: "2–7 days", crypto: "Minutes" },
  { feature: "Wallet friction", acta: "Gasless, zero setup", card: "N/A", crypto: "Manual gas" },
  { feature: "Chargebacks", acta: "None", card: "Frequent", crypto: "None" },
  { feature: "Multi-chain stablecoins", acta: "6+ networks", card: "No", crypto: "Limited" },
  { feature: "Auto-reconciliation", acta: "Built-in", card: "Add-on", crypto: "Manual" },
  { feature: "Webhooks & API-first", acta: "Yes", card: "Partial", crypto: "Rare" },
  { feature: "Payout to bank (fiat)", acta: "Yes", card: "Yes", crypto: "No" },
];

export const NETWORKS = [
  { name: "Ethereum", type: "L1" },
  { name: "Base", type: "L2" },
  { name: "Polygon", type: "L2" },
  { name: "Arbitrum", type: "L2" },
  { name: "BNB Chain", type: "L1" },
  { name: "Optimism", type: "L2" },
];

export const DEV_FEATURES = [
  { title: "API-first design", desc: "Clean, predictable endpoints to integrate payment flows in hours." },
  { title: "Live webhooks", desc: "Track statuses in real time — no polling required." },
  { title: "Auto-reconcile", desc: "Cut manual matching of on-chain payments automatically." },
  { title: "Gasless UX", desc: "Automated, gasless payment experience for modern commerce." },
];

export const SOCIALS = [
  { label: "X", href: "https://x.com/actapay" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/actapay" },
  { label: "YouTube", href: "https://youtube.com/@actalink" },
];
