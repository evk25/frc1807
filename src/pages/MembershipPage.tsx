import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import {
  ExternalLink,
  Cpu,
  Users,
  GraduationCap,
  Shield,
  History,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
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
  const badgeColor =
    accent === 'mentor'
      ? 'bg-zinc-100 text-zinc-700 border-zinc-200'
      : 'bg-[#FB0102]/10 text-[#FB0102] border-[#FB0102]/25';

  return (
    <article className="group relative flex flex-col justify-between border border-zinc-200 bg-white p-5 transition hover:border-black">
      <div>
        <div className="flex items-start gap-4">
          {person.headshot ? (
            <img
              src={person.headshot}
              alt={person.name}
              className="h-16 w-16 shrink-0 rounded-sm border border-zinc-200 object-cover object-top"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-zinc-200 bg-zinc-100 font-display text-lg text-zinc-600">
              {getInitials(person.name)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate text-base font-bold text-black">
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
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] ${badgeColor}`}>
                {person.subteam}
              </span>
              {(person.gradYear || person.since) && (
                <span className="font-mono text-[10px] text-zinc-500">
                  {person.gradYear || person.since}
                </span>
              )}
            </div>
          </div>
        </div>

        {person.bio && (
          <p className="mt-4 text-xs leading-relaxed text-zinc-600">{person.bio}</p>
        )}
      </div>

      {((person.links && person.links.length > 0) ||
        (person.projects && person.projects.length > 0)) && (
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-3">
          {person.projects?.map((proj) =>
            proj.robotSlug ? (
              <Link
                key={proj.label}
                to={`/robots/${encodeURIComponent(proj.robotSlug)}`}
                className="inline-flex items-center gap-1 rounded-sm bg-zinc-100 px-2 py-1 font-mono text-[10px] text-zinc-700 transition hover:bg-[#FB0102] hover:text-white"
              >
                <Cpu className="h-3 w-3 text-[#FB0102]" />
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
              className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 hover:text-black"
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

  // Build complete past season list from (latestSeason.year - 1) down to 2006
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
  // Ordered alphabetical list of general members (no subteam filter)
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
    <div className="bg-white text-zinc-900">
      <PageHero
        image="/images/media/media_06.jpg"
        imageAlt="Redbird Robotics Team 1807 students, mentors, and supporters in the competition stands"
        imagePosition="object-[center_35%]"
        title="MEMBERSHIP"
        subtitle="Student captains, general members, and mentors representing Allentown High School in the FIRST Robotics Competition. Select any member to view their profile."
      />

      {/* 1. DEFAULT CONDENSED DROPDOWN TO VIEW MENTORS */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-zinc-200 bg-white">
            <button
              type="button"
              onClick={() => setMentorsOpen((v) => !v)}
              aria-expanded={mentorsOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-zinc-50 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <GraduationCap className="h-5 w-5 shrink-0 text-[#FB0102]" />
                <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-display text-base text-black sm:text-xl">
                    MENTORS &amp; ADVISORS
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 sm:text-xs">
                    {latestMentors.length} Active Mentors
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                <span className="hidden sm:inline">{mentorsOpen ? 'Hide' : 'View Mentors'}</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform duration-200 ${
                    mentorsOpen ? 'rotate-180 text-[#FB0102]' : ''
                  }`}
                />
              </div>
            </button>

            {mentorsOpen && (
              <div className="border-t border-zinc-200 bg-zinc-50 p-6">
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

      {/* 2. STUDENT LEADERSHIP (IMMEDIATELY SHOWN) */}
      <section className="border-b border-zinc-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-black">STUDENT LEADERSHIP</h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestLeads.map((lead) => (
              <RichPersonCard key={lead.name} person={lead} accent="leadership" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. GENERAL MEMBERS (CLEAN ORDERED LIST, NO SUBTEAM FILTER) */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-black">
            GENERAL MEMBERS ({latestGeneral.length})
          </h2>

          <div className="mt-8 overflow-hidden border border-zinc-200 bg-zinc-200">
            <ol className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
              {latestGeneral.map((member, index) => (
                <li
                  key={`${member.name}-${member.subteam}`}
                  className="flex items-center justify-between gap-3 bg-white px-4 py-3.5 transition hover:bg-zinc-50 sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-6 shrink-0 font-mono text-xs text-zinc-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Link
                      to={`/membership/${slugifyMemberName(member.name)}`}
                      className="truncate text-sm font-semibold text-black transition hover:text-[#FB0102] hover:underline"
                    >
                      {member.name}
                    </Link>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-zinc-500">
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

      {/* 4. PAST MEMBERSHIP ARCHIVE DROPDOWNS FOR EVERY YEAR (2025–2026 BACK TO 2005–2006) */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl text-black">
              PAST LEADERSHIP &amp; MEMBERSHIP
            </h2>
          </div>

          <div className="mt-8 space-y-2.5">
            {allPastArchiveSeasons.map((entry) => {
              const isOpen = Boolean(openPastSeasons[entry.slug]);
              const doc = entry.doc;
              const leads = doc?.data.members.filter((m) => m.category === 'leadership') ?? [];
              const members = doc?.data.members.filter((m) => m.category === 'member') ?? [];
              const mentors = doc?.data.members.filter((m) => m.category === 'mentor') ?? [];

              return (
                <div
                  key={entry.slug}
                  className="border border-zinc-200 bg-zinc-50 transition hover:border-zinc-400"
                >
                  <button
                    type="button"
                    onClick={() => togglePastSeason(entry.slug)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-lg text-black">{entry.seasonLabel}</span>
                      {doc?.data.game && (
                        <span className="rounded-sm border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 uppercase">
                          {doc.data.game}
                        </span>
                      )}
                      {doc ? (
                        <span className="font-mono text-[11px] text-zinc-500">
                          {leads.length} Leadership · {members.length} Members
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-zinc-400">
                          Archive pending
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FB0102]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-zinc-200 bg-white px-5 py-5">
                      {doc ? (
                        <div className="grid gap-8 lg:grid-cols-12">
                          <div className="lg:col-span-6">
                            <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#FB0102] uppercase">
                              Leadership ({leads.length})
                            </h4>
                            <ul className="mt-3 divide-y divide-zinc-100 text-sm">
                              {leads.map((l) => (
                                <li
                                  key={`${entry.slug}-${l.name}`}
                                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                                >
                                  <div>
                                    <Link
                                      to={`/membership/${slugifyMemberName(l.name)}`}
                                      className="font-semibold text-black hover:text-[#FB0102] hover:underline"
                                    >
                                      {l.name}
                                    </Link>
                                    <span className="ml-2 text-xs text-zinc-500">— {l.role}</span>
                                  </div>
                                  <span className="font-mono text-[10px] text-zinc-400">
                                    {l.subteam}
                                    {l.gradYear ? ` · ${l.gradYear}` : ''}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-5 lg:col-span-6">
                            <div>
                              <h4 className="font-mono text-[11px] font-bold tracking-widest text-zinc-500 uppercase">
                                Members ({members.length})
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {members.map((m) => (
                                  <Link
                                    key={`${entry.slug}-${m.name}`}
                                    to={`/membership/${slugifyMemberName(m.name)}`}
                                    className="rounded-sm border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800 transition hover:border-[#FB0102] hover:text-[#FB0102]"
                                  >
                                    {m.name}
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {mentors.length > 0 && (
                              <div>
                                <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#B54B4B] uppercase">
                                  Mentors ({mentors.length})
                                </h4>
                                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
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
                        <p className="text-xs text-zinc-500">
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
