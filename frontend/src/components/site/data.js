// Central content for the Actalink landing page
import checkoutImg from "@/assets/checkout-screenshot.webp";
import logoImg from "@/assets/actalink-logo.png";
import bexoLogo from "@/assets/bexo-logo.png";
import chEthereum from "@/assets/chains/ethereum.png";
import chBase from "@/assets/chains/base.png";
import chPolygon from "@/assets/chains/polygon.png";
import chArbitrum from "@/assets/chains/arbitrum.png";
import chBinance from "@/assets/chains/binance.png";
import chOptimism from "@/assets/chains/optimism.png";
import step1 from "@/assets/step1-choose-plan.webp";
import step2 from "@/assets/step2-card.webp";
import step3 from "@/assets/step3-connect-wallet.webp";
import step4 from "@/assets/step4-wallet-email.webp";
import step5 from "@/assets/step5-processing.webp";

export const ASSETS = { checkoutImg, logoImg, bexoLogo };

export const WIDGET_STEPS = [
  {
    n: "01",
    label: "Choose a plan",
    caption: "One-time or monthly subscription — pay with stablecoins.",
    img: step1,
  },
  {
    n: "02",
    label: "Or pay by card",
    caption: "One-time card payments powered by Stripe.",
    img: step2,
  },
  {
    n: "03",
    label: "Connect wallet",
    caption: "MetaMask, WalletConnect and 540+ wallets.",
    img: step3,
  },
  {
    n: "04",
    label: "Confirm & email",
    caption: "Wallet connected — add an email for the receipt.",
    img: step4,
  },
  {
    n: "05",
    label: "Processing",
    caption: "On-chain settlement confirmed in realtime.",
    img: step5,
  },
];

export const CALENDAR_LINK = "https://calendar.app.google/NvQrVE19iJybn93J8";
export const DEMO_VIDEO_ID = "ovhsVXCTK8o";
export const DEMO_VIDEO_URL = "https://www.youtube.com/watch?v=ovhsVXCTK8o";
export const LAUNCH_APP_LINK = "/login";
export const LAUNCH_BEXO_LINK = "https://bexowallet.com/";
export const DOCS_LINK = "https://docs.acta.link";

export const NAV = [
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "Networks", href: "#networks" },
  { label: "Developers", href: "#developers" },
  { label: "Blog", href: "/blogs" },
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

export const FINTECH_PRODUCT = {
  index: "01",
  title: "Payment Links, as an API",
  desc: "Embed Actalink Paylinks into your fintech app or neobank. Enable your users to issue and receive payments directly inside your product. Integrate in hours. Grow revenue.",
  status: "For Fintechs",
};

export const CONSUMER_PRODUCT = {
  title: "Banking On-Chain",
  tagline: "Track and manage payments with self custody",
  desc: "The global stablecoin payments app. Send money worldwide, pay merchants, receive salaries and keep full control of your assets — track and manage every payment with full self-custody on Bexo.",
  features: [
    "Self-custodial — your keys, your funds",
    "Send & receive worldwide in seconds",
    "Receive salaries in stablecoins",
    "Pay any Actalink merchant in a tap",
  ],
};

export const BLOG_POSTS = [
  {
    tag: "Product",
    date: "Dec 2025",
    title: "Introducing On-Chain Point of Sale for in-person crypto payments",
    excerpt: "Accept stablecoins in-store with a QR scan or card tap — no terminal, no chargebacks.",
    read: "4 min read",
  },
  {
    tag: "Engineering",
    date: "Nov 2025",
    title: "How gasless settlement works under the hood",
    excerpt: "A deep dive into the relayer architecture that removes wallet friction for your customers.",
    read: "7 min read",
  },
  {
    tag: "Guides",
    date: "Nov 2025",
    title: "Ship subscription billing in stablecoins in under an hour",
    excerpt: "From API key to your first recurring payment link — a step-by-step integration guide.",
    read: "5 min read",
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
  { name: "Ethereum", type: "L1", logo: chEthereum },
  { name: "Base", type: "L2", logo: chBase },
  { name: "Polygon", type: "L2", logo: chPolygon },
  { name: "Arbitrum", type: "L2", logo: chArbitrum },
  { name: "BNB Chain", type: "L1", logo: chBinance },
  { name: "Optimism", type: "L2", logo: chOptimism },
];

export const DEV_FEATURES = [
  { title: "API-first design", desc: "Clean, predictable endpoints to integrate payment flows in hours." },
  { title: "Live webhooks", desc: "Track statuses in real time — no polling required." },
  { title: "Auto-reconcile", desc: "Cut manual matching of on-chain payments automatically." },
  { title: "Gasless UX", desc: "Automated, gasless payment experience for modern commerce." },
];

export const SOCIALS = [
  { label: "X", href: "https://x.com/actalinkhq" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/actalink/" },
  { label: "YouTube", href: "https://www.youtube.com/@actalink" },
];

export const LEGAL_NAV = [
  { label: "Company", to: "/company" },
  { label: "About Us", to: "/about-us" },
  { label: "Terms", to: "/terms" },
  { label: "Privacy", to: "/privacy" },
];
