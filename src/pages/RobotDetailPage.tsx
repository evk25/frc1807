import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  Trophy,
  Github,
  ExternalLink,
  Cpu,
  Scale,
  Ruler,
  Layers,
  Award,
  Youtube,
  Box,
  Calendar,
} from 'lucide-react';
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
  const leadContributors = contributors.filter((c) => c.latestCategory === 'leadership');
  const memberContributors = contributors.filter((c) => c.latestCategory === 'member');
  const mentorContributors = contributors.filter((c) => c.latestCategory === 'mentor');

  const gallery =
    robotGalleries[robot.slug] ?? (robot.data.image ? [robot.data.image] : []);

  const linkedPosts = allBlogPosts.filter((p) => p.data.robotSlug === robot.slug);

  const hasSpecs = Boolean(
    robot.data.drivetrain || robot.data.weight || robot.data.dimensions
  );

  const displayTitle = robot.data.name
    ? `${robot.data.year} · ${robot.data.name} — ${robot.data.game}`
    : `${robot.data.year} · ${robot.data.game}`;

  return (
    <div className="bg-white text-zinc-900">
      {/* Dark Editorial Header */}
      <section className="border-b border-white/10 bg-black py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/robots"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            Back to All Robots (2006–2026)
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
            <div>
              {robot.data.era && (
                <div className="font-mono text-xs tracking-[0.18em] text-[#FB0102] uppercase">
                  {robot.data.era}
                </div>
              )}
              <h1 className="mt-2 font-display text-3xl text-white sm:text-5xl">
                {displayTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-base text-zinc-300">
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
      <section className="py-14">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Main Photo, Record/Ranking/Awards, Season Sponsors, Optional Specs & Events */}
            <div className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden border border-zinc-200 bg-zinc-50">
                {robot.data.image ? (
                  <div className="aspect-[4/3] w-full bg-black">
                    <img
                      src={robot.data.image}
                      alt={`FRC 1807 ${robot.data.year} ${robot.data.game}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-black p-8 text-center">
                    <img
                      src={assetUrl('/brand/logo-dark-bg.png')}
                      alt="FRC 1807"
                      className="h-20 w-auto opacity-40"
                    />
                    <div className="mt-4 font-display text-3xl text-white">{robot.data.year}</div>
                    <div className="mt-1 font-mono text-xs tracking-widest text-zinc-400 uppercase">
                      {robot.data.game}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 divide-x divide-zinc-200 border-t border-zinc-200 bg-white py-3.5 text-center">
                  <div className="px-1.5">
                    <div className="font-display text-sm text-black sm:text-base">
                      {robot.data.record}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">Record</div>
                  </div>
                  <div className="px-1.5">
                    <div className="font-display text-sm text-black sm:text-base">
                      {robot.data.districtRank}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">Ranking</div>
                  </div>
                  <div className="px-1.5">
                    <div className="font-display text-sm text-[#FB0102] sm:text-base">
                      {robot.data.awards.length}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">Awards</div>
                  </div>
                </div>

                {/* Optional verified season metadata: Overall Record, District Points, World Division */}
                {(robot.data.worldDivision ||
                  robot.data.districtPoints !== null ||
                  (robot.data.overallRecord && robot.data.overallRecord !== robot.data.record)) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50 px-4 py-2.5 font-mono text-[11px] text-zinc-600">
                    {robot.data.worldDivision && (
                      <span>
                        Worlds: <strong className="text-black">{robot.data.worldDivision}</strong>
                      </span>
                    )}
                    {robot.data.districtPoints !== null &&
                      robot.data.districtPoints !== undefined && (
                        <span>
                          District Pts:{' '}
                          <strong className="text-black">{robot.data.districtPoints}</strong>
                        </span>
                      )}
                    {robot.data.overallRecord && robot.data.overallRecord !== robot.data.record && (
                      <span>
                        Overall: <strong className="text-black">{robot.data.overallRecord}</strong>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Season Sponsors — directly below Record / Ranking / Awards */}
              {robot.data.sponsors.length > 0 && (
                <div className="border border-zinc-800 bg-black p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h2 className="font-display text-sm tracking-widest text-white uppercase">
                      {robot.data.year} Season Sponsors
                    </h2>
                    <Link
                      to="/donate"
                      className="font-mono text-[10px] font-semibold text-[#FB0102] uppercase hover:underline"
                    >
                      Sponsor Us →
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {robot.data.sponsors.map((sp) => (
                      <div
                        key={sp.name}
                        className="flex h-16 flex-col items-center justify-center border border-white/10 bg-zinc-950 px-3 py-2 text-center"
                        title={sp.tier ? `${sp.name} (${sp.tier} Sponsor)` : sp.name}
                      >
                        {sp.logo ? (
                          <img
                            src={sp.logo}
                            alt={sp.name}
                            className="max-h-10 max-w-full object-contain opacity-95"
                          />
                        ) : (
                          <span className="line-clamp-2 font-display text-[10px] leading-tight text-zinc-200">
                            {sp.name}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Conditionally render Technical Specifications only when verified specs exist */}
              {hasSpecs && (
                <div className="border border-zinc-200 bg-zinc-50 p-6">
                  <h2 className="flex items-center gap-2 font-display text-sm tracking-widest text-black uppercase">
                    <Layers className="h-4 w-4 text-[#FB0102]" />
                    Technical Specifications
                  </h2>
                  <dl className="mt-4 space-y-3 text-sm">
                    {robot.data.drivetrain && (
                      <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5 last:border-b-0 last:pb-0">
                        <dt className="flex items-center gap-2 text-zinc-500">
                          <Cpu className="h-4 w-4 text-[#B54B4B]" />
                          Drivetrain
                        </dt>
                        <dd className="text-right font-semibold text-black">
                          {robot.data.drivetrain}
                        </dd>
                      </div>
                    )}
                    {robot.data.weight && (
                      <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5 last:border-b-0 last:pb-0">
                        <dt className="flex items-center gap-2 text-zinc-500">
                          <Scale className="h-4 w-4 text-[#B54B4B]" />
                          Weight
                        </dt>
                        <dd className="font-semibold text-black">{robot.data.weight}</dd>
                      </div>
                    )}
                    {robot.data.dimensions && (
                      <div className="flex items-center justify-between">
                        <dt className="flex items-center gap-2 text-zinc-500">
                          <Ruler className="h-4 w-4 text-[#B54B4B]" />
                          Footprint
                        </dt>
                        <dd className="font-semibold text-black">{robot.data.dimensions}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {/* Events Attended */}
              {robot.data.events.length > 0 && (
                <div className="border border-zinc-200 bg-zinc-50 p-6">
                  <h2 className="flex items-center gap-2 font-display text-sm tracking-widest text-black uppercase">
                    <Calendar className="h-4 w-4 text-[#FB0102]" />
                    Events Attended
                  </h2>
                  <ul className="mt-4 space-y-2 text-xs text-zinc-700">
                    {robot.data.events.map((ev) => (
                      <li key={ev} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right: Awards, Engineering Overview, & Robot Documentation */}
            <div className="space-y-8 lg:col-span-7">
              {robot.data.awards.length > 0 && (
                <div>
                  <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-[#FB0102]" />
                    Official Season Awards
                  </h2>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {robot.data.awards.map((award, i) => (
                      <div
                        key={`${award}-${i}`}
                        className="flex items-start gap-2.5 border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-800"
                      >
                        <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FB0102]" />
                        <span>{award}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="md-prose" dangerouslySetInnerHTML={{ __html: robot.html }} />

              {/* Robot Documentation (Tech Binder, GitHub, TBA, Video, CAD) */}
              <div className="border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="font-display text-xl text-black">ROBOT DOCUMENTATION</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="border border-zinc-200 bg-white p-4">
                    <div className="text-xs font-bold text-black">Engineering Tech Binder</div>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {robot.data.year} design review, subsystem calculations &amp; CAD overview.
                    </p>
                    <span className="mt-3 inline-block font-mono text-[10px] text-[#B54B4B] uppercase">
                      Season Documentation Slot
                    </span>
                  </div>

                  {robot.data.codeUrl && (
                    <a
                      href={robot.data.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-zinc-200 bg-white p-4 transition hover:border-black"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-black">
                        <span>Robot Code (GitHub)</span>
                        <Github className="h-4 w-4 text-zinc-400 group-hover:text-black" />
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        Open-source source repository for {robot.data.year} {robot.data.game}.
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#FB0102] uppercase">
                        View Repository
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  )}

                  {robot.data.tbaUrl && (
                    <a
                      href={robot.data.tbaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-zinc-200 bg-white p-4 transition hover:border-blue-600"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-black">
                        <span>The Blue Alliance</span>
                        <ExternalLink className="h-4 w-4 text-blue-600" />
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        Full {robot.data.year} match results, videos, and event rankings.
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-blue-600 uppercase">
                        TBA {robot.data.year} Archive
                      </span>
                    </a>
                  )}

                  {robot.data.videoUrl && (
                    <a
                      href={robot.data.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-zinc-200 bg-white p-4 transition hover:border-[#FB0102]"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-black">
                        <span>Video Reveal / Feature</span>
                        <Youtube className="h-4 w-4 text-[#FB0102]" />
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        Watch {robot.data.year} robot reveal, recap, or Behind the Bumpers feature.
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#FB0102] uppercase">
                        Watch Video
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  )}

                  {robot.data.cadUrl && (
                    <a
                      href={robot.data.cadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-zinc-200 bg-white p-4 transition hover:border-black"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-black">
                        <span>Public CAD Archive</span>
                        <Box className="h-4 w-4 text-zinc-500 group-hover:text-black" />
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        3D CAD release for {robot.data.year} {robot.data.game}.
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#FB0102] uppercase">
                        Open CAD
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Linked Build Season Blog Entries */}
          {linkedPosts.length > 0 && (
            <div className="border-t border-zinc-200 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-2xl text-black">
                  {robot.data.year} BUILD SEASON BLOG
                </h2>
                <Link
                  to="/blog"
                  className="font-mono text-xs font-semibold text-[#FB0102] hover:underline"
                >
                  All Blog Entries →
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {linkedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-5 transition hover:border-black"
                  >
                    <div>
                      <div className="font-mono text-[11px] text-zinc-500">{post.data.date}</div>
                      <h3 className="mt-1.5 font-display text-base text-black group-hover:text-[#FB0102]">
                        {post.data.title}
                      </h3>
                      {post.data.summary && (
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                          {post.data.summary}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-block font-mono text-[11px] font-semibold text-[#FB0102]">
                      Read Entry →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Photo Gallery — only render when there are multiple distinct photos */}
          {gallery.length > 1 && (
            <div className="border-t border-zinc-200 pt-12">
              <h2 className="font-display text-2xl text-black">GALLERY</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {gallery.map((imgSrc, idx) => (
                  <div
                    key={`${imgSrc}-${idx}`}
                    className="overflow-hidden border border-zinc-200 bg-black"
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

          {/* Drive Team, Leadership, Student & Mentor Contributors */}
          <div className="border-t border-zinc-200 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-black">SEASON CONTRIBUTORS</h2>
              <Link
                to="/membership"
                className="font-mono text-xs font-semibold text-[#FB0102] hover:underline"
              >
                Full Team Membership Directory →
              </Link>
            </div>

            {contributors.length > 0 ? (
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="border border-zinc-200 bg-zinc-50 p-5">
                  <h3 className="font-mono text-xs font-bold tracking-widest text-[#FB0102] uppercase">
                    Drive Team &amp; Student Leadership
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {leadContributors.map((person) => (
                      <li key={person.slug}>
                        <Link
                          to={`/membership/${person.slug}`}
                          className="font-semibold text-black hover:text-[#FB0102] hover:underline"
                        >
                          {person.name}
                        </Link>
                        <span className="ml-1.5 text-xs text-zinc-500">({person.latestRole})</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-zinc-200 bg-zinc-50 p-5">
                  <h3 className="font-mono text-xs font-bold tracking-widest text-zinc-600 uppercase">
                    Student Contributors
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {memberContributors.map((person) => (
                      <Link
                        key={person.slug}
                        to={`/membership/${person.slug}`}
                        className="rounded-sm border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 transition hover:border-[#FB0102] hover:text-[#FB0102]"
                      >
                        {person.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border border-zinc-200 bg-zinc-50 p-5">
                  <h3 className="font-mono text-xs font-bold tracking-widest text-[#B54B4B] uppercase">
                    Mentors &amp; Advisors
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {mentorContributors.map((person) => (
                      <li key={person.slug}>
                        <Link
                          to={`/membership/${person.slug}`}
                          className="font-semibold text-black hover:text-[#FB0102] hover:underline"
                        >
                          {person.name}
                        </Link>
                        <span className="ml-1.5 text-xs text-zinc-500">({person.latestRole})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="mt-6 border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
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
