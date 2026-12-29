import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag, Cpu, ArrowRight } from 'lucide-react';
import { findBlogPostBySlug, loadAllBlogPosts, slugifyCategory } from '../lib/markdown';

const allPosts = loadAllBlogPosts();

function formatDisplayDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? findBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentIdx = allPosts.findIndex((p) => p.slug === post.slug);
  const newerPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const olderPost = currentIdx >= 0 && currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;

  return (
    <div className="bg-white text-zinc-900">
      {/* Clean Dark Article Header */}
      <section className="border-b border-white/10 bg-black py-12 text-white md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            Back to Team Blog
          </Link>

          {post.data.categories.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.data.categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/blog/category/${slugifyCategory(cat)}`}
                  className="inline-flex items-center gap-1 rounded-sm border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-200 uppercase transition hover:border-[#FB0102] hover:text-white"
                >
                  <Tag className="h-2.5 w-2.5 text-[#FB0102]" />
                  {cat}
                </Link>
              ))}
            </div>
          )}

          <h1 className="mt-4 font-display text-3xl leading-tight text-white sm:text-5xl">
            {post.data.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#FB0102]" />
              {formatDisplayDate(post.data.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {post.data.author}
            </span>
            {post.data.robotSlug && (
              <Link
                to={`/robots/${post.data.robotSlug}`}
                className="inline-flex items-center gap-1.5 text-[#fca5a5] hover:text-white hover:underline"
              >
                <Cpu className="h-3.5 w-3.5" />
                View Linked Robot
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {post.data.coverImage && (
            <div className="mb-10 overflow-hidden border border-zinc-200 bg-black">
              <img
                src={post.data.coverImage}
                alt={post.data.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="md-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* Prev / Next Navigation */}
          <nav className="mt-14 grid gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2">
            <div>
              {newerPost && (
                <Link
                  to={`/blog/${newerPost.slug}`}
                  className="group block border border-zinc-200 bg-zinc-50 p-4 transition hover:border-black"
                >
                  <div className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 uppercase">
                    <ArrowLeft className="h-3 w-3 text-[#FB0102]" />
                    Newer Post
                  </div>
                  <div className="mt-1 font-display text-sm text-black group-hover:text-[#FB0102]">
                    {newerPost.data.title}
                  </div>
                </Link>
              )}
            </div>
            <div>
              {olderPost && (
                <Link
                  to={`/blog/${olderPost.slug}`}
                  className="group block border border-zinc-200 bg-zinc-50 p-4 text-right transition hover:border-black"
                >
                  <div className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 uppercase">
                    Older Post
                    <ArrowRight className="h-3 w-3 text-[#FB0102]" />
                  </div>
                  <div className="mt-1 font-display text-sm text-black group-hover:text-[#FB0102]">
                    {olderPost.data.title}
                  </div>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>
    </div>
  );
}
