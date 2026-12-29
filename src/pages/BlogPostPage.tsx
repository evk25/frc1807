import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const olderPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;

  return (
    <div className="bg-white text-[#1f1f1f]">
      {/* Clean Editorial Article Header */}
      <section className="border-b border-white/10 bg-[#111111] py-12 text-white md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            Back to Team Blog
          </Link>

          <div className="mt-6 border-l-4 border-[#FB0102] pl-5">
            {post.data.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.data.categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/blog/category/${slugifyCategory(cat)}`}
                    className="border border-white/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-zinc-200 uppercase transition hover:border-[#FB0102] hover:bg-[#FB0102] hover:text-white"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}

            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-5xl">
              {post.data.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span>{formatDisplayDate(post.data.date)}</span>
              <span>·</span>
              <span>By {post.data.author}</span>
              {post.data.robotSlug && (
                <>
                  <span>·</span>
                  <Link
                    to={`/robots/${post.data.robotSlug}`}
                    className="font-semibold text-white underline decoration-[#FB0102] underline-offset-4 hover:text-[#FB0102]"
                  >
                    View Linked Robot
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {post.data.coverImage && (
            <div className="mb-10 overflow-hidden border border-[#e4e4e4] bg-[#111111]">
              <img
                src={post.data.coverImage}
                alt={post.data.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="md-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* Prev / Next Navigation */}
          <nav className="mt-14 grid gap-4 border-t border-[#e4e4e4] pt-8 sm:grid-cols-2">
            <div>
              {newerPost && (
                <Link
                  to={`/blog/${newerPost.slug}`}
                  className="group block border border-[#e4e4e4] bg-[#f7f7f7] p-4 transition hover:border-[#1f1f1f]"
                >
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-[#525252] uppercase">
                    <ArrowLeft className="h-3 w-3 text-[#FB0102]" />
                    Newer Post
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#1f1f1f] group-hover:text-[#FB0102]">
                    {newerPost.data.title}
                  </div>
                </Link>
              )}
            </div>
            <div>
              {olderPost && (
                <Link
                  to={`/blog/${olderPost.slug}`}
                  className="group block border border-[#e4e4e4] bg-[#f7f7f7] p-4 text-right transition hover:border-[#1f1f1f]"
                >
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-[#525252] uppercase">
                    Older Post
                    <ArrowRight className="h-3 w-3 text-[#FB0102]" />
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#1f1f1f] group-hover:text-[#FB0102]">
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
