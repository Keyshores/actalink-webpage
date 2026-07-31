import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Products from "@/components/site/Products";
import Developers from "@/components/site/FintechPlatform";
import Compare from "@/components/site/Compare";
import Pricing from "@/components/site/Pricing";
import Networks from "@/components/site/Networks";
import Blog from "@/components/site/Blog";
import Footer from "@/components/site/Footer";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth-scroll for in-page anchor links
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -90 });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App grain relative bg-[#f9f9f8] text-[#0c0c0c] antialiased">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <Pricing />
        <Compare />
        <Networks />
        <Developers />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
