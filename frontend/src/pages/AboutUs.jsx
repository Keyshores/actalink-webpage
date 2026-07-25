import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import Reveal from "@/components/landing/Reveal";

const capabilities = [
  { cap: "Store", product: "Bexo", purpose: "Self-custody wallet for Banking On-Chain" },
  { cap: "Deposit", product: "OpenDeposit", purpose: "Embedded stablecoin deposit infrastructure" },
  { cap: "Accept", product: "ActaPay", purpose: "Merchant payment gateway" },
  { cap: "Spend", product: "Straight", purpose: "Stablecoin card network" },
];

const productList = [
  {
    name: "Bexo",
    tagline: "Banking On-Chain. Own Your Money.",
    desc: "Bexo is the self-custody wallet built for Banking On-Chain, enabling individuals and businesses to securely manage digital assets while maintaining complete ownership of their private keys.",
    url: "https://bexo.xyz",
    x: "https://x.com/bexohq",
    linkedin: "https://www.linkedin.com/company/bexo/",
  },
  {
    name: "OpenDeposit",
    tagline: "Stablecoin deposits without the friction.",
    desc: "OpenDeposit enables applications to accept stablecoin deposits directly from connected wallets through simple embedded payment flows—eliminating copied wallet addresses, manual transfers, and unnecessary user friction.",
    url: "https://opendeposit.xyz",
    x: "https://x.com/opendeposit",
    linkedin: "https://www.linkedin.com/company/opendeposit/",
  },
  {
    name: "ActaPay",
    tagline: "Accept Stablecoins. Grow Your Business.",
    desc: "ActaPay enables merchants to accept stablecoin payments through payment links, hosted checkouts, subscriptions, invoices, and point-of-sale terminals—without managing wallets, blockchain infrastructure, or manual reconciliation.",
    url: "https://getactapay.com",
    x: "https://x.com/actapay",
    linkedin: "https://www.linkedin.com/company/actapay/",
  },
  {
    name: "Straight",
    tagline: "Use Straight. Spend Stablecoins.",
    desc: "Straight enables users to spend stablecoins directly from self-custody wallets anywhere payment cards are accepted—without top-ups, custodial accounts, or pre-funding.",
    url: "https://usestraight.com",
    x: "https://x.com/straighthq",
    linkedin: "https://www.linkedin.com/company/straighthq/",
  },
];

