import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "./blogPosts";

const EASE = [0.16, 1, 0.3, 1];

export default function BlogList() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [featured, ...rest] = BLOG_POSTS;

  return (
    <main data-testid="blog-list-page" className="pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 sm:mb-16 border-b border-black/10 pb-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">
            / Blog
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0c0c0c]">
            The blog
          </h1>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-[#595959]">
            Ideas on stablecoins, programmable money and the future of payments.
          </p>
        </motion.div>

        {/* featured */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
        >
          <Link
            to={`/blogs/${featured.slug}`}
            data-testid="blog-featured"
            className="group grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 rounded-3xl border border-black/10 bg-[#0c0c0c] text-white p-8 sm:p-12 hover-lift overflow-hidden relative"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#5451df]/25 blur-3xl" />
            <div className="relative">
              <span className="inline-block rounded-full bg-[#5451df] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                Featured · {featured.category}
              </span>
              <h2 className="mt-6 font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-tight">
                {featured.title}
              </h2>
              <div className="mt-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-white/50">
                <span>{featured.author}</span>
                <span>·</span>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.read}</span>
              </div>
            </div>
            <div className="relative flex flex-col justify-center">
              <p className="text-base leading-relaxed text-white/70">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#5451df]">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>

        {/* grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {rest.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.06 }}
            >
              <Link
                to={`/blogs/${post.slug}`}
                data-testid={`blog-post-${i + 1}`}
                className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-7 sm:p-8 hover-lift hover:border-[#5451df]/40"
              >
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                  <span className="rounded-full bg-[#5451df]/10 px-2.5 py-1 text-[#4640c4]">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#0c0c0c]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#595959] flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#595959]">{post.read}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f0f0ee] text-[#0c0c0c] transition-colors duration-300 group-hover:bg-[#5451df] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
