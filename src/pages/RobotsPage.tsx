import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';
import { Trophy, ArrowRight, Award } from 'lucide-react';
import { loadInitialRobots } from '../lib/markdown';

const robots = loadInitialRobots();
const latestRobot = robots[0];
const pastRobots = robots.slice(1);

function nonBannerAwards(
  banners: Array<{ title: string; event: string }>,
  awards: string[]
): string[] {
  const bannerPrefixes = banners.map((b) =>
    `${b.title} — ${b.event}`.toLowerCase().trim()
  );
  return awards.filter((aw) => {
    const norm = aw.toLowerCase().trim();
    return !bannerPrefixes.some((bp) => norm === bp || norm.startsWith(bp));
  });
}

export default function RobotsPage() {
  return (
    <div className="bg-white text-zinc-900">
      <PageHero
        image="/images/team1807/wp_18.jpg"
        imageAlt="FRC Team 1807 competition robot on the arena field"
        imagePosition="object-[center_45%]"
        title="OUR ROBOTS"
        subtitle="Every competition robot engineered, machined, and programmed by Redbird Robotics Team 1807 since our founding in 2006."
      />

      {/* 1. MOST RECENT ROBOT — LARGE, FULL-WIDTH PRESENTATION */}
      {latestRobot && (
        <section className="border-b border-zinc-200 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <article className="overflow-hidden border border-zinc-200 bg-zinc-50 shadow-sm lg:grid lg:grid-cols-12">
              <div className="bg-black lg:col-span-7">
                <img
                  src={latestRobot.data.image || assetUrl('/images/robots/robot-2026.jpeg')}
                  alt={`FRC 1807 ${latestRobot.data.year} ${latestRobot.data.name}`}
                  className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[420px]"
                />
              </div>

              <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="font-mono text-xs font-semibold tracking-widest text-[#B54B4B] uppercase">
                    {latestRobot.data.year} · {latestRobot.data.game}
                  </div>
                  <h2 className="mt-2 font-display text-3xl text-black sm:text-4xl">
                    {latestRobot.data.name || `${latestRobot.data.year} ${latestRobot.data.game}`}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {latestRobot.data.tagline}
                  </p>

                  {/* Stats Strip */}
                  <div className="mt-6 grid grid-cols-3 divide-x divide-zinc-200 border border-zinc-200 bg-zinc-50 py-3.5 text-center">
                    <div className="px-1.5">
                      <div className="font-display text-sm text-black sm:text-base">
                        {latestRobot.data.record}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 uppercase">Record</div>
                    </div>
                    <div className="px-1.5">
                      <div className="font-display text-sm text-black sm:text-base">
                        {latestRobot.data.districtRank}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 uppercase">Ranking</div>
                    </div>
                    <div className="px-1.5">
                      <div className="font-display text-sm text-[#FB0102] sm:text-base">
                        {latestRobot.data.awards.length}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 uppercase">Awards</div>
                    </div>
                  </div>

                  {/* Awards & Banners */}
                  {(latestRobot.data.banners.length > 0 || latestRobot.data.awards.length > 0) && (
                    <ul className="mt-6 space-y-2 border-t border-zinc-200 pt-5 text-xs text-zinc-700">
                      {latestRobot.data.banners.map((b) => (
                        <li
                          key={`${b.title}-${b.event}`}
                          className="flex items-start gap-2 font-semibold text-[#0F4BCB]"
                        >
                          <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            {b.title} — {b.event}
                          </span>
                        </li>
                      ))}
                      {nonBannerAwards(latestRobot.data.banners, latestRobot.data.awards).map(
                        (aw, i) => (
                          <li key={`${aw}-${i}`} className="flex items-start gap-2">
                            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FB0102]" />
                            <span>{aw}</span>
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    to={`/robots/${latestRobot.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#FB0102] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102]"
                  >
                    {latestRobot.data.name ? `Check Out ${latestRobot.data.name}` : 'Check It Out'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* 2. PREVIOUS ROBOTS ARCHIVE (2025 BACK TO 2006) */}
      <section className="bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl text-black">PREVIOUS ROBOTS (2006–2025)</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastRobots.map((robot) => {
              const hasBanner = robot.data.banners.length > 0;
              return (
                <article
                  key={robot.slug}
                  className="group flex flex-col overflow-hidden border border-zinc-200 bg-white shadow-xs transition hover:border-black"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    {robot.data.image ? (
                      <img
                        src={robot.data.image}
                        alt={`FRC 1807 ${robot.data.year} ${robot.data.game}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-engineering-grid p-6 text-center">
                        <img
                          src={assetUrl('/brand/logo-dark-bg.png')}
                          alt="FRC 1807"
                          className="h-14 w-auto opacity-35"
                        />
                        <div className="mt-4 font-display text-3xl tracking-wider text-white">
                          {robot.data.year}
                        </div>
                        <div className="mt-1 font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                          {robot.data.game}
                        </div>
                      </div>
                    )}

                    <div className="absolute top-3 left-3 rounded-sm bg-black/85 px-2.5 py-1 font-display text-sm tracking-wider text-white">
                      {robot.data.year}
                    </div>

                    {hasBanner && (
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-sm bg-[#0F4BCB] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white uppercase shadow">
                        <Trophy className="h-3 w-3" />
                        Blue Banner
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                        <span>Record: {robot.data.record}</span>
                        <span>{robot.data.districtRank}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl text-black">
                        {robot.data.name
                          ? `${robot.data.year} ${robot.data.name} — ${robot.data.game}`
                          : `${robot.data.year} ${robot.data.game}`}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                        {robot.data.seasonSummary || robot.data.tagline}
                      </p>

                      {(() => {
                        const otherAwards = nonBannerAwards(robot.data.banners, robot.data.awards);
                        const maxOther = Math.max(0, 3 - robot.data.banners.length);
                        const shownOther = otherAwards.slice(0, maxOther);
                        const remaining = otherAwards.length - shownOther.length;
                        if (robot.data.banners.length === 0 && otherAwards.length === 0) return null;
                        return (
                          <ul className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs text-zinc-700">
                            {robot.data.banners.map((b) => (
                              <li
                                key={`${b.title}-${b.event}`}
                                className="flex items-start gap-2 font-semibold text-[#0F4BCB]"
                              >
                                <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <span>
                                  {b.title} — {b.event}
                                </span>
                              </li>
                            ))}
                            {shownOther.map((aw, i) => (
                              <li key={`${aw}-${i}`} className="flex items-start gap-2">
                                <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FB0102]" />
                                <span className="line-clamp-2">{aw}</span>
                              </li>
                            ))}
                            {remaining > 0 && (
                              <li className="pl-5 font-mono text-[10px] text-zinc-500">
                                +{remaining} more {remaining === 1 ? 'honor' : 'honors'}
                              </li>
                            )}
                          </ul>
                        );
                      })()}
                    </div>

                    <div className="mt-6 pt-2">
                      <Link
                        to={`/robots/${robot.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-black px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#FB0102]"
                      >
                        Check It Out
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
