import { Link } from 'react-router-dom';
import { loadInitialRobots, loadInitialSponsors, type SponsorEntry } from '../lib/markdown';
import {
  FirstPlaqueIcon,
  MiniBlueBannerIcon,
  type AwardPlaqueVariant,
} from '../components/FirstPlaqueIcon';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';

const robots = loadInitialRobots();
const featuredRobot = robots[0];

const sponsorSeasons = loadInitialSponsors();
const currentSponsorSeason = sponsorSeasons[0];

interface AwardSummaryItem {
  id: string;
  title: string;
  years: string;
  type: 'banner' | AwardPlaqueVariant;
}

const awardHighlights: AwardSummaryItem[] = [
  {
    id: 'event-winner',
    title: '5× Event Winner',
    years: '2025, 2023, 2019, 2017, 2009',
    type: 'banner',
  },
  {
    id: 'engineering',
    title: '7× Excellence in Engineering',
    years: '2025, 2024, 2023, 2022, 2020, 2019 (2×)',
    type: 'engineering',
  },
  {
    id: 'inspiration',
    title: '1× Engineering Inspiration',
    years: '2023',
    type: 'inspiration',
  },
  {
    id: 'deans',
    title: "1× FIRST Dean's List Finalist",
    years: '2018',
    type: 'deans',
  },
  {
    id: 'industrial',
    title: '4× Industrial Design',
    years: '2026, 2021, 2019 (2×)',
    type: 'industrial',
  },
  {
    id: 'creativity',
    title: '4× Creativity Award',
    years: '2026, 2025, 2023 (2×)',
    type: 'creativity',
  },
  {
    id: 'entrepreneurship',
    title: '2× Entrepreneurship',
    years: '2022, 2018',
    type: 'entrepreneurship',
  },
  {
    id: 'judges',
    title: "1× Judges' Award (Worlds)",
    years: '2025',
    type: 'judges',
  },
];

const coreValues = [
  { name: 'Discover', desc: 'Explore new skills and ideas.' },
  { name: 'Innovation', desc: 'Use creativity and persistence to solve problems.' },
  { name: 'Impact', desc: 'Apply what we learn to improve our world.' },
  { name: 'Inclusion', desc: 'Respect each other and embrace our differences.' },
  { name: 'Teamwork', desc: 'We are stronger when we work together.' },
  { name: 'Fun', desc: 'Enjoy and celebrate what we do!' },
];

