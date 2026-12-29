import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';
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
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        image="/images/team1807/wp_18.jpg"
        imageAlt="FRC Team 1807 competition robot on the arena field"
        imagePosition="object-[center_45%]"
        title="OUR ROBOTS"
        subtitle="Every competition robot engineered, machined, and programmed by Redbird Robotics Team 1807 since our founding in 2006."
      />

      {/* 1. MOST RECENT ROBOT — LARGE, FULL-WIDTH PRESENTATION */}
      {latestRobot && (
        <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
          <div className="container-editorial">
            <article className="border border-[#e4e4e4] bg-white lg:grid lg:grid-cols-12">
              <div className="bg-[#111111] lg:col-span-7">
                <img
                  src={latestRobot.data.image || assetUrl('/images/robots/robot-2026.jpeg')}
                  alt={`FRC 1807 ${latestRobot.data.year} ${latestRobot.data.name || latestRobot.data.game}`}
                  className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[420px]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <span className="eyebrow">
                    {latestRobot.data.year} · {latestRobot.data.game}
                  </span>
                  <h2 className="mt-1.5 font-display text-3xl tracking-tight text-[#1f1f1f] uppercase sm:text-4xl">
                    {latestRobot.data.name || `${latestRobot.data.year} ${latestRobot.data.game}`}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#434343]">
                    {latestRobot.data.seasonSummary || latestRobot.data.tagline}
                  </p>

                  {/* Stats Strip */}
                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#e4e4e4] py-4">
                    <div className="border-l-2 border-[#FB0102] pl-2.5">
                      <div className="text-base font-bold text-[#1f1f1f]">
                        {latestRobot.data.record}
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                        Record
                      </div>
                    </div>
                    <div className="border-l-2 border-[#e4e4e4] pl-2.5">
                      <div className="text-base font-bold text-[#1f1f1f]">
                        {latestRobot.data.districtRank}
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                        Ranking
                      </div>
                    </div>
                    <div className="border-l-2 border-[#e4e4e4] pl-2.5">
                      <div className="text-base font-bold text-[#FB0102]">
                        {latestRobot.data.awards.length}
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                        Awards
                      </div>
                    </div>
                  </div>

                  {/* Awards & Banners */}
                  {(latestRobot.data.banners.length > 0 || latestRobot.data.awards.length > 0) && (
                    <ul className="mt-5 space-y-2 text-xs text-[#3a3a3a]">
                      {latestRobot.data.banners.map((b) => (
                        <li
                          key={`${b.title}-${b.event}`}
                          className="flex items-start gap-2 font-semibold text-[#0F4BCB]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0F4BCB]" />
                          <span>
                            {b.title} — {b.event}
                          </span>
                        </li>
                      ))}
                      {nonBannerAwards(latestRobot.data.banners, latestRobot.data.awards).map(
                        (aw, i) => (
                          <li key={`${aw}-${i}`} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                            <span>{aw}</span>
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>

                <div className="mt-8 pt-2">
                  <Link to={`/robots/${latestRobot.slug}`} className="btn-primary w-full">
                    {latestRobot.data.name ? `Check Out ${latestRobot.data.name}` : 'Check It Out'}
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* 2. PREVIOUS ROBOTS ARCHIVE (2025 BACK TO 2006) */}
      <section className="bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="eyebrow">2006 – 2025 Archive</span>
            <h2 className="section-heading mt-1.5">Previous Robots</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastRobots.map((robot) => {
              const hasBanner = robot.data.banners.length > 0;
              const otherAwards = nonBannerAwards(robot.data.banners, robot.data.awards);
              const maxOther = Math.max(0, 3 - robot.data.banners.length);
              const shownOther = otherAwards.slice(0, maxOther);
              const remaining = otherAwards.length - shownOther.length;

              return (
                <article
                  key={robot.slug}
                  className="group flex flex-col border border-[#e4e4e4] bg-white transition hover:border-[#1f1f1f]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111]">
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
                          className="h-12 w-auto opacity-30"
                        />
                        <div className="mt-4 font-display text-3xl tracking-wider text-white">
                          {robot.data.year}
                        </div>
                        <div className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                          {robot.data.game}
                        </div>
                      </div>
                    )}

                    <div className="absolute top-0 left-0 bg-[#111111]/90 px-3 py-1 font-display text-sm tracking-wider text-white">
                      {robot.data.year}
                      {robot.data.teamNumber && robot.data.teamNumber !== 1807
                        ? ` · ${robot.data.teamNumber}`
                        : ''}
                    </div>

                    {hasBanner && (
                      <div className="absolute top-0 right-0 bg-[#0F4BCB] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                        Blue Banner
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#525252]">
                        <span>Record: {robot.data.record}</span>
                        <span>{robot.data.districtRank}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold leading-snug text-[#1f1f1f]">
                        {robot.data.name ? (
                          <>
                            <span className="font-display tracking-normal uppercase">
                              {robot.data.name}
                            </span>{' '}
                            <span className="font-normal text-[#525252]">— {robot.data.game}</span>
                          </>
                        ) : (
                          `${robot.data.year} ${robot.data.game}`
                        )}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#525252]">
                        {robot.data.seasonSummary || robot.data.tagline}
                      </p>

                      {(robot.data.banners.length > 0 || otherAwards.length > 0) && (
                        <ul className="mt-4 space-y-1.5 border-t border-[#e4e4e4] pt-3.5 text-xs text-[#3a3a3a]">
                          {robot.data.banners.map((b) => (
                            <li
                              key={`${b.title}-${b.event}`}
                              className="flex items-start gap-2 font-semibold text-[#0F4BCB]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0F4BCB]" />
                              <span>
                                {b.title} — {b.event}
                              </span>
                            </li>
                          ))}
                          {shownOther.map((aw, i) => (
                            <li key={`${aw}-${i}`} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                              <span className="line-clamp-2">{aw}</span>
                            </li>
                          ))}
                          {remaining > 0 && (
                            <li className="pl-3.5 text-[11px] font-medium text-zinc-500">
                              +{remaining} more {remaining === 1 ? 'honor' : 'honors'}
                            </li>
                          )}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-2">
                      <Link to={`/robots/${robot.slug}`} className="btn-outline w-full">
                        Check It Out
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
