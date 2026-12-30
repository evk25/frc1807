import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import {
  loadInitialRobots,
  loadAllMemberProfiles,
  loadAllBlogPosts,
  type AggregatedMemberProfile,
} from '../lib/markdown';
import { BlueBanner } from '../components/BlueBanner';
import { assetUrl } from '../lib/assets';

const robots = loadInitialRobots();
const allProfiles = loadAllMemberProfiles();
const allBlogPosts = loadAllBlogPosts();

const robotGalleries: Record<string, string[]> = {
  '2026-rebuilt': [
    '/images/robots/robot-2026.jpeg',
    '/images/team1807/wp_18.jpg',
    '/images/media/media_00.jpg',
    '/images/media/media_04.jpg',
  ],
  '2025-reefscape': [
    '/images/robots/robot-2025.jpg',
    '/images/media/media_03.jpg',
    '/images/media/media_05.jpg',
    '/images/media/media_07.jpg',
  ],
  '2024-crescendo': [
    '/images/robots/robot-2024.webp',
    '/images/media/media_10.jpg',
    '/images/media/media_01.jpg',
  ],
  '2023-charged-up': [
    '/images/houston2023/houston-team-robot.jpg',
    '/images/houston2023/houston-field-setup.jpg',
    '/images/houston2023/houston-alliance.jpg',
    '/images/houston2023/houston-hopper-banner.jpg',
    '/images/houston2023/houston-inspection.jpg',
    '/images/houston2023/houston-queue.jpg',
    '/images/houston2023/houston-arm-pose.jpg',
    '/images/houston2023/houston-programming.jpg',
  ],
  '2023-charged-up-1812': [
    '/images/robots/robot-2023-1812.jpeg',
    '/images/team1807/hero-2023-1812.jpg',
  ],
};

