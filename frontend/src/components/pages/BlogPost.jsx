import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, getPost } from "./blogPosts";

const EASE = [0.16, 1, 0.3, 1];

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <main className="pt-40 pb-32 text-center" data-testid="blog-not-found">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5451df]">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold">Article not found</h1>
        <Link to="/blogs" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#5451df]">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
      </main>
    );
  }

  const more = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main data-testid="blog-post-page" className="pt-32 sm:pt-40 pb-24 sm:pb-32">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Link
            to="/blogs"
            data-testid="blog-back-link"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#595959] transition-colors hover:text-[#0c0c0c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
            <span className="rounded-full bg-[#5451df]/10 px-2.5 py-1 text-[#4640c4]">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.read}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.03] tracking-tight text-[#0c0c0c]">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-3 border-b border-black/10 pb-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5451df] font-display text-sm font-bold text-white">
              A
            </span>
            <span className="text-sm font-semibold text-[#0c0c0c]">{post.author}</span>
          </div>
        </motion.div>

        {/* body */}
        <div className="mt-10 space-y-8">
          {post.content.map((block, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {block.heading && (
                <h2 className="mb-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0c0c0c]">
                  {block.heading}
                </h2>
              )}
              <p
                className={`leading-relaxed text-[#595959] ${
                  !block.heading && i === 0 ? "text-lg text-[#0c0c0c]/80" : "text-[15px]"
                }`}
              >
                {block.body}
              </p>
            </motion.section>
          ))}
        </div>
      </article>

      {/* more posts */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-20 sm:mt-28">
        <div className="mb-8 flex items-baseline justify-between border-b border-black/10 pb-5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0c0c0c]">
            More articles
          </h2>
          <Link to="/blogs" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0c0c0c] hover:text-[#5451df]">
            View all <ArrowUpRight className="h-4 w-4 text-[#5451df]" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {more.map((p) => (
            <Link
              key={p.slug}
              to={`/blogs/${p.slug}`}
              className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-7 hover-lift hover:border-[#5451df]/40"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#4640c4]">
                {p.category}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-[#0c0c0c]">
                {p.title}
              </h3>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5451df]">
                Read <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
