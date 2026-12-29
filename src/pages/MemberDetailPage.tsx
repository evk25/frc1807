import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Mail,
  Github,
  Globe,
  Calendar,
  Cpu,
  BookOpen,
  History,
  ArrowUpRight,
} from 'lucide-react';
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

function getLinkIcon(url: string, label: string) {
  const lower = `${label} ${url}`.toLowerCase();
  if (url.startsWith('mailto:') || lower.includes('email')) {
    return <Mail className="h-3.5 w-3.5 text-[#FB0102]" />;
  }
  if (lower.includes('github')) {
    return <Github className="h-3.5 w-3.5 text-[#FB0102]" />;
  }
  return <Globe className="h-3.5 w-3.5 text-[#B54B4B]" />;
}

export default function MemberDetailPage() {
  const { memberSlug } = useParams<{ memberSlug: string }>();
  const profile = memberSlug ? findMemberProfileBySlug(memberSlug) : undefined;

  if (!profile) {
    return <Navigate to="/membership" replace />;
  }

  const categoryLabel =
    profile.latestCategory === 'mentor'
      ? 'Mentor'
      : profile.latestCategory === 'leadership'
        ? 'Student Leadership'
        : 'Team Member';

  const badgeStyle =
    profile.latestCategory === 'mentor'
      ? 'bg-[#B54B4B]/20 text-[#fca5a5] border-[#B54B4B]/40'
      : profile.latestCategory === 'leadership'
        ? 'bg-[#FB0102]/15 text-[#FB0102] border-[#FB0102]/35'
        : 'bg-white/10 text-zinc-300 border-white/15';

  return (
    <div className="bg-white text-zinc-900">
      {/* Header / Profile Hero */}
      <section className="border-b border-white/10 bg-black bg-engineering-grid py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FB0102]" />
            Back to Membership
          </Link>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start">
            {/* Portrait Headshot or Monogram */}
            {profile.headshot ? (
              <img
                src={profile.headshot}
                alt={profile.name}
                className="h-36 w-36 shrink-0 rounded-sm border border-white/20 object-cover object-top sm:h-44 sm:w-44"
              />
            ) : (
              <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-zinc-950 font-display text-4xl text-zinc-300 sm:h-44 sm:w-44">
                {getInitials(profile.name)}
              </div>
            )}

            {/* Profile Identity & Bio */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs tracking-[0.2em] text-[#FB0102] uppercase">
                  {categoryLabel}
                </span>
                <span className={`rounded-sm border px-2.5 py-0.5 font-mono text-[11px] ${badgeStyle}`}>
                  {profile.latestSubteam}
                </span>
                {(profile.gradYear || profile.since) && (
                  <span className="font-mono text-xs text-zinc-400">
                    · {profile.gradYear || profile.since}
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-[#B54B4B]">
                {profile.latestRole}
              </p>

              {profile.bio && (
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {profile.bio}
                </p>
              )}

              {/* External Links */}
              {profile.links.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {profile.links.map((lnk) => (
                    <a
                      key={`${lnk.label}-${lnk.url}`}
                      href={lnk.url}
                      target={lnk.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-200 transition hover:border-white/40 hover:text-white"
                    >
                      {getLinkIcon(lnk.url, lnk.label)}
                      <span>{lnk.label}</span>
                      {!lnk.url.startsWith('mailto:') && (
                        <ExternalLink className="h-3 w-3 text-zinc-500" />
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Body */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Season & Subteam History */}
        <section>
          <h2 className="font-display text-2xl text-black sm:text-3xl">
            SEASON &amp; SUBTEAM HISTORY
          </h2>

          {/* Mobile stacked history cards */}
          <div className="mt-6 space-y-3 sm:hidden">
            {profile.seasons.map((s) => (
              <div
                key={`mobile-${s.year}-${s.role}-${s.subteam}`}
                className="border border-zinc-200 bg-zinc-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#FB0102]">{s.year}</span>
                  <span className="rounded-sm border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-700">
                    {s.subteam}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-black">{s.seasonLabel}</div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  {s.role}
                  {s.game ? ` · ${s.game}` : ''}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet full table */}
          <div className="mt-6 hidden overflow-x-auto border border-zinc-200 bg-white sm:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                  <th className="px-5 py-3.5">Year</th>
                  <th className="px-5 py-3.5">Season</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Subteam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {profile.seasons.map((s) => (
                  <tr
                    key={`${s.year}-${s.role}-${s.subteam}`}
                    className="transition hover:bg-zinc-50"
                  >
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#FB0102]">
                      {s.year}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-black">{s.seasonLabel}</div>
                      {s.game && (
                        <div className="font-mono text-[11px] text-zinc-500">{s.game}</div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-zinc-700">{s.role}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-sm border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700">
                        {s.subteam}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Participated Robots */}
        {profile.projects.length > 0 && (
          <section>
            <h2 className="font-display text-2xl text-black sm:text-3xl">
              PARTICIPATED ROBOTS
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profile.projects.map((proj) => {
                const matchedRobot = proj.robotSlug
                  ? robotsBySlug.get(proj.robotSlug)
                  : undefined;

                if (proj.robotSlug) {
                  return (
                    <Link
                      key={proj.robotSlug}
                      to={`/robots/${encodeURIComponent(proj.robotSlug)}`}
                      className="group flex flex-col overflow-hidden border border-zinc-200 bg-white transition hover:border-black"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                        {matchedRobot?.data.image ? (
                          <img
                            src={matchedRobot.data.image}
                            alt={`${matchedRobot.data.year} ${matchedRobot.data.game}`}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-engineering-grid p-4 text-center">
                            <span className="font-display text-2xl text-white">
                              {matchedRobot ? matchedRobot.data.year : proj.label}
                            </span>
                            {matchedRobot && (
                              <span className="mt-1 font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                                {matchedRobot.data.game}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-[#FB0102]">
                              {matchedRobot ? matchedRobot.data.year : 'Robot'}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-black" />
                          </div>
                          <h3 className="mt-1 font-display text-lg text-black">
                            {matchedRobot ? matchedRobot.data.game : proj.label}
                          </h3>
                          {matchedRobot?.data.tagline && (
                            <p className="mt-1.5 line-clamp-2 text-xs text-zinc-600">
                              {matchedRobot.data.tagline}
                            </p>
                          )}
                        </div>

                        {matchedRobot && (
                          <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 font-mono text-[11px] text-zinc-500">
                            <span>Record: {matchedRobot.data.record}</span>
                            <span className="text-zinc-700">{matchedRobot.data.districtRank}</span>
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                }

                return (
                  <a
                    key={proj.label}
                    href={proj.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between border border-zinc-200 bg-white p-5 transition hover:border-black"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#B54B4B] uppercase">Project</span>
                      <ExternalLink className="h-4 w-4 text-zinc-400 transition group-hover:text-black" />
                    </div>
                    <h3 className="mt-2 font-display text-lg text-black">{proj.label}</h3>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Blog Entries & Technical Notes */}
        {profile.blogEntries.length > 0 && (
          <section>
            <h2 className="font-display text-2xl text-black sm:text-3xl">
              BLOG ENTRIES &amp; TECHNICAL NOTES
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {profile.blogEntries.map((entry) => (
                <article
                  key={`${entry.title}-${entry.date}`}
                  className="flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-6 transition hover:border-black"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                      <Calendar className="h-3.5 w-3.5 text-[#FB0102]" />
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-black">{entry.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                      {entry.summary}
                    </p>
                  </div>

                  {entry.url && (
                    <div className="mt-5 border-t border-zinc-200 pt-3">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FB0102] hover:underline"
                      >
                        Read full note
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
