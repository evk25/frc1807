import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, ArrowUpRight } from 'lucide-react';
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

  if (!profile) {
    return <Navigate to="/membership" replace />;
  }

  const categoryLabel =
    profile.latestCategory === 'mentor'
      ? 'Mentor'
      : profile.latestCategory === 'leadership'
        ? 'Student Leadership'
        : 'Team Member';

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

      {/* Main Profile Body */}
      <div className="container-editorial space-y-16 py-14 sm:py-16">
        {/* Season & Subteam History */}
        <section>
          <span className="eyebrow">Tenure</span>
          <h2 className="section-heading mt-1.5">Season &amp; Subteam History</h2>

          {/* Mobile stacked cards */}
          <div className="mt-6 space-y-3 sm:hidden">
            {profile.seasons.map((s) => (
              <div
                key={`mobile-${s.year}-${s.role}-${s.subteam}`}
                className="border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#FB0102]">{s.year}</span>
                  <span className="font-medium text-[#525252]">{s.subteam}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#1f1f1f]">{s.seasonLabel}</div>
                <div className="mt-0.5 text-xs text-[#525252]">
                  {s.role}
                  {s.game ? ` · ${s.game}` : ''}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="mt-6 hidden overflow-x-auto border border-[#e4e4e4] bg-white sm:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e4e4e4] bg-[#f7f7f7] text-xs font-bold tracking-wider text-[#525252] uppercase">
                  <th className="px-5 py-3.5">Year</th>
                  <th className="px-5 py-3.5">Season</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Subteam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e4e4]">
                {profile.seasons.map((s) => (
                  <tr
                    key={`${s.year}-${s.role}-${s.subteam}`}
                    className="transition hover:bg-[#f7f7f7]"
                  >
                    <td className="px-5 py-4 text-xs font-bold text-[#FB0102]">{s.year}</td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-[#1f1f1f]">{s.seasonLabel}</div>
                      {s.game && <div className="text-xs text-[#525252]">{s.game}</div>}
                    </td>
                    <td className="px-5 py-4 text-[#434343]">{s.role}</td>
                    <td className="px-5 py-4 text-xs font-medium text-[#1f1f1f]">{s.subteam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Participated Robots */}
        {profile.projects.length > 0 && (
          <section>
            <span className="eyebrow">Engineering Portfolio</span>
            <h2 className="section-heading mt-1.5">Participated Robots</h2>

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
                      className="group flex flex-col border border-[#e4e4e4] bg-white transition hover:border-[#1f1f1f]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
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
                              <span className="mt-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                                {matchedRobot.data.game}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#FB0102]">
                              {matchedRobot ? matchedRobot.data.year : 'Robot'}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-[#1f1f1f]" />
                          </div>
                          <h3 className="mt-1 text-base font-bold text-[#1f1f1f]">
                            {matchedRobot
                              ? matchedRobot.data.name
                                ? `${matchedRobot.data.name} — ${matchedRobot.data.game}`
                                : matchedRobot.data.game
                              : proj.label}
                          </h3>
                          {matchedRobot?.data.tagline && (
                            <p className="mt-1.5 line-clamp-2 text-xs text-[#525252]">
                              {matchedRobot.data.tagline}
                            </p>
                          )}
                        </div>

                        {matchedRobot && (
                          <div className="mt-4 flex items-center justify-between border-t border-[#e4e4e4] pt-3 text-xs text-[#525252]">
                            <span>Record: {matchedRobot.data.record}</span>
                            <span className="font-medium text-[#1f1f1f]">
                              {matchedRobot.data.districtRank}
                            </span>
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
                    className="group flex flex-col justify-between border border-[#e4e4e4] bg-white p-5 transition hover:border-[#1f1f1f]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#B54B4B] uppercase">Project</span>
                      <ExternalLink className="h-4 w-4 text-zinc-400 transition group-hover:text-[#1f1f1f]" />
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#1f1f1f]">{proj.label}</h3>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Blog Entries & Technical Notes */}
        {profile.blogEntries.length > 0 && (
          <section>
            <span className="eyebrow">Writing</span>
            <h2 className="section-heading mt-1.5">Blog Entries &amp; Technical Notes</h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {profile.blogEntries.map((entry) => (
                <article
                  key={`${entry.title}-${entry.date}`}
                  className="flex flex-col justify-between border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-6"
                >
                  <div>
                    <div className="text-xs font-medium text-[#525252]">{entry.date}</div>
                    <h3 className="mt-2 text-lg font-bold text-[#1f1f1f]">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#434343]">{entry.summary}</p>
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
          </section>
        )}
      </div>
    </div>
  );
}