const connect = [
  { label: "Website", href: "https://acta.link" },
  { label: "Blog", href: "/blogs", internal: true },
  { label: "YouTube", href: "https://www.youtube.com/@Actalink" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/actalink/" },
  { label: "X", href: "https://x.com/actalink" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Actalink",
  url: "https://acta.link/about-us",
  description: "Actalink is building the payment interface layer for programmable money. Money should move as freely as the internet.",
  mainEntity: { "@type": "Organization", name: "Actalink", url: "https://acta.link/" },
};

const SectionLabel = ({ children }) => (
  <span className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-500">{children}</span>
);

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <Layout>
      <Seo title="About us" path="/about-us" description="Actalink is building the payment interface layer for programmable money. Money should move as freely as the internet." jsonLd={jsonLd} />
      <main data-testid="about-page" className="relative w-full px-5 pt-36 pb-24 md:px-10 md:pt-44 md:pb-32">
        <div className="mx-auto max-w-[1000px]">
          {/* Hero */}
          <Reveal>
            <SectionLabel>About Actalink</SectionLabel>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-black leading-[0.98] tracking-tighter text-[#0A0A0A] sm:text-6xl md:text-7xl">
              Money should move as freely as the internet.
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg font-light leading-relaxed text-neutral-500">
              <p>For decades, information has moved instantly across the world. Money hasn't.</p>
              <p>
                Despite advances in payments, moving value across wallets, banks, payment networks, and
                blockchains remains fragmented, expensive, and unnecessarily complex.
              </p>
              <p className="text-neutral-700">At Actalink, we believe programmable money deserves programmable infrastructure.</p>
            </div>
          </Reveal>

          {/* Mission callout */}
          <Reveal delay={0.05}>
            <div className="mt-12 rounded-[28px] border border-black/[0.07] bg-white p-8 shadow-[0_10px_40px_-24px_rgba(15,23,42,0.35)] md:p-12">
              <div className="mb-4 h-1.5 w-12 rounded-full bg-indigo-600" />
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">Our mission is simple</div>
              <p className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] md:text-3xl">
                Money should move as freely as the internet.
              </p>
            </div>
          </Reveal>

          {/* Building the layer */}
          <div className="mt-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#0A0A0A] md:text-4xl">
                Building the Payment Interface Layer for Programmable Money
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-neutral-700 md:text-lg">
              <p>
                Actalink is building the infrastructure powering the complete lifecycle of stablecoin
                payments—from storing assets and funding accounts to accepting payments and spending
                anywhere card payments are accepted.
              </p>
              <p>
                Rather than solving one part of the payment journey, Actalink connects every stage through
                a single interoperable platform that enables developers, fintechs, merchants, enterprises,
                and consumers to build on programmable money with a single technology stack.
              </p>
            </Reveal>
          </div>

          {/* One platform four capabilities */}
          <div className="mt-24">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] md:text-4xl">One Platform. Four Capabilities.</h2>
              <p className="mt-4 font-mono text-sm uppercase tracking-[0.14em] text-indigo-600">Store → Deposit → Accept → Spend</p>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((c, i) => (
                <Reveal key={c.cap} delay={(i % 4) * 0.06}>
                  <div className="h-full rounded-[24px] border border-black/[0.07] bg-white p-7 shadow-[0_10px_40px_-24px_rgba(15,23,42,0.35)]">
                    <span className="inline-block rounded-md bg-indigo-600 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                      {String(i + 1).padStart(2, "0")} · {c.cap}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">{c.product}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{c.purpose}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1} className="mt-8 space-y-4 text-base leading-relaxed text-neutral-700 md:text-lg">
              <p>Every product is designed to work independently.</p>
              <p>
                Together, they create a complete programmable money ecosystem that enables businesses to
                move seamlessly from storing assets to funding accounts, accepting payments, and spending
                globally.
              </p>
            </Reveal>
          </div>

          {/* Our products */}
          <div className="mt-24">
            <Reveal>
              <SectionLabel>Our products</SectionLabel>
              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] md:text-4xl">Four products, one stack.</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {productList.map((p, i) => (
                <Reveal key={p.name} delay={(i % 2) * 0.08}>
                  <div className="flex h-full flex-col rounded-[24px] border border-black/[0.07] bg-white p-8 shadow-[0_10px_40px_-24px_rgba(15,23,42,0.35)]">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A]">{p.name}</h3>
                    <p className="mt-1 font-medium text-indigo-600">{p.tagline}</p>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-neutral-600">{p.desc}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" data-testid={`about-product-${p.name.toLowerCase()}-site`} className="inline-flex items-center gap-1 text-[#0A0A0A] transition-colors hover:text-indigo-600">
                        Learn more <ArrowUpRight size={13} />
                      </a>
                      <a href={p.x} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-neutral-500 transition-colors hover:text-indigo-600">
                        X <ArrowUpRight size={12} />
                      </a>
                      <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-neutral-500 transition-colors hover:text-indigo-600">
                        LinkedIn <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Why Actalink */}
          <div className="mt-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] md:text-4xl">Why Actalink</h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-neutral-700 md:text-lg">
              <p>Most companies build products for a single stage of the stablecoin payment journey.</p>
              <p className="text-[#0A0A0A]">Actalink connects every stage through one interoperable platform.</p>
              <p>
                This enables developers and businesses to integrate programmable money faster while
                reducing operational complexity and delivering a seamless user experience.
              </p>
            </Reveal>
          </div>

          {/* Non-custodial */}
          <Reveal className="mt-16">
            <div className="rounded-[28px] border border-black/[0.07] bg-white p-8 shadow-[0_10px_40px_-24px_rgba(15,23,42,0.35)] md:p-12">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] md:text-3xl">Non-Custodial by Design</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-700">
                <p>Actalink is a non-custodial technology provider.</p>
                <p>
                  We build software infrastructure that enables businesses and users to interact with
                  programmable money while remaining in control of their own digital assets.
                </p>
                <p>
                  Actalink does not hold customer funds, custody digital assets, operate exchanges, or
                  provide banking or regulated financial services.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Vision */}
          <div className="mt-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] md:text-4xl">Our Vision</h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-neutral-700 md:text-lg">
              <p>We believe programmable money will become the foundation of the next generation of global commerce.</p>
              <p>
                As digital assets, stablecoins, and tokenized value become mainstream, businesses will need
                infrastructure that makes moving money as simple as sending information.
              </p>
              <p className="text-[#0A0A0A]">That's what we're building.</p>
            </Reveal>
          </div>

          {/* Big mission statement */}
          <Reveal className="mt-20">
            <div className="rounded-[28px] bg-[#0A0A0A] p-10 text-white md:p-16">
              <div className="font-display text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
                One Platform.
                <br />
                Four Capabilities.
                <br />
                <span className="text-indigo-400">One Mission.</span>
              </div>
              <p className="mt-8 max-w-lg text-lg text-white/60">Money should move as freely as the internet.</p>
            </div>
          </Reveal>

          {/* Connect */}
          <div className="mt-24">
            <Reveal>
              <SectionLabel>Connect with us</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {connect.map((c) =>
                  c.internal ? (
                    <button
                      key={c.label}
                      onClick={() => navigate(c.href)}
                      data-testid={`about-connect-${c.label.toLowerCase()}`}
                      className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-5 py-4 text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-28px_rgba(79,70,229,0.4)]"
                    >
                      <span className="font-semibold text-[#0A0A0A]">{c.label}</span>
                      <ArrowUpRight size={16} className="text-neutral-300 transition-colors group-hover:text-indigo-600" />
                    </button>
                  ) : (
                    <a
                      key={c.label}
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`about-connect-${c.label.toLowerCase()}`}
                      className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-5 py-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-28px_rgba(79,70,229,0.4)]"
                    >
                      <span className="font-semibold text-[#0A0A0A]">{c.label}</span>
                      <ArrowUpRight size={16} className="text-neutral-300 transition-colors group-hover:text-indigo-600" />
                    </a>
                  )
                )}
              </div>
            </Reveal>
          </div>

          {/* CTA */}
          <Reveal className="mt-20">
            <button
              onClick={() => navigate("/")}
              data-testid="about-cta"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#4F46E5] px-7 py-4 text-sm font-semibold text-white transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#4338CA]"
            >
              Explore Actalink
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </main>
    </Layout>
  );
}