export default function RobotDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const robot = robots.find((r) => r.slug === slug);

  if (!robot) {
    return <Navigate to="/robots" replace />;
  }

  const contributors: AggregatedMemberProfile[] = allProfiles.filter((p) =>
    p.projects.some((proj) => proj.robotSlug === robot.slug)
  );
  const leadContributors = contributors.filter(
    (c) => c.latestCategory === 'leadership' || c.latestCategory === 'drive-team'
  );
  const memberContributors = contributors.filter((c) => c.latestCategory === 'member');
  const mentorContributors = contributors.filter(
    (c) =>
      c.latestCategory === 'active-head-mentor' ||
      c.latestCategory === 'active-mentor' ||
      c.latestCategory === 'head-mentor' ||
      c.latestCategory === 'mentor'
  );

  const gallery =
    robotGalleries[robot.slug] ?? (robot.data.image ? [robot.data.image] : []);

  const linkedPosts = allBlogPosts.filter((p) => p.data.robotSlug === robot.slug);

  const hasSpecs = Boolean(
    robot.data.drivetrain || robot.data.weight || robot.data.dimensions
  );

  return (
    <div className="bg-white text-[#1f1f1f]">
      {/* Clean Editorial Header */}
      <section className="border-b border-white/10 bg-[#111111] py-12 text-white md:py-16">
        <div className="container-editorial">
          <Link
            to="/robots"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            All Robots (2006–2026)
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
            <div className="border-l-4 border-[#FB0102] pl-5">
              {robot.data.era && (
                <div className="text-xs font-bold tracking-[0.14em] text-zinc-400 uppercase">
                  {robot.data.era}
                </div>
              )}
              <h1 className="mt-1.5 text-3xl font-bold text-white sm:text-5xl">
                {robot.data.year} ·{' '}
                {robot.data.name ? (
                  <>
                    <span className="font-display tracking-normal uppercase">
                      {robot.data.name}
                    </span>{' '}
                    <span className="font-normal text-zinc-300">— {robot.data.game}</span>
                  </>
                ) : (
                  robot.data.game
                )}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-300">
                {robot.data.seasonSummary || robot.data.tagline}
              </p>
            </div>

            {robot.data.banners.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {robot.data.banners.map((b) => (
                  <BlueBanner
                    key={`${robot.data.year}-${b.title}-${b.event}`}
                    compact
                    banner={{
                      year: robot.data.year,
                      title: b.title,
                      event: b.event,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-16">
        <div className="container-editorial space-y-14">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#e4e4e4] bg-white">
                {robot.data.image ? (
                  <div className="aspect-[4/3] w-full bg-[#111111]">
                    <img
                      src={robot.data.image}
                      alt={`FRC 1807 ${robot.data.year} ${robot.data.game}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#111111] p-8 text-center">
                    <img
                      src={assetUrl('/brand/logo-dark-bg.png')}
                      alt="FRC 1807"
                      className="h-16 w-auto opacity-35"
                    />
                    <div className="mt-4 font-display text-3xl text-white">{robot.data.year}</div>
                    <div className="mt-1 text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                      {robot.data.game}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 divide-x divide-[#e4e4e4] border-t border-[#e4e4e4] bg-white py-4 text-center">
                  <div className="px-2">
                    <div className="text-sm font-bold text-[#1f1f1f] sm:text-base">
                      {robot.data.record}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Record
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="text-sm font-bold text-[#1f1f1f] sm:text-base">
                      {robot.data.districtRank}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Ranking
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="text-sm font-bold text-[#FB0102] sm:text-base">
                      {robot.data.awards.length}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Awards
                    </div>
                  </div>
                </div>

                {(robot.data.worldDivision ||
                  robot.data.districtPoints !== null ||
                  (robot.data.overallRecord && robot.data.overallRecord !== robot.data.record)) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e4] bg-[#f7f7f7] px-4 py-2.5 text-xs text-[#525252]">
                    {robot.data.worldDivision && (
                      <span>
                        Worlds: <strong className="text-[#1f1f1f]">{robot.data.worldDivision}</strong>
                      </span>
                    )}
                    {robot.data.districtPoints !== null &&
                      robot.data.districtPoints !== undefined && (
                        <span>
                          District Pts:{' '}
                          <strong className="text-[#1f1f1f]">{robot.data.districtPoints}</strong>
                        </span>
                      )}
                    {robot.data.overallRecord && robot.data.overallRecord !== robot.data.record && (
                      <span>
                        Overall:{' '}
                        <strong className="text-[#1f1f1f]">{robot.data.overallRecord}</strong>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Season Sponsors — directly below Record / Ranking / Awards */}
              {robot.data.sponsors.length > 0 && (
                <div className="border border-white/10 bg-[#111111] p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h2 className="text-xs font-bold tracking-[0.14em] text-white uppercase">
                      {robot.data.year} Season Sponsors
                    </h2>
                    <Link
                      to="/donate"
                      className="text-[11px] font-semibold tracking-wider text-[#FB0102] uppercase hover:underline"
                    >
                      Sponsor Us →
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {robot.data.sponsors.map((sp) => (
                      <div
                        key={sp.name}
                        className="flex h-16 flex-col items-center justify-center border border-white/10 bg-[#181818] px-3 py-2 text-center"
                        title={sp.tier ? `${sp.name} (${sp.tier} Sponsor)` : sp.name}
                      >
                        {sp.logo ? (
                          <img
                            src={sp.logo}
                            alt={sp.name}
                            className="max-h-10 max-w-full object-contain opacity-95"
                          />
                        ) : (
                          <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-zinc-200">
                            {sp.name}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Specifications (shown only when verified specs exist) */}
              {hasSpecs && (
                <div className="border border-[#e4e4e4] bg-[#f7f7f7] p-6">
                  <h2 className="text-xs font-bold tracking-[0.14em] text-[#1f1f1f] uppercase">
                    Technical Specifications
                  </h2>
                  <dl className="mt-4 divide-y divide-[#e4e4e4] text-sm">
                    {robot.data.drivetrain && (
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#525252]">Drivetrain</dt>
                        <dd className="text-right font-semibold text-[#1f1f1f]">
                          {robot.data.drivetrain}
                        </dd>
                      </div>
                    )}
                    {robot.data.weight && (
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#525252]">Weight</dt>
                        <dd className="font-semibold text-[#1f1f1f]">{robot.data.weight}</dd>
                      </div>
                    )}
                    {robot.data.dimensions && (
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[#525252]">Footprint</dt>
                        <dd className="font-semibold text-[#1f1f1f]">{robot.data.dimensions}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {/* Events Attended */}
              {robot.data.events.length > 0 && (
                <div className="border border-[#e4e4e4] bg-[#f7f7f7] p-6">
                  <h2 className="text-xs font-bold tracking-[0.14em] text-[#1f1f1f] uppercase">
                    Events Attended
                  </h2>
                  <ul className="mt-4 space-y-2 text-sm text-[#3a3a3a]">
                    {robot.data.events.map((ev) => (
                      <li key={ev} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Column: Awards, Engineering Overview, Documentation */}
            <div className="space-y-8 lg:col-span-7">
              {robot.data.awards.length > 0 && (
                <div>
                  <span className="eyebrow">Recognition</span>
                  <h2 className="mt-1 text-xl font-bold text-[#1f1f1f]">Official Season Awards</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {robot.data.awards.map((award, i) => (
                      <div
                        key={`${award}-${i}`}
                        className="border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] px-4 py-3 text-sm text-[#1f1f1f]"
                      >
                        {award}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="md-prose" dangerouslySetInnerHTML={{ __html: robot.html }} />

              {/* Robot Documentation */}
              <div className="border border-[#e4e4e4] bg-[#f7f7f7] p-6">
                <h3 className="text-lg font-bold text-[#1f1f1f]">Robot Documentation</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="border border-[#e4e4e4] bg-white p-4">
                    <div className="text-xs font-bold text-[#1f1f1f]">Engineering Tech Binder</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                      {robot.data.year} design review, subsystem calculations &amp; CAD overview.
                    </p>
                    <span className="mt-3 inline-block text-[11px] font-semibold tracking-wider text-[#B54B4B] uppercase">
                      Season Documentation Slot
                    </span>
                  </div>

                  {robot.data.codeUrl && (
                    <a
                      href={robot.data.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-[#e4e4e4] bg-white p-4 transition hover:border-[#1f1f1f]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#1f1f1f]">
                        <span>Robot Code (GitHub)</span>
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-400 group-hover:text-[#1f1f1f]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        Open-source repository for {robot.data.year} {robot.data.game}.
                      </p>
                      <span className="mt-3 inline-block text-[11px] font-bold tracking-wider text-[#FB0102] uppercase">
                        View Repository →
                      </span>
                    </a>
                  )}

                  {robot.data.tbaUrl && (
                    <a
                      href={robot.data.tbaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-[#e4e4e4] bg-white p-4 transition hover:border-[#0F4BCB]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#1f1f1f]">
                        <span>The Blue Alliance</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#0F4BCB]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        Full {robot.data.year} match results, videos, and rankings.
                      </p>
                      <span className="mt-3 inline-block text-[11px] font-bold tracking-wider text-[#0F4BCB] uppercase">
                        TBA {robot.data.year} Archive →
                      </span>
                    </a>
                  )}

                  {robot.data.videoUrl && (
                    <a
                      href={robot.data.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-[#e4e4e4] bg-white p-4 transition hover:border-[#FB0102]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#1f1f1f]">
                        <span>Video Reveal / Feature</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#FB0102]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        Watch {robot.data.year} robot reveal, recap, or feature video.
                      </p>
                      <span className="mt-3 inline-block text-[11px] font-bold tracking-wider text-[#FB0102] uppercase">
                        Watch Video →
                      </span>
                    </a>
                  )}

                  {robot.data.cadUrl && (
                    <a
                      href={robot.data.cadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-[#e4e4e4] bg-white p-4 transition hover:border-[#1f1f1f]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#1f1f1f]">
                        <span>Public CAD Archive</span>
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-400 group-hover:text-[#1f1f1f]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        3D CAD release for {robot.data.year} {robot.data.game}.
                      </p>
                      <span className="mt-3 inline-block text-[11px] font-bold tracking-wider text-[#FB0102] uppercase">
                        Open CAD →
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Linked Build Season Blog Entries */}
          {linkedPosts.length > 0 && (
            <div className="border-t border-[#e4e4e4] pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow">Build Season Journal</span>
                  <h2 className="mt-1 text-2xl font-bold text-[#1f1f1f]">
                    {robot.data.year} Blog Entries
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="text-xs font-bold tracking-wider text-[#FB0102] uppercase hover:underline"
                >
                  All Blog Entries →
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {linkedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between border border-[#e4e4e4] bg-[#f7f7f7] p-5 transition hover:border-[#1f1f1f]"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#525252]">{post.data.date}</div>
                      <h3 className="mt-1.5 text-base font-bold text-[#1f1f1f] group-hover:text-[#FB0102]">
                        {post.data.title}
                      </h3>
                      {post.data.summary && (
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#525252]">
                          {post.data.summary}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-block text-xs font-bold tracking-wider text-[#FB0102] uppercase">
                      Read Entry →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Photo Gallery — only render when there are multiple distinct photos */}
          {gallery.length > 1 && (
            <div className="border-t border-[#e4e4e4] pt-12">
              <span className="eyebrow">Photography</span>
              <h2 className="mt-1 text-2xl font-bold text-[#1f1f1f]">Season Gallery</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {gallery.map((imgSrc, idx) => (
                  <div
                    key={`${imgSrc}-${idx}`}
                    className="overflow-hidden border border-[#e4e4e4] bg-[#111111]"
                  >
                    <img
                      src={assetUrl(imgSrc)}
                      alt={`${robot.data.year} ${robot.data.game} gallery ${idx + 1}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Season Contributors */}
          <div className="border-t border-[#e4e4e4] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">People</span>
                <h2 className="mt-1 text-2xl font-bold text-[#1f1f1f]">Season Contributors</h2>
              </div>
              <Link
                to="/membership"
                className="text-xs font-bold tracking-wider text-[#FB0102] uppercase hover:underline"
              >
                Full Membership Directory →
              </Link>
            </div>

            {contributors.length > 0 ? (
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="border border-[#e4e4e4] border-t-4 border-t-[#FB0102] bg-[#f7f7f7] p-5">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#1f1f1f] uppercase">
                    Drive Team &amp; Student Leadership
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {leadContributors.map((person) => (
                      <li key={person.slug}>
                        <Link
                          to={`/membership/${person.slug}`}
                          className="font-semibold text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                        >
                          {person.name}
                        </Link>
                        <span className="ml-1.5 text-xs text-[#525252]">({person.latestRole})</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#e4e4e4] border-t-4 border-t-[#1f1f1f] bg-[#f7f7f7] p-5">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#1f1f1f] uppercase">
                    Student Contributors
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {memberContributors.map((person) => (
                      <Link
                        key={person.slug}
                        to={`/membership/${person.slug}`}
                        className="border border-[#e4e4e4] bg-white px-2.5 py-1 text-xs font-medium text-[#1f1f1f] transition hover:border-[#FB0102] hover:text-[#FB0102]"
                      >
                        {person.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border border-[#e4e4e4] border-t-4 border-t-[#B54B4B] bg-[#f7f7f7] p-5">
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#1f1f1f] uppercase">
                    Mentors &amp; Advisors
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {mentorContributors.map((person) => (
                      <li key={person.slug}>
                        <Link
                          to={`/membership/${person.slug}`}
                          className="font-semibold text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                        >
                          {person.name}
                        </Link>
                        <span className="ml-1.5 text-xs text-[#525252]">({person.latestRole})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="mt-6 border border-[#e4e4e4] bg-[#f7f7f7] p-6 text-sm text-[#525252]">
                Browse our{' '}
                <Link to="/membership" className="font-semibold text-[#FB0102] hover:underline">
                  Membership Archive
                </Link>{' '}
                for season leadership, student contributors, and mentors from {robot.data.year}.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
