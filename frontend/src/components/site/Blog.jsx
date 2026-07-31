import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";
import { BLOG_POSTS } from "./data";

export default function Blog() {
  return (
    <section id="blog" data-testid="blog-section" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-12 sm:mb-16">
          <Reveal className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">
              / Blog
            </span>
            <h2 className="mt-4 font-display font-bold leading-[1] tracking-tight text-[#0c0c0c] text-[clamp(2rem,5vw,3.75rem)]">
              From the <span className="text-[#5451df]">Actalink blog.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:text-right">
            <a
              href="#blog"
              data-testid="blog-view-all-btn"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-sm font-bold text-[#0c0c0c] transition hover:border-[#0c0c0c] active:scale-95"
            >
              View all posts <ArrowUpRight className="h-4 w-4 text-[#5451df]" />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post, i) => (
            <Reveal
              key={post.title}
              delay={i * 0.08}
              y={0}
              data-testid={`blog-post-${i + 1}`}
              className="group flex flex-col rounded-3xl border border-black/10 bg-white p-7 sm:p-8 hover-lift hover:border-[#5451df]/40"
            >
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-[#595959]">
                <span className="rounded-full bg-[#5451df]/10 px-2.5 py-1 text-[#4640c4]">
                  {post.tag}
                </span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#0c0c0c]">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#595959] flex-1">
                {post.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-medium text-[#595959]">{post.read}</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f0f0ee] text-[#0c0c0c] transition-colors duration-300 group-hover:bg-[#5451df] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
