import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { ArrowUpRight } from 'lucide-react';
import {
  loadInitialMembershipSeasons,
  slugifyMemberName,
  type MemberRecord,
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

/**
 * Large-portrait card inspired by FRC 5895 (Peddie Robotics)
 * Used for Mentors, Head Mentors, Student Leadership, and Drive Team.
 */
function PortraitPersonCard({
  person,
  variant,
}: {
  person: MemberRecord;
  variant: 'head-mentor' | 'mentor' | 'leadership' | 'drive-team';
}) {
  const profileUrl = `/membership/${slugifyMemberName(person.name)}`;
  const isHeadMentor = variant === 'head-mentor';
  const isMentor = isHeadMentor || variant === 'mentor';

  const cardSurface = isHeadMentor
    ? 'border-[#9e3f3f] bg-[#B54B4B] text-white hover:border-black'
    : 'border-[#e4e4e4] bg-white text-[#1f1f1f] hover:border-[#1f1f1f]';

  return (
    <article
      className={`group relative flex flex-col overflow-hidden border transition ${cardSurface}`}
    >
      {/* Large Top Portrait Photo */}
      <div
        className={`relative aspect-square w-full overflow-hidden ${
          isHeadMentor ? 'bg-[#8f3838]' : 'bg-[#f2f2f2]'
        }`}
      >
        {person.headshot ? (
          <img
            src={person.headshot}
            alt={person.name}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-engineering-grid">
            <span
              className={`font-display text-5xl tracking-wider ${
                isHeadMentor ? 'text-white/75' : 'text-zinc-400'
              }`}
            >
              {getInitials(person.name)}
            </span>
          </div>
        )}

        <div
          className={`absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center transition ${
            isHeadMentor
              ? 'bg-black/45 text-white group-hover:bg-black'
              : 'bg-black/65 text-white group-hover:bg-[#FB0102]'
          }`}
        >
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3
            className={`text-lg font-bold leading-snug ${
              isHeadMentor ? 'text-white' : 'text-[#1f1f1f]'
            }`}
          >
            <Link
              to={profileUrl}
              className={`transition after:absolute after:inset-0 focus:outline-none ${
                isHeadMentor ? 'group-hover:underline' : 'group-hover:text-[#FB0102]'
              }`}
            >
              {person.name}
            </Link>
          </h3>

          {person.role && (
            <div
              className={`mt-1 text-xs font-semibold ${
                isHeadMentor ? 'text-white/95' : 'text-[#FB0102]'
              }`}
            >
              {person.role}
            </div>
          )}

          {isMentor ? (
            /* Mentor fields: mentor since, subteams */
            <div
              className={`mt-2.5 space-y-1 text-xs ${
                isHeadMentor ? 'text-white/85' : 'text-[#525252]'
              }`}
            >
              {person.since && <div>{person.since}</div>}
              {person.subteam && (
                <div className={`font-medium ${isHeadMentor ? 'text-white' : 'text-[#1f1f1f]'}`}>
                  {person.subteam}
                </div>
              )}
            </div>
          ) : (
            /* Student Leadership & Drive Team fields: subteam · class year, then profile-bio */
            <>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs text-[#525252]">
                <span>{person.subteam}</span>
                {person.gradYear && (
                  <>
                    <span className="text-zinc-300">·</span>
                    <span>{person.gradYear}</span>
                  </>
                )}
              </div>
              {person.bio && (
                <p className="mt-3 text-xs leading-relaxed text-[#525252]">{person.bio}</p>
              )}
            </>
          )}
        </div>

        {/* Footer: Experience for Mentors, Season/Robot blocks for Leadership & Drive Team */}
        {isMentor ? (
          (person.seasonCount ?? 0) > 0 && (
            <div
              className={`relative z-10 mt-4 border-t pt-3 text-xs ${
                isHeadMentor ? 'border-white/20' : 'border-[#e4e4e4]'
              }`}
            >
              <span className={isHeadMentor ? 'text-white/85' : 'text-[#525252]'}>
                Experience:{' '}
                <strong className={isHeadMentor ? 'text-white' : 'text-[#1f1f1f]'}>
                  {person.seasonCount} {person.seasonCount === 1 ? 'season' : 'seasons'}
                </strong>
              </span>
            </div>
          )
        ) : (
          person.projects &&
          person.projects.length > 0 && (
            <div className="relative z-10 mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#e4e4e4] pt-3">
              {person.projects.map((proj) =>
                proj.robotSlug ? (
                  <Link
                    key={proj.label}
                    to={`/robots/${encodeURIComponent(proj.robotSlug)}`}
                    className="border border-[#e4e4e4] bg-[#f7f7f7] px-2 py-0.5 text-[11px] font-medium text-[#1f1f1f] transition hover:border-[#FB0102] hover:text-[#FB0102]"
                  >
                    {proj.label}
                  </Link>
                ) : null
              )}
            </div>
          )
        )}
      </div>
    </article>
  );
}

/**
 * Compact horizontal card with smaller headshot/initials — used for General Members.
 */
function CompactMemberCard({ person }: { person: MemberRecord }) {
  const profileUrl = `/membership/${slugifyMemberName(person.name)}`;

  return (
    <article className="group relative flex flex-col justify-between border border-[#e4e4e4] border-l-4 border-l-[#1f1f1f] bg-white p-4 transition hover:border-[#1f1f1f]">
      <div>
        <div className="flex items-start gap-3.5">
          {person.headshot ? (
            <img
              src={person.headshot}
              alt={person.name}
              className="h-14 w-14 shrink-0 border border-[#e4e4e4] object-cover object-top"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#e4e4e4] bg-[#f7f7f7] font-display text-sm text-[#525252]">
              {getInitials(person.name)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate text-sm font-bold text-[#1f1f1f]">
                <Link
                  to={profileUrl}
                  className="transition group-hover:text-[#FB0102] after:absolute after:inset-0 focus:outline-none"
                >
                  {person.name}
                </Link>
              </h3>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition group-hover:text-[#FB0102]" />
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#FB0102]">{person.role}</div>
            <div className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[11px] text-[#525252]">
              <span>{person.subteam}</span>
              {person.gradYear && (
                <>
                  <span className="text-zinc-300">·</span>
                  <span>{person.gradYear}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {person.bio && (
          <p className="mt-3 text-xs leading-relaxed text-[#525252]">{person.bio}</p>
        )}
      </div>
    </article>
  );
}

export default function MembershipPage() {
  const sortedSeasons = useMemo(
    () => [...seasons].sort((a, b) => b.data.year - a.data.year),
    []
  );

  const latestSeason = sortedSeasons[0];
  const pastSeasons = sortedSeasons.slice(1);

  if (!latestSeason) return null;

  const headMentors = latestSeason.data.members
    .filter((m) => m.category === 'active-head-mentor')
    .sort(
      (a, b) =>
        (b.activeMentorSeasonCount ?? 0) - (a.activeMentorSeasonCount ?? 0) ||
        (b.seasonCount ?? 0) - (a.seasonCount ?? 0) ||
        a.name.localeCompare(b.name)
    );

  const otherMentors = latestSeason.data.members
    .filter((m) => m.category === 'active-mentor')
    .sort(
      (a, b) =>
        (b.activeMentorSeasonCount ?? 0) - (a.activeMentorSeasonCount ?? 0) ||
        (b.seasonCount ?? 0) - (a.seasonCount ?? 0) ||
        a.name.localeCompare(b.name)
    );

  const latestLeads = latestSeason.data.members.filter((m) => m.category === 'leadership');
  const latestDriveTeam = latestSeason.data.members.filter((m) => m.category === 'drive-team');
  const latestGeneral = [...latestSeason.data.members.filter((m) => m.category === 'member')].sort(
    (a, b) => a.name.localeCompare(b.name)
  );

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        image="/images/team1807/membership-hero.jpg"
        imageAlt="Redbird Robotics Team 1807 students and mentors cheering in the stands at Allentown High School"
        imagePosition="object-bottom"
        title="MEMBERSHIP"
        subtitle="Student captains, drive team, general members, and mentors representing Allentown High School in the FIRST Robotics Competition. Select any member to view their profile."
      />

      {/* 1. CURRENT MENTORS (HEAD MENTORS SEPARATED, SORTED BY ACTIVE MENTOR SEASONS) */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16">
        <div className="container-editorial">
          <h2 className="section-heading">Current Mentors</h2>

          {/* Head Mentor(s) */}
          {headMentors.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {headMentors.map((mentor) => (
                <PortraitPersonCard key={mentor.name} person={mentor} variant="head-mentor" />
              ))}
            </div>
          )}

          {/* Other Mentors sorted by active mentor seasons descending */}
          {otherMentors.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {otherMentors.map((mentor) => (
                <PortraitPersonCard key={mentor.name} person={mentor} variant="mentor" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. STUDENT LEADERSHIP */}
      <section className="border-b border-[#e4e4e4] bg-white py-16">
        <div className="container-editorial">
          <h2 className="section-heading">Student Leadership</h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestLeads.map((lead) => (
              <PortraitPersonCard key={lead.name} person={lead} variant="leadership" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. DRIVE TEAM (BELOW LEADERSHIP, ABOVE GENERAL MEMBERS) */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16">
        <div className="container-editorial">
          <h2 className="section-heading">Drive Team</h2>

          {latestDriveTeam.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {latestDriveTeam.map((member) => (
                <PortraitPersonCard key={member.name} person={member} variant="drive-team" />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#525252]">
              Drive Team assignments for this season will be posted here.
            </p>
          )}
        </div>
      </section>

      {/* 4. GENERAL MEMBERS (COMPACT HORIZONTAL CARDS WITH SMALLER HEADSHOTS) */}
      <section className="border-b border-[#e4e4e4] bg-white py-16">
        <div className="container-editorial">
          <h2 className="section-heading">General Members ({latestGeneral.length})</h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestGeneral.map((member) => (
              <CompactMemberCard key={`${member.name}-${member.subteam}`} person={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PAST SEASONS (NO DROPDOWNS; LEADERSHIP, DRIVE TEAM, MEMBERS, MENTORS) */}
      {pastSeasons.length > 0 && (
        <section className="bg-[#f7f7f7] py-16">
          <div className="container-editorial">
            <h2 className="section-heading">Past Seasons</h2>

            <div className="mt-10 space-y-8">
              {pastSeasons.map((doc) => {
                const leads = doc.data.members.filter((m) => m.category === 'leadership');
                const driveTeam = doc.data.members.filter((m) => m.category === 'drive-team');
                const members = doc.data.members
                  .filter((m) => m.category === 'member')
                  .sort((a, b) => a.name.localeCompare(b.name));
                const mentors = doc.data.members
                  .filter(
                    (m) =>
                      m.category === 'active-head-mentor' ||
                      m.category === 'active-mentor' ||
                      m.category === 'head-mentor' ||
                      m.category === 'mentor'
                  )
                  .sort((a, b) => {
                    const aHead =
                      a.category === 'active-head-mentor' || a.category === 'head-mentor' ? 0 : 1;
                    const bHead =
                      b.category === 'active-head-mentor' || b.category === 'head-mentor' ? 0 : 1;
                    if (aHead !== bHead) return aHead - bHead;
                    return a.name.localeCompare(b.name);
                  });

                return (
                  <div
                    key={doc.slug}
                    className="border border-[#e4e4e4] border-t-4 border-t-[#1f1f1f] bg-white p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#e4e4e4] pb-4">
                      <h3 className="text-xl font-bold text-[#1f1f1f]">{doc.data.seasonLabel}</h3>
                      {doc.data.game && (
                        <span className="text-xs font-bold tracking-[0.12em] text-[#B54B4B] uppercase">
                          {doc.data.game}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 grid gap-8 md:grid-cols-3">
                      <div>
                        <h4 className="text-xs font-bold tracking-[0.12em] text-[#FB0102] uppercase">
                          Leadership ({leads.length})
                        </h4>
                        {leads.length > 0 ? (
                          <ul className="mt-3 space-y-2 text-sm">
                            {leads.map((l) => (
                              <li key={`${doc.slug}-lead-${l.name}`}>
                                <Link
                                  to={`/membership/${slugifyMemberName(l.name)}`}
                                  className="font-semibold text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                                >
                                  {l.name}
                                </Link>
                                {l.role && (
                                  <span className="ml-1.5 text-xs text-[#525252]">— {l.role}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-xs text-zinc-400">—</p>
                        )}

                        {driveTeam.length > 0 && (
                          <div className="mt-5">
                            <h4 className="text-xs font-bold tracking-[0.12em] text-[#1f1f1f] uppercase">
                              Drive Team ({driveTeam.length})
                            </h4>
                            <ul className="mt-2 space-y-1.5 text-sm">
                              {driveTeam.map((d) => (
                                <li key={`${doc.slug}-dt-${d.name}`}>
                                  <Link
                                    to={`/membership/${slugifyMemberName(d.name)}`}
                                    className="font-semibold text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                                  >
                                    {d.name}
                                  </Link>
                                  {d.role && (
                                    <span className="ml-1.5 text-xs text-[#525252]">
                                      — {d.role}
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="text-xs font-bold tracking-[0.12em] text-[#525252] uppercase">
                          Members ({members.length})
                        </h4>
                        {members.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {members.map((m) => (
                              <Link
                                key={`${doc.slug}-mem-${m.name}`}
                                to={`/membership/${slugifyMemberName(m.name)}`}
                                className="border border-[#e4e4e4] bg-[#f7f7f7] px-2.5 py-1 text-xs font-medium text-[#1f1f1f] transition hover:border-[#FB0102] hover:text-[#FB0102]"
                              >
                                {m.name}
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-2 text-xs text-zinc-400">—</p>
                        )}
                      </div>

                      <div>
                        <h4 className="text-xs font-bold tracking-[0.12em] text-[#B54B4B] uppercase">
                          Mentors ({mentors.length})
                        </h4>
                        {mentors.length > 0 ? (
                          <ul className="mt-3 space-y-1.5 text-sm">
                            {mentors.map((mt) => (
                              <li key={`${doc.slug}-mentor-${mt.name}`}>
                                <Link
                                  to={`/membership/${slugifyMemberName(mt.name)}`}
                                  className="font-medium text-[#1f1f1f] hover:text-[#FB0102] hover:underline"
                                >
                                  {mt.name}
                                </Link>
                                {mt.role && (
                                  <span className="ml-1.5 text-xs text-[#525252]">
                                    ({mt.role})
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-xs text-zinc-400">—</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
