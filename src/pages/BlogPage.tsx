import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { loadAllBlogPosts, slugifyCategory } from '../lib/markdown';
import PageHero from '../components/PageHero';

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

export default function BlogPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const categories = useMemo(() => {
    const counts = new Map<string, { name: string; slug: string; count: number }>();
    for (const post of allPosts) {
      for (const cat of post.data.categories) {
        const slug = slugifyCategory(cat);
        const existing = counts.get(slug);
        if (existing) {
          existing.count += 1;
        } else {
          counts.set(slug, { name: cat, slug, count: 1 });
        }
      }
    }
    return Array.from(counts.values()).sort((a, b) => b.name.localeCompare(a.name));
  }, []);

  const years = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of allPosts) {
      const yr = post.data.date.slice(0, 4);
      counts.set(yr, (counts.get(yr) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  const activeCategoryName = categorySlug
    ? categories.find((c) => c.slug === categorySlug)?.name ?? categorySlug
    : null;

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      if (
        categorySlug &&
        !post.data.categories.some((c) => slugifyCategory(c) === categorySlug)
      ) {
        return false;
      }
      if (selectedYear !== 'all' && !post.data.date.startsWith(selectedYear)) {
        return false;
      }
      return true;
    });
  }, [categorySlug, selectedYear]);

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        image="/images/media/media_11.jpg"
        imageAlt="Redbird Robotics students reviewing strategy and build season updates"
        imagePosition="object-[center_35%]"
        title={activeCategoryName ? activeCategoryName.toUpperCase() : 'TEAM BLOG'}
        subtitle="Build season journals, robot reveals, competition recaps, and community outreach updates from Redbird Robotics Team 1807."
      />

      <section className="bg-[#f7f7f7] py-14 sm:py-16">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Editorial Feed */}
            <div className="space-y-8 lg:col-span-8">
              {(categorySlug || selectedYear !== 'all') && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-[#e4e4e4] bg-white px-5 py-3.5 text-xs">
                  <span className="text-[#525252]">
                    Showing <strong className="text-[#1f1f1f]">{filteredPosts.length}</strong>{' '}
                    {filteredPosts.length === 1 ? 'entry' : 'entries'}
                    {activeCategoryName ? ` in ${activeCategoryName}` : ''}
                    {selectedYear !== 'all' ? ` (${selectedYear})` : ''}
                  </span>
                  <Link
                    to="/blog"
                    onClick={() => setSelectedYear('all')}
                    className="inline-flex items-center gap-1.5 font-bold tracking-wider text-[#FB0102] uppercase hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    All Posts
                  </Link>
                </div>
              )}

              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="border border-[#e4e4e4] bg-white transition hover:border-[#1f1f1f]"
                >
                  {post.data.coverImage && (
                    <Link to={`/blog/${post.slug}`} className="block bg-[#111111]">
                      <img
                        src={post.data.coverImage}
                        alt={post.data.title}
                        className="aspect-[16/9] w-full object-cover transition duration-500 hover:opacity-95"
                      />
                    </Link>
                  )}

                  <div className="p-6 sm:p-8">
                    {post.data.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {post.data.categories.map((cat) => (
                          <Link
                            key={cat}
                            to={`/blog/category/${slugifyCategory(cat)}`}
                            className="border border-[#e4e4e4] bg-[#f7f7f7] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#525252] uppercase transition hover:border-[#FB0102] hover:bg-[#FB0102] hover:text-white"
                          >
                            {cat}
                          </Link>
                        ))}
                      </div>
                    )}

                    <h2 className="mt-3 text-2xl font-bold leading-snug text-[#1f1f1f] sm:text-3xl">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="transition hover:text-[#FB0102]"
                      >
                        {post.data.title}
                      </Link>
                    </h2>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#525252]">
                      <span>{formatDisplayDate(post.data.date)}</span>
                      <span className="text-zinc-300">·</span>
                      <span>By {post.data.author}</span>
                      {post.data.robotSlug && (
                        <>
                          <span className="text-zinc-300">·</span>
                          <Link
                            to={`/robots/${post.data.robotSlug}`}
                            className="font-semibold text-[#B54B4B] hover:text-[#FB0102] hover:underline"
                          >
                            View Season Robot
                          </Link>
                        </>
                      )}
                    </div>

                    {post.data.summary && (
                      <p className="mt-4 text-[15px] leading-relaxed text-[#434343]">
                        {post.data.summary}
                      </p>
                    )}

                    <div className="mt-6 border-t border-[#e4e4e4] pt-4">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="text-xs font-bold tracking-[0.1em] text-[#1f1f1f] uppercase underline decoration-[#FB0102] decoration-2 underline-offset-4 transition hover:text-[#FB0102]"
                      >
                        Continue Reading
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#e4e4e4] bg-white p-6">
                <h3 className="border-b border-[#e4e4e4] pb-3 text-xs font-bold tracking-[0.14em] text-[#1f1f1f] uppercase">
                  Categories
                </h3>
                <ul className="mt-3 divide-y divide-[#e4e4e4] text-sm">
                  <li>
                    <Link
                      to="/blog"
                      onClick={() => setSelectedYear('all')}
                      className={`flex items-center justify-between py-2.5 transition ${
                        !categorySlug
                          ? 'font-bold text-[#FB0102]'
                          : 'text-[#434343] hover:text-[#1f1f1f]'
                      }`}
                    >
                      <span>All Entries</span>
                      <span className="text-xs text-zinc-400">{allPosts.length}</span>
                    </Link>
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/blog/category/${cat.slug}`}
                        onClick={() => setSelectedYear('all')}
                        className={`flex items-center justify-between py-2.5 transition ${
                          categorySlug === cat.slug
                            ? 'font-bold text-[#FB0102]'
                            : 'text-[#434343] hover:text-[#1f1f1f]'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-xs text-zinc-400">{cat.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#e4e4e4] bg-white p-6">
                <h3 className="border-b border-[#e4e4e4] pb-3 text-xs font-bold tracking-[0.14em] text-[#1f1f1f] uppercase">
                  Archives
                </h3>
                <ul className="mt-3 divide-y divide-[#e4e4e4] text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => setSelectedYear('all')}
                      className={`flex w-full items-center justify-between py-2.5 text-left transition ${
                        selectedYear === 'all'
                          ? 'font-bold text-[#FB0102]'
                          : 'text-[#434343] hover:text-[#1f1f1f]'
                      }`}
                    >
                      <span>All Years</span>
                      <span className="text-xs text-zinc-400">{allPosts.length}</span>
                    </button>
                  </li>
                  {years.map(([yr, count]) => (
                    <li key={yr}>
                      <button
                        type="button"
                        onClick={() => setSelectedYear(yr)}
                        className={`flex w-full items-center justify-between py-2.5 text-left transition ${
                          selectedYear === yr
                            ? 'font-bold text-[#FB0102]'
                            : 'text-[#434343] hover:text-[#1f1f1f]'
                        }`}
                      >
                        <span>{yr}</span>
                        <span className="text-xs text-zinc-400">{count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#e4e4e4] bg-white p-6">
                <h3 className="border-b border-[#e4e4e4] pb-3 text-xs font-bold tracking-[0.14em] text-[#1f1f1f] uppercase">
                  Recent Posts
                </h3>
                <ul className="mt-3 space-y-3 text-xs">
                  {allPosts.slice(0, 5).map((p) => (
                    <li key={p.slug}>
                      <Link
                        to={`/blog/${p.slug}`}
                        className="font-semibold text-[#1f1f1f] transition hover:text-[#FB0102]"
                      >
                        {p.data.title}
                      </Link>
                      <div className="mt-0.5 text-[11px] text-zinc-500">
                        {formatDisplayDate(p.data.date)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