function SponsorTierRow({
  title,
  accentClass,
  sponsors,
}: {
  title: string;
  accentClass: string;
  sponsors: SponsorEntry[];
}) {
  if (sponsors.length === 0) return null;
  const shouldScroll = sponsors.length >= 4;
  const track = shouldScroll ? [...sponsors, ...sponsors, ...sponsors, ...sponsors] : sponsors;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 border-b border-white/10 pb-2">
        <span className={`h-3 w-1 ${accentClass}`} />
        <h3 className="text-xs font-bold tracking-[0.14em] text-zinc-200 uppercase">{title}</h3>
      </div>

      {shouldScroll ? (
        <div className="relative overflow-hidden border border-white/10 bg-[#0a0a0a] py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-sponsor-marquee flex items-center gap-4 px-2">
            {track.map((sp, idx) => (
              <div
                key={`${sp.name}-${idx}`}
                className="flex h-16 w-44 shrink-0 items-center justify-center border border-white/10 bg-[#141414] px-4 text-center sm:h-20 sm:w-52"
              >
                {sp.logo ? (
                  <img
                    src={sp.logo}
                    alt={sp.name}
                    className="max-h-10 max-w-full object-contain opacity-95 sm:max-h-12"
                  />
                ) : (
                  <span className="text-xs font-semibold tracking-wide text-zinc-200">
                    {sp.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sponsors.map((sp) => (
            <div
              key={sp.name}
              className="flex h-20 items-center justify-center border border-white/10 bg-[#141414] px-5 text-center"
            >
              {sp.logo ? (
                <img
                  src={sp.logo}
                  alt={sp.name}
                  className="max-h-11 max-w-full object-contain opacity-95 sm:max-h-12"
                />
              ) : (
                <span className="text-sm font-semibold tracking-wide text-zinc-100">
                  {sp.name}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const goldSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Gold') ?? [];
  const silverSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Silver') ?? [];
  const bronzeSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Bronze') ?? [];
  const localSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Local') ?? [];
  const featuredDisplayName =
    featuredRobot.data.name || `${featuredRobot.data.year} ${featuredRobot.data.game}`;

  return (
    <div className="bg-white text-[#1f1f1f]">
      {/* 1. FULL-BLEED CYCLING TEAM PHOTO HERO */}
      <PageHero
        tall
        image="/images/team1807/home-hero.jpg"
        imageAlt="Redbird Robotics Team 1807 Students and Mentors with Competition Awards"
        imagePosition="object-center"
        slides={[
          {
            image: '/images/team1807/home-hero.jpg',
            imageAlt: 'Redbird Robotics Team 1807 — 2026 REBUILT Season',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-celebration.jpg',
            imageAlt: 'Redbird Robotics celebrating a district victory with alliance partners',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-2025.jpg',
            imageAlt: 'Redbird Robotics Team 1807 — 2025 REEFSCAPE Awards',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-2024.jpg',
            imageAlt: 'Redbird Robotics Team 1807 — 2024 CRESCENDO at Allentown High School',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-2023.jpg',
            imageAlt: 'Redbird Robotics Team 1807 — 2023 CHARGED UP Medalists',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-2023-1812.jpg',
            imageAlt: 'Blackbird Robotics Team 1812 — 2023 CHARGED UP',
            imagePosition: 'object-center',
          },
          {
            image: '/images/team1807/hero-2022.jpg',
            imageAlt: 'Redbird Robotics Team 1807 — 2022 RAPID REACT Finalists',
            imagePosition: 'object-center',
          },
        ]}
        title={
          <>
            SIMPLE. ROBUST. <span className="text-[#FB0102]">RELIABLE.</span>
          </>
        }
        subtitle={
          <>
            <strong className="font-semibold text-white">Redbird Robotics Team 1807</strong> is a
            student-led FIRST Robotics Competition team at Allentown High School in Allentown, New
            Jersey.
          </>
        }
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/about" className="btn-primary w-full sm:w-auto">
              About Team 1807
            </Link>
            <Link to="/donate" className="btn-outline-light w-full sm:w-auto">
              Sponsor Us
            </Link>
          </div>
        }
      />

      {/* 2. MEET <ROBOT NAME> */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">
                {featuredRobot.data.year} · {featuredRobot.data.game}
              </span>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#1f1f1f] sm:text-4xl">
                Meet{' '}
                <span className="font-display tracking-normal uppercase">
                  {featuredDisplayName}
                </span>
              </h2>
            </div>
            <Link
              to="/robots"
              className="text-xs font-bold tracking-[0.1em] text-[#1f1f1f] uppercase underline decoration-[#FB0102] decoration-2 underline-offset-4 transition hover:text-[#FB0102]"
            >
              View All Robots (2006–2026)
            </Link>
          </div>

          <div className="border border-[#e4e4e4] bg-white lg:grid lg:grid-cols-12">
            <div className="bg-[#111111] lg:col-span-6">
              <img
                src={featuredRobot.data.image || assetUrl('/images/robots/robot-2026.jpeg')}
                alt={`FRC 1807 ${featuredRobot.data.year} ${featuredDisplayName}`}
                className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[360px]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <p className="text-[15px] leading-relaxed text-[#434343]">
                  {featuredRobot.data.seasonSummary || featuredRobot.data.tagline}
                </p>

                {/* Clean Team 254–style Left-Rule Stat Strip */}
                <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#e4e4e4] py-5">
                  <div className="border-l-2 border-[#FB0102] pl-3">
                    <div className="text-lg font-bold text-[#1f1f1f] sm:text-xl">
                      {featuredRobot.data.record}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Record
                    </div>
                  </div>
                  <div className="border-l-2 border-[#e4e4e4] pl-3">
                    <div className="text-lg font-bold text-[#1f1f1f] sm:text-xl">
                      {featuredRobot.data.districtRank}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      FMA Rank
                    </div>
                  </div>
                  <div className="border-l-2 border-[#e4e4e4] pl-3">
                    <div className="text-lg font-bold text-[#FB0102] sm:text-xl">
                      {featuredRobot.data.awards.length}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Awards
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-2 text-sm text-[#3a3a3a]">
                  {featuredRobot.data.awards.map((aw) => (
                    <li key={aw} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                      <span>{aw}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 pt-2">
                <Link to={`/robots/${featuredRobot.slug}`} className="btn-dark">
                  Inspect {featuredDisplayName}
                </Link>
                <Link to="/robots" className="btn-outline">
                  View More Robots
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THANKS TO OUR SPONSORS */}
      <section className="border-b border-white/10 bg-[#111111] py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow text-zinc-400">
                {currentSponsorSeason?.label || '2026–2027 Season'}
              </span>
              <h2 className="section-heading-light mt-1.5">Thanks to Our Sponsors</h2>
            </div>
            <Link to="/donate" className="btn-primary self-start sm:self-auto">
              Become a Sponsor
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            <SponsorTierRow
              title="Gold Sponsors"
              accentClass="bg-amber-400"
              sponsors={goldSponsors}
            />
            <SponsorTierRow
              title="Silver Sponsors"
              accentClass="bg-zinc-300"
              sponsors={silverSponsors}
            />
            <SponsorTierRow
              title="Bronze Sponsors"
              accentClass="bg-[#B54B4B]"
              sponsors={bronzeSponsors}
            />
            <SponsorTierRow
              title="Local & Community Sponsors"
              accentClass="bg-zinc-500"
              sponsors={localSponsors}
            />
          </div>
        </div>
      </section>

      {/* 4. UNIFIED NARRATIVE: OUR MISSION, STUDENT PREPARATION, FIRST & AWARDS */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          {/* Part A: Mission & FIRST Core Values */}
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">Mission &amp; FIRST</span>
              <h2 className="section-heading mt-1.5">Preparing Student Engineers &amp; Leaders</h2>

              <blockquote className="mt-6 border-l-4 border-[#FB0102] bg-[#f7f7f7] p-5 text-sm leading-relaxed text-[#2e2e2e]">
                &ldquo;Our mission is to inspire students with a passion for exploring STEAM and
                other aspects of <em>FIRST</em> by encouraging them to be innovative thinkers. We
                aspire to instill confidence, leadership, and communication skills in our members,
                essential for success in <em>FIRST</em> and in their future careers. We accomplish
                this all while following our motto: <strong>Simple. Robust. Reliable.</strong>&rdquo;
              </blockquote>

              <p className="mt-5 text-[15px] leading-relaxed text-[#434343]">
                Guided by <strong>FIRST®</strong>, <strong>Gracious Professionalism®</strong>, and{' '}
                <strong>Coopertition®</strong>, our goal is to prepare Allentown High School
                students for college and careers—pairing hands-on engineering, machining, and
                software rigor with the leadership, communication, and teamwork skills they will
                carry long after graduation.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {coreValues.map((cv) => (
                  <div
                    key={cv.name}
                    className="border border-[#e4e4e4] border-t-2 border-t-[#1f1f1f] bg-[#f7f7f7] p-5 transition hover:border-t-[#FB0102]"
                  >
                    <h3 className="text-base font-bold text-[#1f1f1f]">{cv.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">{cv.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Part B: Narrative Bridge -> Awards & FMA Positioning */}
          <div className="mt-16 border-t border-[#e4e4e4] pt-14">
            <div className="max-w-3xl">
              <span className="eyebrow">Ten Years of Consistent Excellence</span>
              <h3 className="section-heading mt-1.5">Results of Student-Driven Engineering</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#434343]">
                When students take full ownership of design, fabrication, and strategy, the results
                speak for themselves. Over the past decade, that commitment has earned Redbird
                Robotics consistent top-tier positioning across the{' '}
                <strong className="text-[#1f1f1f]">FIRST Mid-Atlantic District</strong>, multiple
                World Championship appearances, and recognition from judges and peers alike:
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {awardHighlights.map((award) => (
                <div
                  key={award.id}
                  className="flex items-center gap-4 border border-[#e4e4e4] bg-[#f7f7f7] p-4 transition hover:border-[#1f1f1f] sm:p-5"
                >
                  <div className="shrink-0">
                    {award.type === 'banner' ? (
                      <MiniBlueBannerIcon className="h-14 w-11" />
                    ) : (
                      <FirstPlaqueIcon variant={award.type} className="h-14 w-12" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold leading-snug text-[#1f1f1f]">
                      {award.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">{award.years}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-[#e4e4e4] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-[#525252]">
                Recent FIRST Mid-Atlantic finishes include Top 16 district rankings (2022–2025), a
                2026 FMA District Championship Finals run, and 5 consecutive World Championship
                qualifications (2022–2026).
              </p>
              <Link to="/about" className="btn-outline shrink-0 self-start sm:self-auto">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. IN THE SHOP & ON THE FIELD GALLERY */}
      <section className="bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Gallery</span>
              <h2 className="section-heading mt-1.5">In the Shop &amp; On the Field</h2>
            </div>
            <a
              href="https://www.flickr.com/photos/202827720@N06/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold tracking-[0.1em] text-[#1f1f1f] uppercase underline decoration-[#FB0102] decoration-2 underline-offset-4 transition hover:text-[#FB0102]"
            >
              View Full Flickr Archive
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { src: '/images/media/media_00.jpg', caption: 'Pit Crew & Mechanical Prep' },
              { src: '/images/media/media_04.jpg', caption: 'Mentor & Student Debugging' },
              { src: '/images/team1807/wp_08.jpg', caption: 'FMA District Winners' },
              {
                src: '/images/houston2023/houston-team-robot.jpg',
                caption: 'FIRST World Championship in Houston',
              },
              {
                src: '/images/houston2023/houston-field-setup.jpg',
                caption: 'Hopper Division Field Prep',
              },
              { src: '/images/media/media_06.jpg', caption: 'Team 1807 in the Stands' },
              { src: '/images/media/media_09.jpg', caption: 'Community Robot Demos' },
              { src: '/images/media/media_07.jpg', caption: 'Drive Team Behind the Glass' },
            ].map((photo) => (
              <figure key={photo.src} className="group border border-[#e4e4e4] bg-white">
                <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-[#434343]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
