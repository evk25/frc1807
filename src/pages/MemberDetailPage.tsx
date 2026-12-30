import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, ArrowUpRight, ChevronDown } from 'lucide-react';
import { findMemberProfileBySlug, loadInitialRobots } from '../lib/markdown';

const robots = loadInitialRobots();
const robotsBySlug = new Map(robots.map((r) => [r.slug, r]));

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function MemberDetailPage() {
  const { memberSlug } = useParams<{ memberSlug: string }>();
  const profile = memberSlug ? findMemberProfileBySlug(memberSlug) : undefined;

  const [seasonsOpen, setSeasonsOpen] = useState(true);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);

  if (!profile) {
    return <Navigate to="/membership" replace />;
  }

  const categoryLabel =
    profile.latestCategory === 'active-head-mentor' || profile.latestCategory === 'head-mentor'
      ? 'Head Mentor'
      : profile.latestCategory === 'active-mentor' || profile.latestCategory === 'mentor'
        ? 'Mentor'
        : profile.latestCategory === 'leadership'
          ? 'Student Leadership'
          : profile.latestCategory === 'drive-team'
            ? 'Drive Team'
            : 'Team Member';

  const seasonRobotSlugs = new Set(profile.seasons.map((s) => s.robotSlug).filter(Boolean));
  const extraProjects = profile.projects.filter(
    (p) => !p.robotSlug || !seasonRobotSlugs.has(p.robotSlug)
  );

  return (
    <div className="bg-white text-[#1f1f1f]">
      {/* Profile Header */}
      <section className="border-b border-white/10 bg-[#111111] py-12 text-white md:py-16">
        <div className="container-editorial">
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            Back to Membership
          </Link>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start">
            {profile.headshot ? (
              <img
                src={profile.headshot}
                alt={profile.name}
                className="h-36 w-36 shrink-0 border border-white/20 object-cover object-top sm:h-44 sm:w-44"
              />
            ) : (
              <div className="flex h-36 w-36 shrink-0 items-center justify-center border border-white/20 bg-[#1a1a1a] font-display text-4xl text-zinc-300 sm:h-44 sm:w-44">
                {getInitials(profile.name)}
              </div>
            )}

            <div className="min-w-0 flex-1 border-l-4 border-[#FB0102] pl-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                <span className="text-[#FB0102]">{categoryLabel}</span>
                <span>·</span>
                <span>{profile.latestSubteam}</span>
                {(profile.gradYear || profile.since) && (
                  <>
                    <span>·</span>
                    <span>{profile.gradYear || profile.since}</span>
                  </>
                )}
              </div>

              <h1 className="mt-2 text-3xl font-bold text-white sm:text-5xl">{profile.name}</h1>
              <p className="mt-1 text-base font-medium text-zinc-300">{profile.latestRole}</p>

              {profile.bio && (
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-zinc-300">
                  {profile.bio}
                </p>
              )}

              {profile.links.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {profile.links.map((lnk) => (
                    <a
                      key={`${lnk.label}-${lnk.url}`}
                      href={lnk.url}
                      target={lnk.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/25 px-3.5 py-2 text-xs font-semibold tracking-wider text-zinc-200 uppercase transition hover:border-white hover:bg-white hover:text-[#111111]"
                    >
                      <span>{lnk.label}</span>
                      {!lnk.url.startsWith('mailto:') && <ExternalLink className="h-3 w-3" />}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Body — Collapsible Dropdown Sections */}
      <div className="container-editorial space-y-5 py-12 sm:py-16">
        {/* 1. SEASONS & PARTICIPATED ROBOTS DROPDOWN */}
        <section className="border border-[#e4e4e4] bg-white">
          <button
            type="button"
            onClick={() => setSeasonsOpen((v) => !v)}
            aria-expanded={seasonsOpen}
            className="flex w-full items-center justify-between gap-4 bg-[#f7f7f7] px-5 py-4 text-left transition hover:bg-[#efefef] sm:px-6"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-lg font-bold text-[#1f1f1f] sm:text-xl">
                Seasons &amp; Participated Robots
              </h2>
              <span className="text-xs font-medium text-[#525252]">
                {profile.seasons.length} {profile.seasons.length === 1 ? 'Season' : 'Seasons'}
              </span>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#525252] transition-transform duration-200 ${
                seasonsOpen ? 'rotate-180 text-[#FB0102]' : ''
              }`}
            />
          </button>

          {seasonsOpen && (
            <div className="border-t border-[#e4e4e4] p-5 sm:p-6">
              {profile.seasons.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {profile.seasons.map((s) => {
                    const matchedRobot = s.robotSlug ? robotsBySlug.get(s.robotSlug) : undefined;

                    const cardInner = (
                      <>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
                          {matchedRobot?.data.image ? (
                            <img
                              src={matchedRobot.data.image}
                              alt={`${matchedRobot.data.year} ${matchedRobot.data.game}`}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-engineering-grid p-4 text-center">
                              <span className="font-display text-3xl text-white">{s.year}</span>
                              <span className="mt-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                                {matchedRobot?.data.game || s.seasonLabel}
                              </span>
                            </div>
                          )}

                          <div className="absolute top-0 left-0 bg-[#111111]/90 px-3 py-1 font-display text-xs tracking-wider text-white">
                            {s.year}
                          </div>

                          {matchedRobot && (
                            <div className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center bg-[#111111]/80 text-white transition group-hover:bg-[#FB0102]">
                              <ArrowUpRight className="h-4 w-4" />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col divide-y divide-[#e4e4e4] px-5 py-4 text-xs">
                          <div className="flex items-start justify-between gap-4 pb-3">
                            <span className="shrink-0 font-semibold tracking-wider text-zinc-500 uppercase">
                              Role
                            </span>
                            <span className="text-right font-semibold text-[#1f1f1f]">
                              {s.role || '—'}
                            </span>
                          </div>

                          <div className="flex items-start justify-between gap-4 py-3">
                            <span className="shrink-0 font-semibold tracking-wider text-zinc-500 uppercase">
                              Subteam
                            </span>
                            <span className="text-right font-semibold text-[#1f1f1f]">
                              {s.subteam || '—'}
                            </span>
                          </div>

                          {s.contributions && (
                            <p className="pt-3 text-xs leading-relaxed text-[#434343]">
                              {s.contributions}
                            </p>
                          )}
                        </div>
                      </>
                    );

                    if (matchedRobot) {
                      return (
                        <Link
                          key={`${s.year}-${s.role}-${s.subteam}`}
                          to={`/robots/${encodeURIComponent(matchedRobot.slug)}`}
                          className="group flex flex-col border border-[#e4e4e4] bg-white transition hover:border-[#1f1f1f]"
                        >
                          {cardInner}
                        </Link>
                      );
                    }

                    return (
                      <article
                        key={`${s.year}-${s.role}-${s.subteam}`}
                        className="flex flex-col border border-[#e4e4e4] bg-white"
                      >
                        {cardInner}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-[#525252]">No seasons listed yet.</p>
              )}
            </div>
          )}
        </section>

        {/* 2. PROJECTS DROPDOWN (ALWAYS SHOWN, EVEN IF EMPTY) */}
        <section className="border border-[#e4e4e4] bg-white">
          <button
            type="button"
            onClick={() => setProjectsOpen((v) => !v)}
            aria-expanded={projectsOpen}
            className="flex w-full items-center justify-between gap-4 bg-[#f7f7f7] px-5 py-4 text-left transition hover:bg-[#efefef] sm:px-6"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-lg font-bold text-[#1f1f1f] sm:text-xl">Projects</h2>
              <span className="text-xs font-medium text-[#525252]">
                {extraProjects.length} {extraProjects.length === 1 ? 'Project' : 'Projects'}
              </span>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#525252] transition-transform duration-200 ${
                projectsOpen ? 'rotate-180 text-[#FB0102]' : ''
              }`}
            />
          </button>

          {projectsOpen && (
            <div className="border-t border-[#e4e4e4] p-5 sm:p-6">
              {extraProjects.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {extraProjects.map((proj) =>
                    proj.robotSlug ? (
                      <Link
                        key={proj.robotSlug}
                        to={`/robots/${encodeURIComponent(proj.robotSlug)}`}
                        className="group flex items-center justify-between border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-5 transition hover:border-[#1f1f1f]"
                      >
                        <span className="text-sm font-bold text-[#1f1f1f]">{proj.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-[#1f1f1f]" />
                      </Link>
                    ) : (
                      <a
                        key={proj.label}
                        href={proj.url || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between border border-[#e4e4e4] border-l-4 border-l-[#1f1f1f] bg-[#f7f7f7] p-5 transition hover:border-[#1f1f1f]"
                      >
                        <span className="text-sm font-bold text-[#1f1f1f]">{proj.label}</span>
                        <ExternalLink className="h-4 w-4 text-zinc-400 transition group-hover:text-[#1f1f1f]" />
                      </a>
                    )
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#525252]">No additional projects listed yet.</p>
              )}
            </div>
          )}
        </section>

        {/* 3. BLOG ENTRIES DROPDOWN (ALWAYS SHOWN, EVEN IF EMPTY) */}
        <section className="border border-[#e4e4e4] bg-white">
          <button
            type="button"
            onClick={() => setBlogOpen((v) => !v)}
            aria-expanded={blogOpen}
            className="flex w-full items-center justify-between gap-4 bg-[#f7f7f7] px-5 py-4 text-left transition hover:bg-[#efefef] sm:px-6"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-lg font-bold text-[#1f1f1f] sm:text-xl">
                Blog Entries &amp; Technical Notes
              </h2>
              <span className="text-xs font-medium text-[#525252]">
                {profile.blogEntries.length}{' '}
                {profile.blogEntries.length === 1 ? 'Entry' : 'Entries'}
              </span>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#525252] transition-transform duration-200 ${
                blogOpen ? 'rotate-180 text-[#FB0102]' : ''
              }`}
            />
          </button>

          {blogOpen && (
            <div className="border-t border-[#e4e4e4] p-5 sm:p-6">
              {profile.blogEntries.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {profile.blogEntries.map((entry) => (
                    <article
                      key={`${entry.title}-${entry.date}`}
                      className="flex flex-col justify-between border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-6"
                    >
                      <div>
                        <div className="text-xs font-medium text-[#525252]">{entry.date}</div>
                        <h3 className="mt-2 text-lg font-bold text-[#1f1f1f]">{entry.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#434343]">
                          {entry.summary}
                        </p>
                      </div>

                      {entry.url && (
                        <div className="mt-5 border-t border-[#e4e4e4] pt-3">
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FB0102] uppercase hover:underline"
                          >
                            Read full note
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#525252]">No blog entries or technical notes yet.</p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
