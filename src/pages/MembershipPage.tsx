import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { ChevronDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  loadInitialMembershipSeasons,
  slugifyMemberName,
  type MemberRecord,
  type MembershipSeasonDoc,
} from '../lib/markdown';

const seasons = loadInitialMembershipSeasons();

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

function RichPersonCard({
  person,
  accent,
}: {
  person: MemberRecord;
  accent: 'mentor' | 'leadership';
}) {
  const profileUrl = `/membership/${slugifyMemberName(person.name)}`;
  const leftBar = accent === 'mentor' ? 'border-l-[#1f1f1f]' : 'border-l-[#FB0102]';

  return (
    <article
      className={`group relative flex flex-col justify-between border border-[#e4e4e4] border-l-4 ${leftBar} bg-white p-5 transition hover:border-[#1f1f1f]`}
    >
      <div>
        <div className="flex items-start gap-4">
          {person.headshot ? (
            <img
              src={person.headshot}
              alt={person.name}
              className="h-16 w-16 shrink-0 border border-[#e4e4e4] object-cover object-top"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#e4e4e4] bg-[#f7f7f7] font-display text-base text-[#525252]">
              {getInitials(person.name)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate text-base font-bold text-[#1f1f1f]">
                <Link
                  to={profileUrl}
                  className="transition group-hover:text-[#FB0102] after:absolute after:inset-0 focus:outline-none"
                >
                  {person.name}
                </Link>
              </h3>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:text-[#FB0102]" />
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#FB0102]">{person.role}</div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#525252]">
              <span>{person.subteam}</span>
              {(person.gradYear || person.since) && (
                <>
                  <span className="text-zinc-300">·</span>
                  <span>{person.gradYear || person.since}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {person.bio && (
          <p className="mt-4 text-sm leading-relaxed text-[#525252]">{person.bio}</p>
        )}
      </div>

      {((person.links && person.links.length > 0) ||
        (person.projects && person.projects.length > 0)) && (
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-[#e4e4e4] pt-3">
          {person.projects?.map((proj) =>
            proj.robotSlug ? (
              <Link
                key={proj.label}
                to={`/robots/${encodeURIComponent(proj.robotSlug)}`}
                className="border border-[#e4e4e4] bg-[#f7f7f7] px-2.5 py-0.5 text-[11px] font-medium text-[#1f1f1f] transition hover:border-[#FB0102] hover:text-[#FB0102]"
              >
                {proj.label}
              </Link>
            ) : null
          )}
          {person.links?.map((lnk) => (
            <a
              key={lnk.label}
              href={lnk.url}
              target={lnk.url.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#525252] hover:text-[#1f1f1f]"
            >
              <ExternalLink className="h-3 w-3 text-[#B54B4B]" />
              {lnk.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

interface ArchiveSeasonEntry {
  year: number;
  seasonLabel: string;
  slug: string;
  doc?: MembershipSeasonDoc;
}

export default function MembershipPage() {
  const [mentorsOpen, setMentorsOpen] = useState(false);
  const [openPastSeasons, setOpenPastSeasons] = useState<Record<string, boolean>>({});

  const sortedSeasons = useMemo(
    () => [...seasons].sort((a, b) => b.data.year - a.data.year),
    []
  );

  const latestSeason = sortedSeasons[0];

  const allPastArchiveSeasons: ArchiveSeasonEntry[] = useMemo(() => {
    const startYear = (latestSeason?.data.year ?? 2027) - 1;
    const byYear = new Map(sortedSeasons.map((s) => [s.data.year, s]));
    const list: ArchiveSeasonEntry[] = [];
    for (let yr = startYear; yr >= 2006; yr--) {
      const existing = byYear.get(yr);
      list.push({
        year: yr,
        seasonLabel: existing?.data.seasonLabel || `${yr - 1}–${yr} Season`,
        slug: existing?.slug || `${yr - 1}-${yr}`,
        doc: existing,
      });
    }
    return list;
  }, [sortedSeasons, latestSeason]);

  if (!latestSeason) return null;

  const latestMentors = latestSeason.data.members.filter((m) => m.category === 'mentor');
  const latestLeads = latestSeason.data.members.filter((m) => m.category === 'leadership');
  const latestGeneral = [...latestSeason.data.members.filter((m) => m.category === 'member')].sort(
    (a, b) => a.name.localeCompare(b.name)
  );

  function togglePastSeason(slug: string) {
    setOpenPastSeasons((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  }

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        image="/images/team1807/membership-hero.jpg"
        imageAlt="Redbird Robotics Team 1807 students and mentors cheering in the stands at Allentown High School"
        imagePosition="object-[center_68%]"
        title="MEMBERSHIP"
        subtitle="Student captains, general members, and mentors representing Allentown High School in the FIRST Robotics Competition. Select any member to view their profile."
      />

      {/* 1. DEFAULT CONDENSED DROPDOWN TO VIEW MENTORS */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-8">
        <div className="container-editorial">
          <div className="border border-[#e4e4e4] bg-white">
            <button
              type="button"
              onClick={() => setMentorsOpen((v) => !v)}
              aria-expanded={mentorsOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#f7f7f7] sm:px-6"
            >
              <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-3">
                <span className="text-base font-bold text-[#1f1f1f] sm:text-lg">
                  Mentors &amp; Advisors
                </span>
                <span className="text-xs font-medium text-[#525252]">
                  {latestMentors.length} Active Mentors
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#525252] uppercase">
                <span className="hidden sm:inline">{mentorsOpen ? 'Hide' : 'View Mentors'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mentorsOpen ? 'rotate-180 text-[#FB0102]' : ''
                  }`}
                />
              </div>
            </button>

            {mentorsOpen && (
              <div className="border-t border-[#e4e4e4] bg-[#f7f7f7] p-6">
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {latestMentors.map((mentor) => (
                    <RichPersonCard key={mentor.name} person={mentor} accent="mentor" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. STUDENT LEADERSHIP */}
      <section className="border-b border-[#e4e4e4] bg-white py-16">
        <div className="container-editorial">
          <span className="eyebrow">{latestSeason.data.seasonLabel}</span>
          <h2 className="section-heading mt-1.5">Student Leadership</h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestLeads.map((lead) => (
              <RichPersonCard key={lead.name} person={lead} accent="leadership" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. GENERAL MEMBERS */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16">
        <div className="container-editorial">
          <span className="eyebrow">Active Roster</span>
          <h2 className="section-heading mt-1.5">General Members ({latestGeneral.length})</h2>

          <div className="mt-8 overflow-hidden border border-[#e4e4e4] bg-[#e4e4e4]">
            <ol className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
              {latestGeneral.map((member, index) => (
                <li
                  key={`${member.name}-${member.subteam}`}
                  className="flex items-center justify-between gap-3 bg-white px-4 py-3.5 transition hover:bg-[#f7f7f7] sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-6 shrink-0 text-xs font-medium text-zinc-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Link
                      to={`/membership/${slugifyMemberName(member.name)}`}
                      className="truncate text-sm font-semibold text-[#1f1f1f] transition hover:text-[#FB0102] hover:underline"
                    >
                      {member.name}
                    </Link>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-xs text-[#525252]">
                    <span>{member.subteam}</span>
                    {member.gradYear && (
                      <span className="text-zinc-400">
                        · {member.gradYear.replace('Class of ', "'")}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. PAST LEADERSHIP & MEMBERSHIP ARCHIVE */}
      <section className="bg-white py-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="eyebrow">Historical Directory</span>
            <h2 className="section-heading mt-1.5">Past Leadership &amp; Membership</h2>
          </div>

          <div className="mt-8 space-y-2">
            {allPastArchiveSeasons.map((entry) => {
              const isOpen = Boolean(openPastSeasons[entry.slug]);
              const doc = entry.doc;
              const leads = doc?.data.members.filter((m) => m.category === 'leadership') ?? [];
              const members = doc?.data.members.filter((m) => m.category === 'member') ?? [];
              const mentors = doc?.data.members.filter((m) => m.category === 'mentor') ?? [];

              return (
                <div
                  key={entry.slug}
                  className="border border-[#e4e4e4] bg-[#f7f7f7] transition hover:border-[#1f1f1f]"
                >
                  <button
                    type="button"
                    onClick={() => togglePastSeason(entry.slug)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-base font-bold text-[#1f1f1f]">
                        {entry.seasonLabel}
                      </span>
                      {doc?.data.game && (
                        <span className="border border-[#e4e4e4] bg-white px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#525252] uppercase">
                          {doc.data.game}
                        </span>
                      )}
                      {doc ? (
                        <span className="text-xs text-[#525252]">
                          {leads.length} Leadership · {members.length} Members
                        </span>
                      ) : (
                        <span className="text-xs text-zinc-400">Archive pending</span>
                      )}
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#525252] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FB0102]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#e4e4e4] bg-white px-5 py-5">
                      {doc ? (
                        <div className="grid gap-8 lg:grid-cols-12">
                          <div className="lg:col-span-6">
                            <h4 className="text-xs font-bold tracking-[0.12em] text-[#FB0102] uppercase">
                              Leadership ({leads.length})
                            </h4>
                            <ul className="mt-3 divide-y divide-[#e4e4e4] text-sm">
                              {leads.map((l) => (
                                <li
                                  key={`${entry.slug}-${l.name}`}
                                  className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                                >
                                  <div>
                                    <Link
                                      to={`/membership/${slugifyMemberName(l.name)}`}
                                      className="font-semibold text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                                    >
                                      {l.name}
                                    </Link>
                                    <span className="ml-2 text-xs text-[#525252]">— {l.role}</span>
                                  </div>
                                  <span className="text-xs text-zinc-500">
                                    {l.subteam}
                                    {l.gradYear ? ` · ${l.gradYear}` : ''}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-5 lg:col-span-6">
                            <div>
                              <h4 className="text-xs font-bold tracking-[0.12em] text-[#525252] uppercase">
                                Members ({members.length})
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {members.map((m) => (
                                  <Link
                                    key={`${entry.slug}-${m.name}`}
                                    to={`/membership/${slugifyMemberName(m.name)}`}
                                    className="border border-[#e4e4e4] bg-[#f7f7f7] px-2.5 py-1 text-xs font-medium text-[#1f1f1f] transition hover:border-[#FB0102] hover:text-[#FB0102]"
                                  >
                                    {m.name}
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {mentors.length > 0 && (
                              <div>
                                <h4 className="text-xs font-bold tracking-[0.12em] text-[#B54B4B] uppercase">
                                  Mentors ({mentors.length})
                                </h4>
                                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#525252]">
                                  {mentors.map((mt) => (
                                    <Link
                                      key={`${entry.slug}-mentor-${mt.name}`}
                                      to={`/membership/${slugifyMemberName(mt.name)}`}
                                      className="hover:text-[#FB0102] hover:underline"
                                    >
                                      {mt.name} ({mt.role})
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-[#525252]">
                          Past leadership and member records for the {entry.seasonLabel} will be
                          added to this archive in a future update.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
