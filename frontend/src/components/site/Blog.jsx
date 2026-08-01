import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "./Motion";
import { BLOG_POSTS } from "../pages/blogPosts";

const EASE = [0.16, 1, 0.3, 1];

export default function Blog() {
  const posts = BLOG_POSTS.slice(0, 3);
  return (
    <section id="blog" data-testid="blog-section" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionHeader title="Blog">
          <Link
            to="/blogs"
            data-testid="blog-view-all-btn"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm font-bold text-[#0c0c0c] transition hover:text-[#5451df]"
          >
            View all posts <ArrowUpRight className="h-4 w-4 text-[#5451df]" />
          </Link>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            >
              <Link
                to={`/blogs/${post.slug}`}
                data-testid={`blog-post-${i + 1}`}
                className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-7 sm:p-8 hover-lift hover:border-[#5451df]/40"
              >
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-[#595959]">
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
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
